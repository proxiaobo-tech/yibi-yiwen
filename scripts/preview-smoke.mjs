// 用无头 Chrome 打开浏览器预览，走一遍“空首页 → 导入合成账单 → 逐笔分类 → 自定义分类”，
// 同时截图、收集控制台错误。它是开发期验证脚本，不是微信开发者工具。
import fs from 'node:fs';
import net from 'node:net';
import os from 'node:os';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const fflate = require('../miniprogram/libs/fflate.js');

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..');
const outDir = path.join(root, 'docs', 'screenshots');
fs.mkdirSync(outDir, { recursive: true });

const chromeCandidates = [
  process.env.CHROME_PATH,
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe'
].filter(Boolean);
const chromePath = chromeCandidates.find((candidate) => fs.existsSync(candidate));
if (!chromePath) {
  console.error('没有找到 Chrome 或 Edge；可设置 CHROME_PATH。');
  process.exit(2);
}

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function getFreePort() {
  return new Promise((resolve, reject) => {
    const server = net.createServer();
    server.once('error', reject);
    server.listen(0, '127.0.0.1', () => {
      const { port } = server.address();
      server.close(() => resolve(port));
    });
  });
}

async function waitForJson(url, timeoutMs = 12000) {
  const started = Date.now();
  let lastError = null;
  while (Date.now() - started < timeoutMs) {
    try {
      const res = await fetch(url);
      if (res.ok) return await res.json();
    } catch (err) {
      lastError = err;
    }
    await delay(120);
  }
  throw new Error('等待浏览器调试端口超时：' + (lastError ? lastError.message : 'unknown'));
}

const profileDir = fs.mkdtempSync(path.join(os.tmpdir(), 'ybyw-preview-'));
const port = await getFreePort();
const chrome = spawn(chromePath, [
  '--headless=new',
  '--disable-gpu',
  '--hide-scrollbars',
  '--no-first-run',
  '--no-default-browser-check',
  '--disable-extensions',
  '--disable-background-networking',
  '--disable-component-update',
  '--disable-sync',
  '--force-color-profile=srgb',
  '--remote-debugging-port=' + port,
  '--user-data-dir=' + profileDir,
  '--window-size=390,844',
  'about:blank'
], { stdio: 'ignore', windowsHide: true });

let ws = null;
let nextId = 0;
const pending = new Map();
const consoleErrors = [];
const consoleWarnings = [];
const consoleLogs = [];

function send(method, params = {}) {
  return new Promise((resolve, reject) => {
    const id = ++nextId;
    pending.set(id, { resolve, reject });
    ws.send(JSON.stringify({ id, method, params }));
  });
}

function rememberConsole(msg) {
  if (msg.method === 'Runtime.exceptionThrown') {
    const detail = msg.params.exceptionDetails;
    consoleErrors.push('EXCEPTION ' + (detail.exception && (detail.exception.description || detail.exception.value) || detail.text));
  } else if (msg.method === 'Runtime.consoleAPICalled') {
    const text = msg.params.args.map((arg) => {
      if (arg.value !== undefined) return String(arg.value);
      if (arg.description) return arg.description;
      return arg.type;
    }).join(' ');
    if (msg.params.type === 'error') consoleErrors.push('CONSOLE ' + text);
    else if (msg.params.type === 'warning') consoleWarnings.push('CONSOLE ' + text);
    else consoleLogs.push(msg.params.type + ': ' + text);
  } else if (msg.method === 'Log.entryAdded') {
    const entry = msg.params.entry;
    if (entry.level === 'error') consoleErrors.push('LOG ' + entry.text);
    else if (entry.level === 'warning') consoleWarnings.push('LOG ' + entry.text);
  }
}

function onMessage(event) {
  let msg;
  try { msg = JSON.parse(typeof event.data === 'string' ? event.data : String(event.data)); } catch (err) { return; }
  if (msg.id) {
    const item = pending.get(msg.id);
    if (!item) return;
    pending.delete(msg.id);
    if (msg.error) item.reject(new Error(msg.error.message || JSON.stringify(msg.error)));
    else item.resolve(msg.result);
    return;
  }
  rememberConsole(msg);
}

async function evaluate(expression) {
  const result = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
  if (result.exceptionDetails) {
    const detail = result.exceptionDetails;
    throw new Error('页面脚本错误：' + (detail.exception && detail.exception.description || detail.text) + '\n表达式：' + expression);
  }
  return result.result.value;
}

async function waitFor(expression, label, timeoutMs = 6000) {
  const started = Date.now();
  while (Date.now() - started < timeoutMs) {
    try {
      if (await evaluate(expression)) return true;
    } catch (err) {
      // 页面切换时执行上下文可能短暂不可用，继续等。
    }
    await delay(60);
  }
  const state = await evaluate('JSON.stringify(window.__preview ? window.__preview.state() : {missing:true})').catch(() => 'unavailable');
  throw new Error('等待超时：' + label + '\nstate=' + String(state).slice(0, 1600));
}

async function screenshot(name, fullPage = false) {
  let params = { format: 'png', fromSurface: true, captureBeyondViewport: false };
  if (fullPage) {
    const metrics = await send('Page.getLayoutMetrics');
    const size = metrics.cssContentSize || metrics.contentSize;
    params = {
      format: 'png',
      fromSurface: true,
      captureBeyondViewport: true,
      clip: { x: 0, y: 0, width: 390, height: Math.ceil(size.height), scale: 1 }
    };
  }
  const result = await send('Page.captureScreenshot', params);
  fs.writeFileSync(path.join(outDir, name), Buffer.from(result.data, 'base64'));
  console.log('  screenshot:', name);
}

async function pageState() {
  return JSON.parse(await evaluate('JSON.stringify(window.__preview.state())'));
}

async function click(selector) {
  const ok = await evaluate(`(function(){ var el = document.querySelector(${JSON.stringify(selector)}); if (!el) return false; el.click(); return true; })()`);
  if (!ok) throw new Error('找不到可点击元素：' + selector);
  await delay(60);
}

const previewUrl = pathToFileURL(path.join(root, 'preview', 'index.html'));
previewUrl.searchParams.set('reset', '1');
previewUrl.searchParams.set('clean', '1');
previewUrl.searchParams.set('page', 'home');

let failed = false;
const check = (condition, message) => {
  if (!condition) {
    failed = true;
    console.error('  ✗ ' + message);
  } else {
    console.log('  ✓ ' + message);
  }
};

try {
  const targets = await waitForJson('http://127.0.0.1:' + port + '/json/list');
  const target = targets.find((item) => item.type === 'page');
  if (!target) throw new Error('没有找到页面调试目标');
  ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((resolve, reject) => {
    ws.addEventListener('open', resolve, { once: true });
    ws.addEventListener('error', reject, { once: true });
  });
  ws.addEventListener('message', onMessage);
  await send('Runtime.enable');
  await send('Page.enable');
  await send('Log.enable');
  await send('Emulation.setDeviceMetricsOverride', {
    width: 390, height: 844, deviceScaleFactor: 2, mobile: true,
    screenWidth: 390, screenHeight: 844
  });
  await send('Page.navigate', { url: previewUrl.href });
  await waitFor("document.readyState === 'complete' && window.__preview && window.__preview.state().route === 'pages/home/home'", '空首页载入');
  await delay(250);

  console.log('1. 空首页 / 首次使用引导');
  let state = await pageState();
  check(state.data.hasData === false && state.data.ready === true, '空首页显示欢迎与导入引导');
  check((await evaluate("document.querySelector('.welcome-title').textContent")).includes('让每一笔'), '欢迎标题正常渲染');
  await screenshot('01-home-empty.png');

  console.log('2. 进入导入页、选择合成账单');
  await click('.welcome-btn');
  await waitFor("window.__preview.state().route === 'pages/import/import'", '进入导入页');
  await delay(150);
  check((await evaluate("document.querySelectorAll('.step').length")) === 3, '三步导入说明全部渲染');
  await screenshot('02-import-empty.png');
  await click('.import-button');
  await waitFor("!!document.querySelector('.preview-modal-confirm')", '导入结果弹窗出现');
  const modalText = await evaluate("document.querySelector('.preview-modal-content').textContent");
  check(modalText.includes('读取 20 笔交易') && modalText.includes('新增 20 笔'), '合成账单解析成功：20 笔全部新增');
  await screenshot('03-import-report.png');
  await click('.preview-modal-confirm');
  await waitFor("window.__preview.state().route === 'pages/review/review'", '进入逐笔分类');
  await delay(220);

  console.log('3. 逐笔分类第一题');
  state = await pageState();
  check(state.data.index === 1 && state.data.total === 20, '题目进度为第 1 / 20 笔');
  check(state.data.current._title === '示例早餐铺', '第一笔是 07:30 的示例早餐铺');
  check(state.data.current._subtitle === '茶叶蛋' && state.data.current._amount === '−¥3.00', '第一笔题面显示茶叶蛋 −¥3.00');
  check(state.data.categories.length === 8, '八个默认分类都可选择');
  check((await evaluate("document.querySelectorAll('.category-option').length")) === 8, '分类选项全部渲染');
  await screenshot('04-review-first.png');
  const pendingBefore = await evaluate('window.__preview.pending().count');
  await click('.category-option[data-id="cat_food"]');
  await delay(360);
  const pendingAfter = await evaluate('window.__preview.pending().count');
  state = await pageState();
  check(pendingBefore === 20 && pendingAfter === 19, '点选分类后待分类数量 20 → 19');
  check(state.data.index === 2 && state.data.current._title === '示例早餐铺' && state.data.current._subtitle === '豆浆油条', '自动翻到第 2 笔：豆浆油条 −¥12.00');

  // 再选三笔，确保连续保存和进度推进正常。
  await click('.category-option[data-id="cat_food"]');
  await delay(350);
  state = await pageState();
  check(state.data.index === 3 && state.data.current._title === '示例咖啡店', '第 3 笔为示例咖啡店（燕麦拿铁）');
  await click('.category-option[data-id="cat_food"]');
  await delay(350);
  state = await pageState();
  check(state.data.index === 4 && state.data.current._title === '示例地铁', '第 4 笔为示例地铁（乘车码）');
  await click('.category-option[data-id="cat_transit"]');
  await delay(350);
  state = await pageState();
  check((await evaluate('window.__preview.pending().count')) === 16, '连续分类四笔后待分类为 16');
  check(state.data.index === 5 && state.data.current._title === '示例小馆', '连续答题后进度到第 5 题：示例小馆午餐');

  console.log('4. 稍后处理 → 首页与账单总览');
  await click('.review-later');
  await waitFor("window.__preview.state().route === 'pages/home/home'", '稍后处理回首页');
  await delay(200);
  state = await pageState();
  check(state.data.hasData === true && state.data.pendingCount === 16, '首页显示 16 笔待回答');
  await screenshot('06-home-with-data.png');
  // 首页“全部账单 →”不是独立按钮，直接调用同一入口的 switchTab。
  await evaluate("wx.switchTab({url:'/pages/bills/bills'})");
  await waitFor("window.__preview.state().route === 'pages/bills/bills'", '进入账单页');
  await delay(180);
  check((await evaluate("document.querySelectorAll('.bill-day').length")) === 3, '账单页列出 3 天');
  await screenshot('07-bills.png');

  console.log('5. 某天明细');
  await click('.bill-day');
  await waitFor("window.__preview.state().route === 'pages/day/day'", '进入某天明细');
  await delay(180);
  state = await pageState();
  check(state.data.transactions.length === 13, '12 月 18 日有 13 笔交易');
  check(state.data.summary._pendingCount === 9, '当天已归类 4 笔，剩 9 笔待分类');
  await screenshot('08-day-detail.png');

  console.log('6. 分类目录：新增自定义分类');
  await evaluate("wx.switchTab({url:'/pages/categories/categories'})");
  await waitFor("window.__preview.state().route === 'pages/categories/categories'", '进入分类页');
  await delay(180);
  check((await evaluate("document.querySelectorAll('.cat-row').length")) === 8, '分类页列出 8 个默认分类');
  await screenshot('09-categories.png');
  await click('.cat-add');
  await waitFor("window.__preview.state().data.sheetOpen === true", '打开新建分类面板');
  await delay(260);
  await evaluate(`(function(){ var el=document.querySelector('.name-input'); el.value='咖啡因'; el.dispatchEvent(new Event('input',{bubbles:true})); return true; })()`);
  await delay(120);
  await evaluate("(function(){ var el=[].slice.call(document.querySelectorAll('.icon-option')).filter(function(x){return x.textContent.trim()==='☕';})[0]; if(!el) return false; el.click(); return true; })()");
  await delay(100);
  await click('.color-option[data-color="iris"]');
  await delay(100);
  await screenshot('10-category-sheet.png');
  await click('.sheet-save');
  await waitFor("window.__preview.state().data.sheetOpen === false", '保存分类后面板关闭');
  await delay(150);
  state = await pageState();
  const newCat = state.data.categories.filter((cat) => cat.name === '咖啡因')[0];
  check(!!newCat && newCat.icon === '☕' && newCat.color === 'iris', '自定义分类“咖啡因 ☕ 鸢尾”已创建');
  check(state.data.categories.length === 9, '分类总数从 8 变为 9');

  console.log('7. 测试数据清理入口与偏好');
  await evaluate("wx.switchTab({url:'/pages/import/import'})");
  await waitFor("window.__preview.state().route === 'pages/import/import'", '回到导入页');
  await delay(200);
  state = await pageState();
  check(state.data.storedCount === 20 && state.data.pendingCount === 16, '导入页显示本机数据 20 笔 / 待分类 16 笔');
  check(state.data.history.length === 1, '导入记录显示一次');
  check((await evaluate("document.querySelectorAll('.export-data-button').length")) === 0, '导入页已移除独立的导出按钮');

  console.log('8. 用自定义分类回答一题，并复查修改一笔旧分类');
  await evaluate("wx.switchTab({url:'/pages/home/home'})");
  await waitFor("window.__preview.state().route === 'pages/home/home'", '回到有数据的首页');
  await delay(200);
  await click('.hero-btn');
  await waitFor("window.__preview.state().route === 'pages/review/review'", '从首页进入逐笔分类');
  await delay(220);
  state = await pageState();
  check(state.data.current._title === '示例小馆' && state.data.current._amount === '−¥36.50', '待分类队列下一笔为 12:10 的午餐 −¥36.50');
  const customId = state.data.categories.filter((cat) => cat.name === '咖啡因')[0].id;
  await click('.category-option[data-id="' + customId + '"]');
  await delay(360);
  check((await evaluate('window.__preview.pending().count')) === 15, '使用自定义分类后待分类 16 → 15');
  await click('.review-later');
  await waitFor("window.__preview.state().route === 'pages/home/home'", '稍后处理回首页');
  await delay(160);
  await click('.day-row');
  await waitFor("window.__preview.state().route === 'pages/day/day'", '进入 12 月 18 日明细');
  await delay(180);
  state = await pageState();
  check(state.data.summary._pendingCount === 8, '自定义分类已计入当天：待分类降到 8');
  await click('.tx-row');
  await waitFor("window.__preview.state().route === 'pages/review/review' && window.__preview.state().data.isEdit === true", '点击已分类交易进入修改模式');
  await delay(240);
  state = await pageState();
  check(state.data.current._title === '示例早餐铺' && state.data.current.categoryId === 'cat_food' && state.data.total === 13, '修改模式带入当天 13 笔，并预选原来的“餐饮”');
  await click('.category-option[data-id="cat_health"]');
  await delay(380);
  check((await evaluate('window.__preview.pending().count')) === 15, '修改旧分类不会改变待分类数量');
  await click('.review-later');
  await waitFor("window.__preview.state().route === 'pages/day/day'", '修改后返回明细');
  await delay(200);
  state = await pageState();
  check(state.data.transactions[0]._categoryName === '健康' && state.data.transactions[0].categoryId === 'cat_health', '明细里第一笔已更新为“健康”');
  check(state.data.summary._pendingCount === 8, '修改旧分类后当天待分类仍为 8');

  console.log('9. 删除已使用的自定义分类，交易回到待分类');
  await evaluate("wx.switchTab({url:'/pages/categories/categories'})");
  await waitFor("window.__preview.state().route === 'pages/categories/categories'", '进入分类目录');
  await delay(200);
  state = await pageState();
  const usedCustom = state.data.categories.filter((cat) => cat.name === '咖啡因')[0];
  check(!!usedCustom && usedCustom._usage === 1, '自定义分类旁显示“已用于 1 笔账单”');
  await evaluate("(function(){var rows=[].slice.call(document.querySelectorAll('.cat-row'));var row=rows.filter(function(r){return r.querySelector('.cat-name').textContent==='咖啡因';})[0];if(!row)return false;row.click();return true;})()");
  await waitFor("window.__preview.state().data.sheetOpen === true", '打开自定义分类编辑面板');
  await delay(240);
  await click('.sheet-delete');
  await waitFor("!!document.querySelector('.preview-modal-confirm')", '删除前确认弹窗');
  const deleteText = await evaluate("document.querySelector('.preview-modal-content').textContent");
  check(deleteText.includes('已有 1 笔账单'), '删除提示明确告知已有 1 笔会回到待分类');
  await click('.preview-modal-confirm');
  await waitFor("window.__preview.state().data.sheetOpen === false && window.__preview.state().data.categories.length === 8", '删除分类完成');
  await delay(200);
  check((await evaluate('window.__preview.pending().count')) === 16, '删除用过的分类后，待分类从 15 回到 16');

  console.log('10. 再次导入同一份账单：幂等、不覆盖已有分类');
  await evaluate("wx.switchTab({url:'/pages/import/import'})");
  await waitFor("window.__preview.state().route === 'pages/import/import'", '回到导入页');
  await delay(200);
  await click('.import-button');
  await waitFor("!!document.querySelector('.preview-modal-confirm')", '重复导入结果弹窗');
  const duplicateText = await evaluate("document.querySelector('.preview-modal-content').textContent");
  check(duplicateText.includes('读取 20 笔交易') && duplicateText.includes('没有新增记录'), '重复导入识别为 0 笔新增');
  await click('.preview-modal-cancel');
  await delay(160);
  state = await pageState();
  check(state.data.storedCount === 20 && state.data.pendingCount === 16 && state.data.history.length === 2, '本机仍是 20 笔，导入历史累计 2 次');
  check(state.data.history[0].addedCount === 0 && state.data.history[0].existingCount === 20, '第二次导入记录：新增 0、已存在 20');

  console.log('11. 自动询问偏好与冷启动行为');
  const homePreserveUrl = new URL(previewUrl.href);
  homePreserveUrl.searchParams.delete('reset');
  homePreserveUrl.searchParams.set('page', 'home');
  let coldCounter = 1;
  async function reloadHomeCold() {
    homePreserveUrl.searchParams.set('cold', String(coldCounter++));
    await send('Page.navigate', { url: homePreserveUrl.href });
    await delay(120);
    await waitFor("document.readyState === 'complete' && window.__preview && window.__preview.state().route === 'pages/home/home'", '首页冷启动');
    await delay(280);
  }
  check(state.data.autoReview === true, '默认开启“打开时自动逐笔询问”');
  await evaluate("document.querySelector('.pref input[type=checkbox]').click()");
  await delay(180);
  state = await pageState();
  check(state.data.autoReview === false, '关闭开关：autoReview 变为 false');
  await reloadHomeCold();
  state = await pageState();
  check(state.route === 'pages/home/home' && state.data.pendingCount === 16, '关闭后冷启动停在首页，不强制进入分类');
  await evaluate("window.__preview.open('import')");
  await waitFor("window.__preview.state().route === 'pages/import/import'", '重新进入导入页');
  await delay(160);
  await evaluate("document.querySelector('.pref input[type=checkbox]').click()");
  await delay(180);
  state = await pageState();
  check(state.data.autoReview === true, '重新开启自动逐笔询问');
  await send('Page.navigate', { url: homePreserveUrl.href });
  await delay(160);
  await waitFor("document.readyState === 'complete' && window.__preview && window.__preview.state().route === 'pages/review/review'", '冷启动自动进入逐笔分类');
  await delay(260);
  state = await pageState();
  check(state.data.total === 16 && state.data.current._title === '示例小馆', '自动询问队列为剩余 16 笔，从示例小馆开始');

  console.log('12. 逐笔完成全部剩余交易并查看完成页');
  for (let guard = 0; guard < 20; guard++) {
    const left = await evaluate('window.__preview.pending().count');
    if (left === 0) break;
    await click('.category-option[data-id="cat_other"]');
    await waitFor('window.__preview.pending().count === ' + (left - 1), '分类保存后待分类减少');
    await delay(270);
  }
  await waitFor("window.__preview.state().data.completed === true", '全部完成页出现');
  await delay(220);
  state = await pageState();
  check(state.data.remaining === 0 && state.data.changedCount === 16, '完成页统计：本次确认 16 笔、剩余 0 笔');
  check(state.data.completionTitle === '每一笔，都有了去处。', '完成页标题正确');
  await screenshot('13-review-complete.png');
  await click('.complete-button');
  await waitFor("window.__preview.state().route === 'pages/home/home'", '完成页回到首页');
  await delay(240);
  state = await pageState();
  check(state.data.hasData === true && state.data.hasPending === false, '全部完成后首页进入“已理清”状态');
  await screenshot('14-home-all-clear.png');

  console.log('13. 导出入口已移到分类目录：点开某一分类再导出');
  await evaluate("wx.switchTab({url:'/pages/bills/bills'})");
  await waitFor("window.__preview.state().route === 'pages/bills/bills'", '账单页');
  await delay(180);
  check((await evaluate("document.querySelectorAll('.export-entry').length")) === 0, '账单页不再有独立的导出入口');
  await evaluate("wx.switchTab({url:'/pages/categories/categories'})");
  await waitFor("window.__preview.state().route === 'pages/categories/categories'", '进入分类目录');
  await delay(200);
  check((await evaluate("document.querySelectorAll('.sheet-export').length")) === 0, '未点开分类时，目录列表不显示导出面板');

  async function openCategoryByName(name) {
    const clicked = await evaluate(`(function(){var rows=[].slice.call(document.querySelectorAll('.cat-row'));var row=rows.filter(function(r){return r.querySelector('.cat-name').textContent===${JSON.stringify(name)};})[0];if(!row)return false;row.click();return true;})()`);
    if (!clicked) throw new Error('找不到分类：' + name);
    await waitFor('window.__preview.state().data.sheetOpen === true && window.__preview.state().data.form.name === ' + JSON.stringify(name), '点开分类「' + name + '」');
    await delay(240);
  }

  await openCategoryByName('居家账单');
  check((await evaluate("document.querySelector('.sheet-export').classList.contains('is-empty')")) === true, '点开没有账单的分类，导出选项存在但置灰');
  check((await evaluate("document.querySelector('.sheet-export').textContent")).includes('还没有账单用这个分类'), '空分类提示“还没有账单用这个分类”');
  await click('.sheet-export');
  await waitFor("document.querySelector('#preview-toast') && document.querySelector('#preview-toast').textContent.indexOf('这个分类里还没有账单') !== -1", '空分类导出提示');
  check((await pageState()).route === 'pages/categories/categories', '空分类不会打开空的导出文件');
  await click('.sheet-close');
  await waitFor('window.__preview.state().data.sheetOpen === false', '关闭空分类编辑面板');
  await waitFor("!document.querySelector('#preview-toast') || !document.querySelector('#preview-toast').classList.contains('is-visible')", '等待空分类轻提示消失');
  await delay(120);

  await openCategoryByName('其他');
  check((await evaluate("document.querySelector('.sheet-export').classList.contains('is-empty')")) === false, '点开用过的分类，导出选项可用');
  check((await evaluate("document.querySelector('.sheet-export').textContent")).includes('已归类 16 笔'), '“其他”分类导出选项显示已归类 16 笔');
  await screenshot('17-category-export-option.png');
  await click('.sheet-export');
  await waitFor("window.__preview.state().route === 'pages/export/export'", '进入导出页');
  await delay(200);
  state = await pageState();
  check(state.data.ready === true && state.data.category.name === '其他' && state.data.count === 16, '导出页只读取“其他”分类的 16 笔账单');
  check(state.data.fileName === '一笔一问_其他_分类账单.xlsx', '导出文件名包含分类名：一笔一问_其他_分类账单.xlsx');
  check(state.data.canShare === true, '支持直接发送到聊天的入口已出现');
  check((await evaluate("document.querySelectorAll('.scope-option').length")) === 0, '旧的“全部账单/仅已分类/仅待分类”范围选择已移除');
  await screenshot('15-export-page.png');
  await evaluate("window.scrollTo(0, document.documentElement.scrollHeight); true");
  await delay(120);
  await screenshot('16-export-actions.png');
  await evaluate("window.scrollTo(0, 0); true");
  await evaluate("window.__PREVIEW_NO_DOWNLOAD__ = true; true");
  await click('.export-primary');
  await waitFor("window.__preview.state().data.exporting === false && !!window.__preview.exportedFile()", '导出并打开完成');
  await delay(120);
  const exported = JSON.parse(await evaluate("JSON.stringify(window.__preview.exportedFile())"));
  check(exported.fileName === '一笔一问_其他_分类账单.xlsx' && exported.size > 3000, '生成分类专属 .xlsx 文件，大小超过 3KB');
  const exportedBuffer = Buffer.from(exported.base64, 'base64');
  check(exportedBuffer[0] === 0x50 && exportedBuffer[1] === 0x4b, '导出文件是合法 ZIP 容器（PK 开头）');
  const exportedFiles = fflate.unzipSync(exportedBuffer);
  const exportedWorkbook = fflate.strFromU8(exportedFiles['xl/workbook.xml']);
  const exportedDetail = fflate.strFromU8(exportedFiles['xl/worksheets/sheet1.xml']);
  const exportedSummary = fflate.strFromU8(exportedFiles['xl/worksheets/sheet2.xml']);
  check(exportedWorkbook.includes('分类明细') && exportedWorkbook.includes('分类汇总'), '浏览器导出的工作簿含“分类明细”和“分类汇总”两个表');
  check((exportedDetail.match(/<row /g) || []).length === 17 && exportedDetail.includes('示例小馆') && !exportedDetail.includes('示例地铁'), '明细只有表头 + “其他”分类的 16 行，没有其他分类交易');
  check(exportedDetail.includes('<c r="G2" s="3"><v>120.00</v></c>') && exportedDetail.includes('>其他</t>'), '明细金额为数值单元格，分类列写“其他”');
  check(exportedSummary.includes('导出范围：「其他」分类') && exportedSummary.includes('共 16 笔（已分类 16 笔，待分类 0 笔）'), '汇总页写明“其他”分类及 16 笔');
  check(!exportedSummary.includes('餐饮') && !exportedSummary.includes('交通出行'), '“其他”分类的汇总只含本分类，不含其他分类');
  await click('.export-share');
  await waitFor("document.querySelector('#preview-toast') && document.querySelector('#preview-toast').textContent.indexOf('已打开发送面板') !== -1", '直接发送入口完成一次导出');
  await delay(80);
  check((await pageState()).data.exporting === false, '直接发送后按钮状态恢复，可再次导出');
} catch (err) {
  failed = true;
  console.error('\nSMOKE FAILED:', err.message);
} finally {
  if (consoleErrors.length) {
    failed = true;
    console.error('\nConsole errors (' + consoleErrors.length + '):');
    consoleErrors.forEach((line) => console.error('  ' + line));
  }
  if (consoleWarnings.length) {
    console.warn('\nConsole warnings (' + consoleWarnings.length + '):');
    consoleWarnings.forEach((line) => console.warn('  ' + line));
  }
  console.log('\nConsole errors:', consoleErrors.length, '| warnings:', consoleWarnings.length);
  try { await Promise.race([send('Browser.close'), delay(1200)]); } catch (err) { /* ignore */ }
  try { ws.close(); } catch (err) { /* ignore */ }
  chrome.kill();
  await delay(300);
  try { fs.rmSync(profileDir, { recursive: true, force: true }); } catch (err) { /* ignore */ }
  console.log(failed ? 'RESULT: FAIL' : 'RESULT: PASS');
  process.exit(failed ? 1 : 0);
}

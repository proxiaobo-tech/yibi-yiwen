// 轻量静态检查：JSON 可读、页面文件齐全、JS 可编译、WXML 标签配对、无网络请求代码。
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const mp = path.join(root, 'miniprogram');
let failures = 0;
const fail = (message) => { failures++; console.error('  ✗ ' + message); };

function walk(dir, predicate, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, predicate, out);
    else if (predicate(full)) out.push(full);
  }
  return out;
}

function checkJson(file) {
  try { JSON.parse(fs.readFileSync(file, 'utf8')); } catch (err) { fail('JSON 无效：' + path.relative(root, file) + ' — ' + err.message); }
}

function checkWxml(file) {
  const source = fs.readFileSync(file, 'utf8').replace(/<!--[\s\S]*?-->/g, '');
  const stack = [];
  const voidTags = new Set(['input', 'image', 'br', 'hr', 'meta']);
  let i = 0;
  while (i < source.length) {
    const lt = source.indexOf('<', i);
    if (lt === -1) break;
    if (source.startsWith('</', lt)) {
      const end = source.indexOf('>', lt);
      if (end === -1) return fail('WXML 标签未闭合：' + path.relative(root, file));
      const tag = source.slice(lt + 2, end).trim().toLowerCase();
      const top = stack.pop();
      if (top !== tag) return fail('WXML 标签不配对：' + path.relative(root, file) + ' 期望 </' + top + '>，实际 </' + tag + '>');
      i = end + 1;
      continue;
    }
    const open = /^<([A-Za-z][\w-]*)/.exec(source.slice(lt, lt + 60));
    if (!open) { i = lt + 1; continue; }
    const tag = open[1].toLowerCase();
    let j = lt + open[0].length;
    let quote = '';
    let selfClosing = false;
    while (j < source.length) {
      const ch = source[j];
      if (quote) {
        if (ch === quote) quote = '';
      } else if (ch === '"' || ch === "'") {
        quote = ch;
      } else if (ch === '>') {
        selfClosing = source.slice(Math.max(lt, j - 2), j).trim().endsWith('/');
        break;
      }
      j++;
    }
    if (j >= source.length) return fail('WXML 标签未闭合：' + path.relative(root, file) + ' <' + tag + '>');
    if (!selfClosing && !voidTags.has(tag)) stack.push(tag);
    i = j + 1;
  }
  if (stack.length) fail('WXML 标签未闭合：' + path.relative(root, file) + ' 剩余 ' + stack.join(','));
}

console.log('1. JSON 与页面结构');
const jsonFiles = [
  path.join(root, 'project.config.json'),
  path.join(root, 'package.json'),
  ...walk(mp, (file) => file.endsWith('.json'))
];
jsonFiles.forEach(checkJson);
const app = JSON.parse(fs.readFileSync(path.join(mp, 'app.json'), 'utf8'));
for (const route of app.pages) {
  for (const ext of ['.js', '.json', '.wxml', '.wxss']) {
    const file = path.join(mp, route + ext);
    if (!fs.existsSync(file)) fail('缺少页面文件：' + path.relative(root, file));
  }
}
for (const item of app.tabBar.list) {
  if (!app.pages.includes(item.pagePath)) fail('tabBar 指向不存在的页面：' + item.pagePath);
  for (const icon of [item.iconPath, item.selectedIconPath]) {
    const file = path.join(mp, icon);
    if (!fs.existsSync(file)) fail('缺少 tabBar 图标：' + icon);
    else if (fs.statSync(file).size > 40 * 1024) fail('tabBar 图标超过 40KB：' + icon);
  }
}

console.log('2. JS 语法');
for (const file of walk(mp, (name) => name.endsWith('.js'))) {
  try {
    new vm.Script(fs.readFileSync(file, 'utf8'), { filename: file });
  } catch (err) {
    fail('JS 语法错误：' + path.relative(root, file) + ' — ' + err.message);
  }
}

console.log('3. WXML 标签配对');
for (const file of walk(mp, (name) => name.endsWith('.wxml'))) checkWxml(file);

console.log('4. 隐私与离线检查');
const forbidden = /wx\.request\s*\(|wx\.uploadFile\s*\(|wx\.downloadFile\s*\(|wx\.cloud\b|XMLHttpRequest|fetch\s*\(/;
for (const file of walk(mp, (name) => name.endsWith('.js'))) {
  const source = fs.readFileSync(file, 'utf8');
  if (forbidden.test(source)) fail('小程序代码中出现了网络请求：' + path.relative(root, file));
}
if (/eval\s*\(|new\s+Function\s*\(/.test(walk(mp, (name) => name.endsWith('.js')).map((f) => fs.readFileSync(f, 'utf8')).join('\n'))) {
  fail('小程序代码中出现了 eval / new Function');
}

console.log(failures ? 'STATIC CHECK: FAIL (' + failures + ')' : 'STATIC CHECK: PASS');
process.exit(failures ? 1 : 0);

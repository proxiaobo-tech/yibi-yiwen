const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { createMemoryWx } = require('./memory-wx.js');
const fflate = require('../miniprogram/libs/fflate.js');
const parser = require('../miniprogram/utils/parse.js');

global.wx = createMemoryWx();
const store = require('../miniprogram/utils/store.js');
const xlsx = require('../miniprogram/utils/xlsx.js');

const samplePath = path.join(__dirname, '..', 'samples', '微信支付账单_合成示例.xlsx');

function setupClassified() {
  global.wx = createMemoryWx();
  const parsed = parser.parseBillFile({ bytes: fs.readFileSync(samplePath), fileName: 'sample.xlsx' });
  store.importParsed(parsed, { name: 'sample.xlsx' });
  const list = store.getDay('2026-12-18');
  const pick = (goods) => list.find((tx) => tx.goods === goods);
  store.classifyTransaction('2026-12-18', pick('茶叶蛋').id, 'cat_food');
  store.classifyTransaction('2026-12-18', pick('豆浆油条').id, 'cat_food');
  store.classifyTransaction('2026-12-18', pick('燕麦拿铁').id, 'cat_food');
  store.classifyTransaction('2026-12-18', pick('午餐').id, 'cat_food');
  store.classifyTransaction('2026-12-18', pick('乘车码').id, 'cat_transit');
  store.classifyTransaction('2026-12-18', list.find((tx) => tx.counterparty === '示例好友A').id, 'cat_social');
  const all = store.getDays().slice().sort((a, b) => (a.date < b.date ? -1 : 1)).flatMap((d) => store.getDay(d.date));
  return { all, categories: store.getCategories() };
}

test('明细数据：最新在前、金额为数字、分类与待分类清楚', () => {
  const { all, categories } = setupClassified();
  const detail = xlsx.getDetailData(all, categories);
  assert.deepEqual(detail.headers, xlsx.DETAIL_HEADERS);
  assert.equal(detail.rows.length, 20);
  // 最新一笔是 12-18 21:40:12 的转账，时间倒序。
  assert.equal(detail.rows[0][0], '2026-12-18');
  assert.equal(detail.rows[0][1], '21:40:12');
  const coffee = detail.rows.find((row) => row[3] === '示例咖啡店');
  assert.ok(coffee);
  assert.equal(coffee[5], '支出');
  assert.equal(typeof coffee[6], 'number');
  assert.equal(coffee[6], 28);
  assert.equal(coffee[9], '餐饮');
  assert.equal(coffee[11], 'DEMO202612180003');
  const pending = detail.rows.find((row) => row[3] === '示例便利店');
  assert.equal(pending[9], '待分类');
  assert.equal(pending[10], '');
  const neutral = detail.rows.find((row) => row[2] === '零钱提现');
  assert.equal(neutral[5], '不计收支');
  assert.equal(neutral[3], '');
  assert.equal(neutral[12], '');
});

test('分类汇总：按目录顺序、待分类最后，金额与总计正确', () => {
  const { all, categories } = setupClassified();
  const summary = xlsx.getSummaryData(all, categories);
  assert.equal(summary.classifiedCount, 6);
  assert.equal(summary.pendingCount, 14);
  assert.deepEqual(summary.rows.map((g) => g.name), ['餐饮', '交通出行', '人情往来', '待分类']);
  const food = summary.rows[0];
  assert.equal(food.count, 4);
  assert.equal(food.expenseCents, 7950);
  assert.equal(food.incomeCents, 0);
  assert.equal(food.neutralCents, 0);
  const transit = summary.rows[1];
  assert.equal(transit.count, 1);
  assert.equal(transit.expenseCents, 400);
  const social = summary.rows[2];
  assert.equal(social.expenseCents, 0);
  assert.equal(social.incomeCents, 5000);
  const pending = summary.rows[3];
  assert.equal(pending.count, 14);
  assert.equal(summary.totals.count, 20);
  assert.equal(summary.totals.expenseCents, 69910);
  assert.equal(summary.totals.incomeCents, 38700);
  assert.equal(summary.totals.neutralCents, 10000);
  assert.equal(summary.totals.incomeCents - summary.totals.expenseCents, -31210);
});

test('生成的工作簿是带两张表的合法 ZIP，金额是数值单元格', () => {
  const { all, categories } = setupClassified();
  const generatedAt = Date.UTC(2026, 11, 18, 2, 50, 0);
  const out = xlsx.buildClassifiedWorkbook(all, categories, { generatedAt, scopeLabel: '全部账单' });
  assert.equal(out.fileName, '一笔一问_分类账单.xlsx');
  assert.equal(out.rowCount, 20);
  assert.ok(out.bytes instanceof Uint8Array);
  assert.equal(out.bytes[0], 0x50);
  assert.equal(out.bytes[1], 0x4b);
  const files = fflate.unzipSync(out.bytes);
  for (const name of [
    '[Content_Types].xml', '_rels/.rels', 'xl/workbook.xml', 'xl/styles.xml',
    'xl/worksheets/sheet1.xml', 'xl/worksheets/sheet2.xml', 'xl/_rels/workbook.xml.rels',
    'docProps/core.xml', 'docProps/app.xml'
  ]) {
    assert.ok(files[name], '缺少 ' + name);
  }
  const workbookXml = fflate.strFromU8(files['xl/workbook.xml']);
  assert.match(workbookXml, /name="分类明细"/);
  assert.match(workbookXml, /name="分类汇总"/);
  const detailXml = fflate.strFromU8(files['xl/worksheets/sheet1.xml']);
  assert.match(detailXml, /<pane ySplit="1" topLeftCell="A2"[^>]*state="frozen"\/>/);
  assert.match(detailXml, /<autoFilter ref="A1:M21"\/>/);
  assert.match(detailXml, /<c r="G10" s="3"><v>36\.50<\/v><\/c>/);
  assert.match(detailXml, />分类<\/t>/);
  assert.match(detailXml, />餐饮<\/t>/);
  assert.match(detailXml, />待分类<\/t>/);
  assert.doesNotMatch(detailXml, /<f>/);
  const summaryXml = fflate.strFromU8(files['xl/worksheets/sheet2.xml']);
  assert.match(summaryXml, /<dimension ref="A1:F9"\/>/);
  assert.match(summaryXml, /<mergeCell ref="A1:F1"\/>/);
  assert.match(summaryXml, /<mergeCell ref="A2:F2"\/>/);
  assert.match(summaryXml, /共 20 笔/);
  assert.match(summaryXml, /已分类 6 笔/);
  assert.match(summaryXml, /待分类 14 笔/);
  assert.match(summaryXml, /账单日期：2026-12-16 至 2026-12-18/);
  assert.match(summaryXml, />收支净额\(元\)<\/t>/);
  assert.match(summaryXml, />-312\.10<\/v>/);
  const styles = fflate.strFromU8(files['xl/styles.xml']);
  assert.match(styles, /formatCode="#,##0\.00"/);
  assert.match(styles, /FF1B6B56/);
});

test('工作簿会转义 XML 特殊字符，公式样子的文本仍是普通字符串', () => {
  const generatedAt = Date.UTC(2026, 11, 18, 2, 50, 0);
  const tx = {
    id: 't1',
    tradeTime: '2026-12-18 09:00:00',
    tradeDate: '2026-12-18',
    type: '商户消费',
    counterparty: '<script>&"测试"',
    goods: '=HYPERLINK("http://example.invalid","点我")',
    direction: 'expense',
    directionRaw: '支出',
    amountCents: 12345,
    payMethod: '零钱',
    status: '支付成功',
    transactionNo: 'A&B',
    merchantNo: 'M<1>',
    note: '第一行\n第二行 & <ok>',
    categoryId: 'x'
  };
  const out = xlsx.buildClassifiedWorkbook([tx], [{ id: 'x', name: '测试&分类', icon: '📦', color: 'slate' }], { generatedAt });
  const files = fflate.unzipSync(out.bytes);
  const detailXml = fflate.strFromU8(files['xl/worksheets/sheet1.xml']);
  const summaryXml = fflate.strFromU8(files['xl/worksheets/sheet2.xml']);
  assert.match(detailXml, /&lt;script&gt;&amp;&quot;测试&quot;/);
  assert.match(detailXml, /=HYPERLINK\(&quot;http:\/\/example\.invalid&quot;,&quot;点我&quot;\)/);
  assert.match(detailXml, />A&amp;B<\/t>/);
  assert.match(detailXml, />M&lt;1&gt;<\/t>/);
  assert.match(detailXml, />第一行\n第二行 &amp; &lt;ok&gt;<\/t>/);
  assert.match(summaryXml, />测试&amp;分类<\/t>/);
  assert.doesNotMatch(detailXml, /<f>/);
});

test('筛选后的子集只汇总子集；空数据拒绝生成', () => {
  const { all, categories } = setupClassified();
  const classified = all.filter((tx) => tx.categoryId);
  const summary = xlsx.getSummaryData(classified, categories);
  assert.equal(summary.classifiedCount, 6);
  assert.equal(summary.pendingCount, 0);
  assert.equal(summary.totals.count, 6);
  assert.equal(summary.rows.some((g) => g.name === '待分类'), false);
  const pending = xlsx.getSummaryData(all.filter((tx) => !tx.categoryId), categories);
  assert.equal(pending.rows.length, 1);
  assert.equal(pending.rows[0].name, '待分类');
  assert.equal(pending.totals.count, 14);
  assert.equal(xlsx.columnLetters(1), 'A');
  assert.equal(xlsx.columnLetters(13), 'M');
  assert.equal(xlsx.columnLetters(27), 'AA');
  assert.throws(() => xlsx.buildClassifiedWorkbook([], categories), /没有可以导出的账单/);
});

test('按分类导出：分类专属文件名、只含该分类明细与单分类汇总', () => {
  const { all, categories } = setupClassified();
  assert.equal(xlsx.buildCategoryFileName('餐饮'), '一笔一问_餐饮_分类账单.xlsx');
  assert.equal(xlsx.buildCategoryFileName(' 咖啡/茶. '), '一笔一问_咖啡_茶_分类账单.xlsx');
  assert.equal(xlsx.buildCategoryFileName('   '), '一笔一问_分类_分类账单.xlsx');
  const food = all.filter((tx) => tx.categoryId === 'cat_food');
  const fileName = xlsx.buildCategoryFileName('餐饮');
  const out = xlsx.buildClassifiedWorkbook(food, categories, {
    generatedAt: Date.UTC(2026, 11, 18, 2, 50, 0),
    scopeLabel: '「餐饮」分类',
    fileName
  });
  assert.equal(out.fileName, fileName);
  assert.equal(out.rowCount, 4);
  assert.deepEqual(out.summary.rows.map((g) => g.name), ['餐饮']);
  assert.equal(out.summary.classifiedCount, 4);
  assert.equal(out.summary.pendingCount, 0);
  assert.equal(out.summary.totals.count, 4);
  assert.equal(out.summary.totals.expenseCents, 7950);
  const files = fflate.unzipSync(out.bytes);
  const detailXml = fflate.strFromU8(files['xl/worksheets/sheet1.xml']);
  const summaryXml = fflate.strFromU8(files['xl/worksheets/sheet2.xml']);
  assert.equal((detailXml.match(/<row /g) || []).length, 5, '表头 1 行 + 餐饮 4 行');
  assert.ok(detailXml.includes('示例咖啡店'));
  assert.ok(!detailXml.includes('示例地铁'));
  assert.ok(!detailXml.includes('待分类'));
  assert.ok(summaryXml.includes('导出范围：「餐饮」分类'));
  assert.ok(summaryXml.includes('共 4 笔（已分类 4 笔，待分类 0 笔）'));
  assert.ok(!summaryXml.includes('交通出行'));
});

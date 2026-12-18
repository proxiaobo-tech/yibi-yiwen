const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { createMemoryWx } = require('./memory-wx.js');
const parser = require('../miniprogram/utils/parse.js');

global.wx = createMemoryWx();
const store = require('../miniprogram/utils/store.js');
const present = require('../miniprogram/utils/present.js');

const sampleName = '微信支付账单_合成示例.xlsx';
const sampleBytes = fs.readFileSync(path.join(__dirname, '..', 'samples', sampleName));

function fresh() {
  global.wx = createMemoryWx();
}

function freshParsed() {
  return parser.parseBillFile({ bytes: sampleBytes, fileName: sampleName });
}

function expectedTotals(transactions) {
  const totals = { expense: 0, income: 0, neutral: 0 };
  transactions.forEach((tx) => { totals[tx.direction] += tx.amountCents; });
  return totals;
}

test.beforeEach(() => fresh());

test('首次使用生成可自定义的默认分类与设置', () => {
  const meta = store.ensureMeta();
  assert.equal(meta.categories.length, 8);
  assert.equal(meta.categories[0].name, '餐饮');
  assert.equal(store.getSetting('autoReviewOnOpen'), true);
  store.setSetting('autoReviewOnOpen', false);
  assert.equal(store.getSetting('autoReviewOnOpen'), false);
  assert.equal(store.getDays().length, 0);
});

test('导入 20 笔账单：按天汇总金额、收支和待分类', () => {
  const parsed = freshParsed();
  const report = store.importParsed(parsed, { name: '我的账单.xlsx', size: 100 });
  assert.equal(report.addedCount, 20);
  assert.equal(report.existingCount, 0);
  assert.equal(report.addedPendingCount, 20);
  assert.equal(report.fromDate, '2026-12-16');
  assert.equal(report.toDate, '2026-12-18');
  assert.equal(report.invalidCount, 0);
  const days = store.getDays();
  assert.deepEqual(days.map((d) => d.date), ['2026-12-18', '2026-12-17', '2026-12-16']);
  assert.deepEqual(days.map((d) => d.count), [13, 5, 2]);
  assert.deepEqual(days.map((d) => d.pendingCount), [13, 5, 2]);
  for (const day of days) {
    const expected = expectedTotals(store.getDay(day.date));
    assert.equal(day.expenseCents, expected.expense);
    assert.equal(day.incomeCents, expected.income);
    assert.equal(day.neutralCents, expected.neutral);
  }
  assert.equal(store.totalPending().count, 20);
  assert.equal(store.getImportHistory().length, 1);
  assert.equal(store.getImportHistory()[0].fileName, '我的账单.xlsx');
});

test('按日期取待分类、按待办建队列', () => {
  store.importParsed(freshParsed(), { name: sampleName });
  const day18 = store.getPending('2026-12-18');
  assert.equal(day18.length, 13);
  const all = store.getPending();
  assert.equal(all.length, 20);
  assert.equal(all[0].tradeDate, '2026-12-18');
  assert.equal(all[0].tradeTime, '2026-12-18 07:30:00');
  assert.equal(all[all.length - 1].tradeDate, '2026-12-16');
});

test('逐笔分类会更新汇总和分类使用数', () => {
  store.importParsed(freshParsed(), { name: sampleName });
  const tx = store.getDay('2026-12-18').find((t) => t.goods === '燕麦拿铁');
  const pendingBefore = store.getSummary('2026-12-18').pendingCents;
  const saved = store.classifyTransaction('2026-12-18', tx.id, 'cat_food');
  assert.equal(saved.categoryId, 'cat_food');
  assert.ok(saved.classifiedAt);
  const summary = store.getSummary('2026-12-18');
  assert.equal(summary.count, 13);
  assert.equal(summary.pendingCount, 12);
  assert.equal(summary.pendingCents, pendingBefore - 2800);
  assert.equal(store.totalPending().count, 19);
  assert.equal(store.getCategoryUsage().cat_food, 1);
  assert.equal(store.getPending('2026-12-18').some((t) => t.id === tx.id), false);
  assert.throws(() => store.classifyTransaction('2026-12-18', tx.id, 'not-exist'), /不存在/);
  assert.throws(() => store.classifyTransaction('2026-12-18', 'nope', 'cat_food'), /没有找到/);
});

test('重复导入不重复入账，更新账单原文但不覆盖已分类', () => {
  const parsed = freshParsed();
  store.importParsed(parsed, { name: sampleName });
  const tx = store.getDay('2026-12-18')[2];
  store.classifyTransaction(tx.tradeDate, tx.id, 'cat_daily');
  const second = store.importParsed(parsed, { name: sampleName });
  assert.equal(second.addedCount, 0);
  assert.equal(second.existingCount, 20);
  assert.equal(second.addedPendingCount, 0);
  assert.equal(store.getDays().reduce((n, d) => n + d.count, 0), 20);
  assert.equal(store.totalPending().count, 19);
  const after = store.getDay('2026-12-18').find((t) => t.id === tx.id);
  assert.equal(after.categoryId, 'cat_daily');
  assert.equal(store.getImportHistory().length, 2);
  assert.equal(store.getImportHistory()[0].addedCount, 0);
});

test('订单状态变化后重新导入，会更新原记录而不是多出一笔', () => {
  const first = freshParsed();
  const target = first.transactions.find((tx) => tx.transactionNo === 'DEMO202612180003');
  store.importParsed(first, { name: sampleName });
  store.classifyTransaction(target.tradeDate, target.id, 'cat_food');
  const second = freshParsed();
  const changed = second.transactions.find((tx) => tx.transactionNo === 'DEMO202612180003');
  changed.status = '已全额退款';
  // 模拟同一笔交易状态变化后的新账单：原始交易单号、时间、方向、金额、类型相同，仅状态不同。
  changed.id = parser.rowId(changed);
  const report = store.importParsed(second, { name: sampleName });
  assert.equal(report.addedCount, 0);
  assert.equal(report.existingCount, 20);
  const list = store.getDay('2026-12-18').filter((tx) => tx.transactionNo === 'DEMO202612180003');
  assert.equal(list.length, 1);
  assert.equal(list[0].status, '已全额退款');
  assert.equal(list[0].categoryId, 'cat_food');
});

test('自定义分类：新增、改名、改图标配色、上移、删除后交易回到待分类', () => {
  store.importParsed(freshParsed(), { name: sampleName });
  const created = store.addCategory({ name: '咖啡因', icon: '☕', color: 'iris' });
  assert.equal(created.name, '咖啡因');
  assert.equal(created.color, 'iris');
  assert.equal(store.getCategories().length, 9);
  assert.throws(() => store.addCategory({ name: '咖啡因' }), /同名/);
  assert.throws(() => store.addCategory({ name: '   ' }), /名字/);
  assert.throws(() => store.addCategory({ name: '一二三四五六七八九十十一十二' }), /12/);
  const tx = store.getDay('2026-12-18').find((t) => t.goods === '燕麦拿铁');
  store.classifyTransaction(tx.tradeDate, tx.id, created.id);
  assert.equal(store.getCategoryUsage()[created.id], 1);
  const updated = store.updateCategory(created.id, { name: '咖啡', color: 'amber', icon: '🧋' });
  assert.equal(updated.name, '咖啡');
  assert.equal(updated.color, 'amber');
  assert.equal(updated.icon, '🧋');
  assert.ok(store.moveCategory(created.id, -1));
  assert.equal(store.getCategories()[7].id, created.id);
  assert.equal(store.moveCategory(created.id, 1), true);
  assert.equal(store.moveCategory(created.id, 1), false);
  const removed = store.deleteCategory(created.id);
  assert.equal(removed.removed, true);
  assert.equal(removed.resetCount, 1);
  assert.equal(store.totalPending().count, 20);
  assert.equal(store.getCategories().some((c) => c.id === created.id), false);
});

test('最后一个分类不可删除，默认分类可以删除', () => {
  let cats = store.getCategories();
  assert.equal(cats.length, 8);
  const first = store.deleteCategory(cats[0].id);
  assert.equal(first.removed, true);
  assert.equal(first.resetCount, 0);
  while (store.getCategories().length > 1) store.deleteCategory(store.getCategories()[0].id);
  assert.equal(store.getCategories().length, 1);
  assert.throws(() => store.deleteCategory(store.getCategories()[0].id), /至少保留一个/);
});

test('清空账单保留分类，之后可重新导入', () => {
  store.importParsed(freshParsed(), { name: sampleName });
  store.addCategory({ name: '我的分类', icon: '🏷️', color: 'mint' });
  const cleared = store.clearTransactions();
  assert.equal(cleared.removedCount, 20);
  assert.equal(store.getDays().length, 0);
  assert.equal(store.totalPending().count, 0);
  assert.equal(store.getImportHistory().length, 0);
  assert.equal(store.getCategories().length, 9);
  const report = store.importParsed(freshParsed(), { name: sampleName });
  assert.equal(report.addedCount, 20);
});

test('展示模型：分类标记、金额和时间供 WXML 直接绑定', () => {
  store.importParsed(freshParsed(), { name: sampleName });
  const tx = store.getDay('2026-12-18').find((t) => t.goods === '燕麦拿铁');
  const pending = present.decorateTransaction(tx, store.getCategories(), '2026-12-18');
  assert.equal(pending._title, '示例咖啡店');
  assert.equal(pending._subtitle, '燕麦拿铁');
  assert.equal(pending._amount, '−¥28.00');
  assert.equal(pending._isPending, true);
  assert.equal(pending._categoryName, '待分类');
  store.classifyTransaction(tx.tradeDate, tx.id, 'cat_food');
  const classified = store.getDay('2026-12-18').find((t) => t.id === tx.id);
  const view = present.decorateTransaction(classified, store.getCategories(), '2026-12-18');
  assert.equal(view._categoryName, '餐饮');
  assert.equal(view._categoryIcon, '🍜');
  assert.equal(view._isPending, false);
  const summary = present.decorateSummary(store.getSummary('2026-12-18'), '2026-12-18');
  assert.equal(summary._dateTitle, '今天');
  assert.equal(summary._pendingCount, 12);
  assert.equal(summary._progress, 8);
});

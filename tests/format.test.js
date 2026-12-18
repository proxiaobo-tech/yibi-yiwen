const test = require('node:test');
const assert = require('node:assert/strict');
const fmt = require('../miniprogram/utils/format.js');

test('金额解析与格式化只用整数分', () => {
  assert.equal(fmt.parseYuanToCents('¥28.00'), 2800);
  assert.equal(fmt.parseYuanToCents('￥1,234.5'), 123450);
  assert.equal(fmt.parseYuanToCents('0.01'), 1);
  assert.equal(fmt.parseYuanToCents('−12.34'), -1234);
  assert.equal(fmt.parseYuanToCents('not-a-number'), null);
  assert.equal(fmt.parseYuanToCents(''), null);
  assert.equal(fmt.formatCurrency(123456), '¥1,234.56');
  assert.equal(fmt.formatSignedCurrency(2800, 'expense'), '−¥28.00');
  assert.equal(fmt.formatSignedCurrency(12900, 'income'), '+¥129.00');
  assert.equal(fmt.formatSignedCurrency(30000, 'neutral'), '¥300.00');
  assert.equal(fmt.formatCurrency(-50), '¥0.50');
});

test('收支方向与日期标签', () => {
  assert.equal(fmt.normalizeDirection('支出'), 'expense');
  assert.equal(fmt.normalizeDirection('收入'), 'income');
  assert.equal(fmt.normalizeDirection('/'), 'neutral');
  assert.equal(fmt.directionLabel('neutral'), '不计收支');
  assert.equal(fmt.chinaTodayString(Date.UTC(2026, 11, 18, 15, 59, 59)), '2026-12-18');
  assert.equal(fmt.chinaTodayString(Date.UTC(2026, 11, 18, 16, 0, 0)), '2026-12-19');
  assert.equal(fmt.dateTitle('2026-12-18', '2026-12-18'), '今天');
  assert.equal(fmt.dateTitle('2026-12-17', '2026-12-18'), '昨天');
  assert.equal(fmt.dateTitle('2026-12-16', '2026-12-18'), '前天');
  assert.equal(fmt.dateTitle('2026-11-03', '2026-12-18'), '11月3日');
  assert.equal(fmt.dateTitle('2025-11-03', '2026-12-18'), '2025年11月3日');
  assert.equal(fmt.weekdayOf('2026-12-18'), '周五');
  assert.equal(fmt.shortTime('2026-12-18 08:12:05'), '08:12');
  assert.equal(fmt.maskNumber('DEMO202612180001'), 'DEMO ···· 0001');
});

test('交易标题在交易对方缺失时回退到商品或类型', () => {
  assert.equal(fmt.transactionTitle({ counterparty: '示例咖啡店', goods: '拿铁', type: '商户消费' }), '示例咖啡店');
  assert.equal(fmt.transactionTitle({ counterparty: '/', goods: '拿铁', type: '商户消费' }), '拿铁');
  assert.equal(fmt.transactionTitle({ counterparty: '/', goods: '/', type: '零钱提现' }), '零钱提现');
  assert.equal(fmt.validNote('/'), '');
  assert.equal(fmt.validNote('AA 晚饭'), 'AA 晚饭');
});

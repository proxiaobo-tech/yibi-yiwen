const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const parser = require('../miniprogram/utils/parse.js');

const samples = path.join(__dirname, '..', 'samples');
const csvName = '微信支付账单_合成示例.csv';
const xlsxName = '微信支付账单_合成示例.xlsx';

test('CSV 合成账单：识别表头、金额、方向，并跳过前言和页脚', () => {
  const bytes = fs.readFileSync(path.join(samples, csvName));
  const result = parser.parseBillFile({ bytes, fileName: csvName });
  assert.equal(result.fileType, 'csv');
  assert.equal(result.transactions.length, 20);
  assert.equal(result.warnings.length, 0);
  assert.deepEqual(result.range, { fromDate: '2026-12-16', toDate: '2026-12-18' });
  const byNo = Object.fromEntries(result.transactions.map((tx) => [tx.transactionNo, tx]));
  assert.equal(byNo.DEMO202612180003.amountCents, 2800);
  assert.equal(byNo.DEMO202612180003.direction, 'expense');
  assert.equal(byNo.DEMO202612180003.counterparty, '示例咖啡店');
  assert.equal(byNo.DEMO202612180011.direction, 'income');
  assert.equal(byNo.DEMO202612180012.direction, 'neutral');
  assert.equal(byNo['DEMO202612170003-R'].status, '已全额退款');
  assert.equal(byNo.DEMO202612180010.note, '生日快乐');
});

test('XLSX 合成账单与 CSV 解析出完全相同的交易', () => {
  const csv = parser.parseBillFile({ bytes: fs.readFileSync(path.join(samples, csvName)), fileName: csvName });
  const xlsx = parser.parseBillFile({ bytes: fs.readFileSync(path.join(samples, xlsxName)), fileName: xlsxName });
  assert.equal(xlsx.fileType, 'xlsx');
  assert.deepEqual(xlsx.transactions, csv.transactions);
});

test('id 对同一行保持稳定，重复导入不会产生新 id', () => {
  const bytes = fs.readFileSync(path.join(samples, xlsxName));
  const a = parser.parseBillFile({ bytes, fileName: xlsxName });
  const b = parser.parseBillFile({ bytes: bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength), fileName: xlsxName });
  assert.deepEqual(a.transactions.map((tx) => tx.id), b.transactions.map((tx) => tx.id));
  assert.equal(new Set(a.transactions.map((tx) => tx.id)).size, 20);
});

test('CSV 支持引号、逗号、换行和转义引号', () => {
  const text = '说明行\n交易时间,交易类型,交易对方,商品,收/支,金额(元),支付方式,当前状态,交易单号,商户单号,备注\n' +
    '2026-12-18 08:00:00,商户消费,"示例,咖啡店","拿铁 ""大杯""",支出,"¥1,028.50",零钱,支付成功,A-1,M-1,"第一行\n第二行"\n';
  const rows = parser.parseCsvText(text);
  const result = parser.normalizedRows(rows);
  assert.equal(result.transactions.length, 1);
  assert.equal(result.transactions[0].counterparty, '示例,咖啡店');
  assert.equal(result.transactions[0].goods, '拿铁 "大杯"');
  assert.equal(result.transactions[0].amountCents, 102850);
  assert.equal(result.transactions[0].note, '第一行\n第二行');
});

test('异常账单给出可展示的错误，坏行会被跳过并计数', () => {
  assert.throws(
    () => parser.parseBillFile({ bytes: Buffer.from('hello'), fileName: 'x.zip' }),
    (err) => err instanceof parser.BillParseError && err.code === 'ZIP_NOT_SUPPORTED'
  );
  assert.throws(
    () => parser.parseBillFile({ bytes: Buffer.from('not a workbook'), fileName: 'x.xlsx' }),
    (err) => err instanceof parser.BillParseError && err.code === 'UNREADABLE_XLSX'
  );
  assert.throws(
    () => parser.normalizedRows([['a', 'b'], ['c', 'd']]),
    (err) => err instanceof parser.BillParseError && err.code === 'HEADER_NOT_FOUND'
  );
  const rows = [
    ['交易时间', '交易类型', '交易对方', '商品', '收/支', '金额(元)', '支付方式', '当前状态', '交易单号', '商户单号', '备注'],
    ['2026-12-18 08:00:00', '商户消费', '店', '商品', '支出', '¥12.00', '零钱', '支付成功', 'A', 'M', '/'],
    ['2026-12-18 08:01:00', '商户消费', '店', '商品', '支出', '不是金额', '零钱', '支付成功', 'B', 'M', '/'],
    ['2026-12-18 08:00:00', '商户消费', '店', '商品', '支出', '¥12.00', '零钱', '支付成功', 'A', 'M', '/']
  ];
  const result = parser.normalizedRows(rows);
  assert.equal(result.transactions.length, 1);
  assert.equal(result.warnings.length, 2);
  assert.match(result.warnings[0].reason, /金额/);
  assert.match(result.warnings[1].reason, /重复/);
});

test('Excel 数值日期会转换成北京时间字面时间', () => {
  const serial = Date.UTC(2026, 11, 18, 8, 12, 5) / 86400000 + 25569;
  assert.equal(parser.excelSerialToTime(serial), '2026-12-18 08:12:05');
  assert.equal(parser.normalizeTradeTime('2026/12/8 7:03'), '2026-12-08 07:03:00');
});

test('旧版 xls 会被明确拒绝', () => {
  assert.throws(
    () => parser.parseBillFile({ bytes: Buffer.from('abc'), fileName: '老账单.xls' }),
    (err) => err instanceof parser.BillParseError && err.code === 'XLS_NOT_SUPPORTED'
  );
});

const {
  formatCurrency,
  formatSignedCurrency,
  yuanNumber,
  directionLabel,
  dateTitle,
  dateWithWeekday,
  fullDateLabel,
  shortTime,
  maskNumber,
  transactionTitle,
  transactionSubtitle,
  validNote,
  weekdayOf,
  chinaTodayString
} = require('./format.js');

function categoryMap(categories) {
  const map = {};
  for (let i = 0; i < (categories || []).length; i++) map[categories[i].id] = categories[i];
  return map;
}

function decorateTransaction(tx, categories, todayStr) {
  const today = todayStr || chinaTodayString();
  const map = categoryMap(categories);
  const category = tx.categoryId && map[tx.categoryId] ? map[tx.categoryId] : null;
  const sign = tx.direction === 'expense' ? '−' : tx.direction === 'income' ? '+' : '';
  return Object.assign({}, tx, {
    _title: transactionTitle(tx),
    _subtitle: transactionSubtitle(tx),
    _amount: formatSignedCurrency(tx.amountCents, tx.direction),
    _amountAbs: '¥' + yuanNumber(tx.amountCents),
    _amountNumber: yuanNumber(tx.amountCents),
    _sign: sign,
    _directionLabel: directionLabel(tx.direction),
    _time: shortTime(tx.tradeTime),
    _dateLabel: dateTitle(tx.tradeDate, today),
    _dateWithWeekday: dateWithWeekday(tx.tradeDate, today),
    _fullDateLabel: fullDateLabel(tx.tradeDate),
    _weekday: weekdayOf(tx.tradeDate),
    _category: category,
    _categoryName: category ? category.name : '待分类',
    _categoryIcon: category ? category.icon : '?',
    _categoryColor: category ? category.color : 'slate',
    _isPending: !category,
    _note: validNote(tx.note),
    _maskedNo: maskNumber(tx.transactionNo),
    _typeLabel: tx.type || '未提供交易类型',
    _payMethod: tx.payMethod && tx.payMethod !== '/' ? tx.payMethod : '未提供',
    _status: tx.status && tx.status !== '/' ? tx.status : '未提供',
    _isRefund: /退款/.test(String(tx.status || ''))
  });
}

function decorateSummary(summary, todayStr) {
  if (!summary) return null;
  const date = summary.date;
  const detail = {
    _dateTitle: dateTitle(date, todayStr),
    _dateWithWeekday: dateWithWeekday(date, todayStr),
    _fullDateLabel: fullDateLabel(date),
    _weekday: weekdayOf(date),
    _dayNumber: parseInt(String(date).slice(8, 10), 10),
    _monthDay: parseInt(String(date).slice(5, 7), 10) + '月' + parseInt(String(date).slice(8, 10), 10) + '日',
    _expense: formatCurrency(summary.expenseCents),
    _income: formatCurrency(summary.incomeCents),
    _neutral: formatCurrency(summary.neutralCents || 0),
    _pendingAmount: formatCurrency(summary.pendingCents || 0),
    _count: summary.count,
    _pendingCount: summary.pendingCount,
    _classifiedCount: summary.count - summary.pendingCount,
    _progress: summary.count ? Math.round(((summary.count - summary.pendingCount) / summary.count) * 100) : 0,
    _isComplete: summary.pendingCount === 0
  };
  return Object.assign({}, summary, detail);
}

function decorateCategories(categories, usage) {
  return (categories || []).map((cat) => Object.assign({}, cat, {
    _usage: (usage && usage[cat.id]) || 0
  }));
}

function decorateImport(record) {
  const imported = new Date(record.importedAt);
  let time = '';
  if (Number.isFinite(imported.getTime())) {
    const d = new Date(imported.getTime() + 8 * 60 * 60 * 1000);
    const pad = (n) => (n < 10 ? '0' + n : '' + n);
    time = d.getUTCFullYear() + '-' + pad(d.getUTCMonth() + 1) + '-' + pad(d.getUTCDate()) +
      ' ' + pad(d.getUTCHours()) + ':' + pad(d.getUTCMinutes());
  }
  const range = record.fromDate && record.toDate
    ? (record.fromDate === record.toDate ? record.fromDate : record.fromDate + ' 至 ' + record.toDate)
    : '';
  return Object.assign({}, record, { _time: time, _range: range });
}

module.exports = {
  categoryMap,
  decorateTransaction,
  decorateSummary,
  decorateCategories,
  decorateImport
};

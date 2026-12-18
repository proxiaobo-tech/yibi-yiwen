const store = require('../../utils/store.js');
const fmt = require('../../utils/format.js');
const present = require('../../utils/present.js');

Page({
  data: {
    ready: false,
    hasData: false,
    months: [],
    totalDays: 0,
    pendingCount: 0,
    totalExpense: '¥0.00',
    totalIncome: '¥0.00'
  },

  onShow() {
    this.load();
  },

  load() {
    const today = fmt.chinaTodayString();
    const days = store.getDays();
    let totalExpenseCents = 0;
    let totalIncomeCents = 0;
    let pendingCount = 0;
    const monthMap = {};
    const months = [];
    days.forEach((raw) => {
      const day = present.decorateSummary(raw, today);
      totalExpenseCents += raw.expenseCents || 0;
      totalIncomeCents += raw.incomeCents || 0;
      pendingCount += raw.pendingCount || 0;
      const key = raw.date.slice(0, 7);
      if (!monthMap[key]) {
        monthMap[key] = { key, label: fmt.monthLabel(key), days: [], count: 0, txCount: 0 };
        months.push(monthMap[key]);
      }
      monthMap[key].days.push(day);
      monthMap[key].count++;
      monthMap[key].txCount += raw.count || 0;
    });
    this.setData({
      ready: true,
      hasData: days.length > 0,
      months,
      totalDays: days.length,
      pendingCount,
      totalExpense: fmt.formatCurrency(totalExpenseCents),
      totalIncome: fmt.formatCurrency(totalIncomeCents)
    });
  },

  goDay(e) {
    const date = e.currentTarget.dataset.date;
    if (!date) return;
    wx.navigateTo({ url: '/pages/day/day?date=' + encodeURIComponent(date) });
  },

  goImport() {
    wx.switchTab({ url: '/pages/import/import' });
  },

  goExport() {
    wx.navigateTo({ url: '/pages/export/export' });
  }
});

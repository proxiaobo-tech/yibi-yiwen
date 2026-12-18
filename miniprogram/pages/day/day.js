const store = require('../../utils/store.js');
const fmt = require('../../utils/format.js');
const present = require('../../utils/present.js');

Page({
  data: {
    ready: false,
    date: '',
    summary: null,
    transactions: [],
    hasPending: false,
    pendingCount: 0,
    isEmpty: false
  },

  onLoad(options) {
    this._date = decodeURIComponent((options && options.date) || '');
    wx.setNavigationBarTitle({ title: '账单明细' });
  },

  onShow() {
    this.load();
  },

  load() {
    const date = this._date;
    if (!date || fmt.parseDateOnly(date) === null) {
      this.setData({ ready: true, isEmpty: true });
      return;
    }
    const today = fmt.chinaTodayString();
    const raw = store.getDay(date);
    const summaryRaw = store.getSummary(date);
    if (!raw.length || !summaryRaw) {
      wx.setNavigationBarTitle({ title: fmt.dateTitle(date, today) + '的账单' });
      this.setData({
        ready: true,
        date,
        summary: null,
        transactions: [],
        hasPending: false,
        pendingCount: 0,
        isEmpty: true
      });
      return;
    }
    const categories = store.getCategories();
    const summary = present.decorateSummary(summaryRaw, today);
    wx.setNavigationBarTitle({ title: summary._dateTitle + '的账单' });
    this.setData({
      ready: true,
      date,
      summary,
      transactions: raw.map((tx) => present.decorateTransaction(tx, categories, today)),
      hasPending: summary.pendingCount > 0,
      pendingCount: summary.pendingCount,
      isEmpty: false
    });
  },

  startReview() {
    if (this.data.isEmpty) return;
    wx.navigateTo({
      url: '/pages/review/review?date=' + encodeURIComponent(this.data.date) + '&from=day'
    });
  },

  editReview() {
    if (this.data.isEmpty) return;
    wx.navigateTo({
      url: '/pages/review/review?date=' + encodeURIComponent(this.data.date) + '&mode=edit&from=day'
    });
  },

  onTapTx(e) {
    const id = e.currentTarget.dataset.id;
    const tx = this.data.transactions.filter((item) => item.id === id)[0];
    if (!tx) return;
    const base = '/pages/review/review?date=' + encodeURIComponent(this.data.date) +
      '&from=day&id=' + encodeURIComponent(id);
    if (tx._isPending) {
      wx.navigateTo({ url: base });
    } else {
      wx.navigateTo({ url: base + '&mode=edit' });
    }
  },

  goImport() {
    wx.switchTab({ url: '/pages/import/import' });
  },

  goHome() {
    wx.switchTab({ url: '/pages/home/home' });
  }
});

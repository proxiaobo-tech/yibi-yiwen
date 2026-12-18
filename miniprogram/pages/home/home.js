const store = require('../../utils/store.js');
const fmt = require('../../utils/format.js');
const present = require('../../utils/present.js');

Page({
  data: {
    ready: false,
    today: '',
    dateHeadline: '',
    greeting: '',
    hasData: false,
    hasPending: false,
    heroTitle: '',
    heroSub: '',
    pendingCount: 0,
    pendingCentsText: '¥0.00',
    todayHasData: false,
    todayDecor: null,
    recentDays: [],
    latestDay: null,
    totalDays: 0
  },

  onShow() {
    this.load();
  },

  load() {
    try {
      const today = fmt.chinaTodayString();
      const todayParts = fmt.parseDateOnly(today);
      const days = store.getDays();
      const pending = store.totalPending();
      const todayDecor = present.decorateSummary(store.getSummary(today), today);
      const recentDays = days.slice(0, 4).map((day) => present.decorateSummary(day, today));
      const hasPending = pending.count > 0;
      let heroTitle = '';
      let heroSub = '';
      if (hasPending) {
        heroTitle = '账单，等你分一分';
        if (todayDecor && todayDecor.pendingCount > 0) {
          heroSub = '今天先来。不用急着一次做完，一笔一笔选就好。';
        } else if (recentDays.length) {
          heroSub = '从最近导入的 ' + recentDays[0]._dateTitle + ' 开始，一笔一笔选。';
        }
      } else {
        heroTitle = '每一笔，都有了去处。';
        heroSub = '今天和以前导入的账单，全部归类完成。';
      }
      this.setData({
        ready: true,
        today,
        dateHeadline: todayParts.m + '月' + todayParts.d + '日 · ' + fmt.weekdayOf(today),
        greeting: fmt.greeting(),
        hasData: days.length > 0,
        hasPending,
        heroTitle,
        heroSub,
        pendingCount: pending.count,
        pendingCentsText: fmt.formatCurrency(pending.cents),
        todayHasData: !!todayDecor,
        todayDecor,
        recentDays,
        latestDay: recentDays[0] || null,
        totalDays: days.length
      });
    } catch (err) {
      console.error(err);
      this.setData({ ready: true });
      wx.showToast({ title: '本地数据读取失败', icon: 'none' });
      return;
    }

    const app = getApp();
    const pendingCount = this.data.pendingCount;
    if (pendingCount > 0 && store.getSetting('autoReviewOnOpen') && !app.globalData.autoReviewShown) {
      app.globalData.autoReviewShown = true;
      wx.navigateTo({ url: '/pages/review/review' });
    }
  },

  goReview() {
    const app = getApp();
    app.globalData.autoReviewShown = true;
    wx.navigateTo({ url: '/pages/review/review' });
  },

  goImport() {
    wx.switchTab({ url: '/pages/import/import' });
  },

  goBills() {
    wx.switchTab({ url: '/pages/bills/bills' });
  },

  goDay(e) {
    const date = e.currentTarget.dataset.date;
    if (!date) return;
    wx.navigateTo({ url: '/pages/day/day?date=' + encodeURIComponent(date) });
  }
});

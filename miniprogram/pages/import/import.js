const store = require('../../utils/store.js');
const present = require('../../utils/present.js');
const { parseBillFile } = require('../../utils/parse.js');

Page({
  data: {
    ready: false,
    importing: false,
    autoReview: true,
    history: [],
    hasHistory: false,
    dayCount: 0,
    storedCount: 0,
    pendingCount: 0
  },

  onShow() {
    this.load();
  },

  load() {
    const days = store.getDays();
    let storedCount = 0;
    days.forEach((day) => { storedCount += day.count || 0; });
    const history = store.getImportHistory().map(present.decorateImport);
    this.setData({
      ready: true,
      autoReview: !!store.getSetting('autoReviewOnOpen'),
      history,
      hasHistory: history.length > 0,
      dayCount: days.length,
      storedCount,
      pendingCount: store.totalPending().count
    });
  },

  onAutoChange(e) {
    const enabled = !!e.detail.value;
    store.setSetting('autoReviewOnOpen', enabled);
    this.setData({ autoReview: enabled });
    wx.showToast({
      title: enabled ? '打开时会自动接着问' : '打开时不再自动进入',
      icon: 'none'
    });
  },

  chooseBill() {
    if (this._reading) return;
    wx.chooseMessageFile({
      count: 1,
      type: 'file',
      success: (res) => {
        const file = res.tempFiles && res.tempFiles[0];
        if (file) this.importFile(file);
      },
      fail: (err) => {
        if (err && /cancel/.test(err.errMsg || '')) return;
        wx.showToast({ title: '没有选到文件，请再试一次', icon: 'none' });
      }
    });
  },

  importFile(file) {
    const name = file.name || '微信支付账单';
    const path = file.path || file.tempFilePath;
    if (!path) {
      wx.showToast({ title: '没有拿到文件，请重新选择', icon: 'none' });
      return;
    }
    if (Number(file.size) > 20 * 1024 * 1024) {
      wx.showModal({
        title: '文件有点大',
        content: '请选择 20MB 以内的微信支付个人账单文件。通常一份账单只有几百 KB 到几 MB。',
        showCancel: false,
        confirmText: '知道了'
      });
      return;
    }
    this._reading = true;
    this.setData({ importing: true });
    wx.showLoading({ title: '正在读账单…', mask: true });
    try {
      const bytes = wx.getFileSystemManager().readFileSync(path);
      const parsed = parseBillFile({ bytes, fileName: name });
      const report = store.importParsed(parsed, { name, size: file.size });
      wx.hideLoading();
      this._reading = false;
      this.setData({ importing: false });
      this.load();
      // 文件刚刚读完，用户已经看到了结果；本次会话不再由首页重复拉进分类。
      getApp().globalData.autoReviewShown = true;
      this.showReport(report);
    } catch (err) {
      wx.hideLoading();
      this._reading = false;
      this.setData({ importing: false });
      this.showImportError(err);
    }
  },

  showImportError(err) {
    console.error('导入账单失败', err);
    const message = (err && (err.userMessage || err.message)) || '没有读懂这份文件。请确认它是微信支付“用于个人对账”导出的原始 .xlsx 或 .csv 文件。';
    wx.showModal({
      title: '这份账单没读进来',
      content: message,
      showCancel: false,
      confirmText: '知道了'
    });
  },

  showReport(report) {
    const lines = [];
    lines.push('读取 ' + report.transactionCount + ' 笔交易。');
    lines.push('账单日期：' + report.fromDate + ' 至 ' + report.toDate + '。');
    if (report.addedCount > 0) lines.push('新增 ' + report.addedCount + ' 笔，等待你逐笔分类。');
    else lines.push('没有新增记录，已经在库里的账单不会重复记账。');
    if (report.existingCount > 0 && report.addedCount > 0) {
      lines.push('另有 ' + report.existingCount + ' 笔以前导入过，分类结果保持不变。');
    } else if (report.existingCount > 0 && report.addedCount === 0) {
      lines.push('已存在的分类结果保持不变。');
    }
    if (report.invalidCount > 0) lines.push('跳过 ' + report.invalidCount + ' 行无法识别或重复的内容。');
    const hasPending = report.pendingTotalAfter > 0;
    wx.showModal({
      title: '账单读进来了',
      content: lines.join('\n'),
      showCancel: hasPending,
      confirmText: hasPending ? '开始分类' : '好的',
      cancelText: '稍后',
      confirmColor: '#1B6B56',
      success: (res) => {
        if (hasPending && res.confirm) {
          wx.navigateTo({ url: '/pages/review/review' });
        }
      }
    });
  },

  clearData() {
    if (this.data.storedCount === 0) {
      wx.showToast({ title: '还没有账单记录', icon: 'none' });
      return;
    }
    wx.showModal({
      title: '清空本机账单记录？',
      content: '将删除本机保存的 ' + this.data.storedCount + ' 笔账单及其分类结果，自定义分类目录会保留。此操作无法撤销。',
      confirmText: '清空',
      confirmColor: '#B55237',
      cancelText: '取消',
      success: (res) => {
        if (!res.confirm) return;
        try {
          const result = store.clearTransactions();
          getApp().globalData.autoReviewShown = true;
          this.load();
          wx.showToast({ title: '已清空 ' + result.removedCount + ' 笔', icon: 'none' });
        } catch (err) {
          console.error(err);
          wx.showToast({ title: '清空失败，请再试一次', icon: 'none' });
        }
      }
    });
  },

  goExport() {
    wx.navigateTo({ url: '/pages/export/export' });
  }
});

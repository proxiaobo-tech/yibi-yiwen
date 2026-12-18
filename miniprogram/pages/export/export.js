const store = require('../../utils/store.js');
const fmt = require('../../utils/format.js');
const xlsx = require('../../utils/xlsx.js');

Page({
  data: {
    ready: false,
    hasCategory: false,
    hasData: false,
    missing: false,
    category: null,
    categoryId: '',
    count: 0,
    expenseText: '¥0.00',
    incomeText: '¥0.00',
    fileName: '',
    canExport: false,
    exporting: false,
    canShare: false
  },

  onLoad(options) {
    this._exporting = false;
    const raw = (options && options.categoryId) || '';
    try {
      this._categoryId = decodeURIComponent(raw);
    } catch (err) {
      this._categoryId = raw;
    }
    this.setData({ canShare: typeof wx.shareFileMessage === 'function' });
  },

  onShow() {
    this.load();
  },

  load() {
    this.setData({ canShare: typeof wx.shareFileMessage === 'function' });
    try {
      const category = store.categoryById(this._categoryId);
      if (!category) {
        this._list = [];
        this._category = null;
        this.setData({
          ready: true,
          hasCategory: false,
          hasData: false,
          missing: true,
          category: null,
          categoryId: '',
          count: 0,
          fileName: '',
          canExport: false
        });
        return;
      }
      const days = store.getDays();
      const list = [];
      let expenseCents = 0;
      let incomeCents = 0;
      days.forEach((day) => {
        store.getDay(day.date).forEach((tx) => {
          if (tx.categoryId !== category.id) return;
          list.push(tx);
          if (tx.direction === 'expense') expenseCents += tx.amountCents;
          else if (tx.direction === 'income') incomeCents += tx.amountCents;
        });
      });
      this._list = list;
      this._category = category;
      const fileName = xlsx.buildCategoryFileName(category.name);
      this.setData({
        ready: true,
        hasCategory: true,
        hasData: list.length > 0,
        missing: false,
        category,
        categoryId: category.id,
        count: list.length,
        expenseText: fmt.formatCurrency(expenseCents),
        incomeText: fmt.formatCurrency(incomeCents),
        fileName,
        canExport: list.length > 0 && !this._exporting
      });
    } catch (err) {
      console.error('导出页读取分类账单失败', err);
      this._list = [];
      this._category = null;
      this.setData({ ready: true, hasCategory: false, hasData: false, missing: true, canExport: false });
      wx.showToast({ title: '本地数据读取失败', icon: 'none' });
    }
  },

  _finishRun() {
    this._exporting = false;
    wx.hideLoading();
    this.setData({
      exporting: false,
      canExport: !!(this._list && this._list.length)
    });
  },

  _runExport() {
    const category = this._category;
    const list = this._list || [];
    if (!category || !list.length) {
      return Promise.reject({ userMessage: '这个分类里还没有账单，先去分好类再导出。' });
    }
    this._exporting = true;
    this.setData({ exporting: true, canExport: false });
    wx.showLoading({ title: '正在生成表格…', mask: true });
    return new Promise((resolve, reject) => {
      let built;
      try {
        built = xlsx.buildClassifiedWorkbook(list, this._categories || store.getCategories(), {
          generatedAt: Date.now(),
          scopeLabel: '「' + category.name + '」分类',
          fileName: this.data.fileName
        });
      } catch (err) {
        reject(err);
        return;
      }
      try {
        const bytes = built.bytes;
        const data = bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength);
        const base = wx.env && wx.env.USER_DATA_PATH ? wx.env.USER_DATA_PATH : '';
        const filePath = base + '/' + built.fileName;
        wx.getFileSystemManager().writeFile({
          filePath,
          data,
          success: () => resolve({ filePath, out: built }),
          fail: (err) => {
            console.error('写入导出文件失败', err);
            reject({ userMessage: '没有把文件写到本机，可能是本机存储空间不足。请清理一些小程序缓存后再试。' });
          }
        });
      } catch (err) {
        reject(err);
      }
    }).then((result) => {
      this._finishRun();
      return result;
    }, (err) => {
      this._finishRun();
      throw err;
    });
  },

  _failMessage(err) {
    if (err && err.userMessage) return err.userMessage;
    return '生成或保存表格时遇到了问题，请稍后再试。';
  },

  _showExportError(err) {
    console.error('导出分类账单失败', err);
    wx.showModal({
      title: '没有导出成功',
      content: this._failMessage(err),
      showCancel: false,
      confirmText: '知道了'
    });
  },

  _showOpenError() {
    wx.showModal({
      title: '文件已生成，但没能打开预览',
      content: this.data.canShare
        ? '表格已经保存在本机。请关闭这个提示后，点“直接发送到微信聊天”，发给自己再用电脑 Excel 或手机 WPS 打开。'
        : '表格已经保存到本机文件里，但当前微信版本没能打开预览。请更新微信后再试。',
      showCancel: false,
      confirmText: '知道了'
    });
  },

  exportAndOpen() {
    if (this._exporting || !this.data.canExport) return;
    this._runExport().then((result) => {
      if (typeof wx.openDocument !== 'function') {
        this._showOpenError();
        return;
      }
      wx.openDocument({
        filePath: result.filePath,
        fileType: 'xlsx',
        showMenu: true,
        fail: (err) => {
          console.error('打开导出文件失败', err);
          this._showOpenError();
        }
      });
    }).catch((err) => this._showExportError(err));
  },

  shareToChat() {
    if (this._exporting || !this.data.canExport) return;
    if (typeof wx.shareFileMessage !== 'function') {
      wx.showModal({
        title: '当前微信版本不支持直接转发',
        content: '请点“导出并打开 .xlsx”，打开后点右上角 … 转发到聊天或保存。',
        showCancel: false,
        confirmText: '知道了'
      });
      return;
    }
    this._runExport().then((result) => {
      wx.shareFileMessage({
        filePath: result.filePath,
        fileName: result.out.fileName,
        success: () => {
          wx.showToast({ title: '已打开发送面板', icon: 'none' });
        },
        fail: (err) => {
          if (err && /cancel/i.test(err.errMsg || '')) return;
          console.error('直接转发导出文件失败', err);
          this._showExportError({
            userMessage: '没有打开发送面板，可以改用“导出并打开 .xlsx”，再从右上角 … 转发或保存。'
          });
        }
      });
    }).catch((err) => this._showExportError(err));
  },

  goCategories() {
    wx.switchTab({ url: '/pages/categories/categories' });
  }
});

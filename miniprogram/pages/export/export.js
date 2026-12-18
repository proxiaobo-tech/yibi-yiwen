const store = require('../../utils/store.js');
const xlsx = require('../../utils/xlsx.js');

const SCOPE_TITLES = {
  all: '全部账单',
  classified: '仅已分类',
  pending: '仅待分类'
};

Page({
  data: {
    ready: false,
    hasData: false,
    totalCount: 0,
    classifiedCount: 0,
    pendingCount: 0,
    dayCount: 0,
    scopes: [],
    selectedScope: 'all',
    selectedCount: 0,
    canExport: false,
    exporting: false,
    canShare: false,
    fileName: xlsx.FILE_NAME
  },

  onLoad() {
    this._exporting = false;
    this.setData({
      canShare: typeof wx.shareFileMessage === 'function',
      fileName: xlsx.FILE_NAME
    });
  },

  onShow() {
    this.load();
  },

  load() {
    try {
      const days = store.getDays();
      let all = [];
      days.forEach((day) => { all = all.concat(store.getDay(day.date)); });
      this._all = all;
      this._categories = store.getCategories();
      const classified = all.filter((tx) => tx.categoryId);
      const pending = all.filter((tx) => !tx.categoryId);
      const scopes = [
        {
          id: 'all',
          title: '全部账单',
          desc: '含待分类，一笔都不落',
          count: all.length,
          enabled: all.length > 0
        },
        {
          id: 'classified',
          title: '仅已分类',
          desc: '只要已经选好分类的',
          count: classified.length,
          enabled: classified.length > 0
        },
        {
          id: 'pending',
          title: '仅待分类',
          desc: '把还没分好的单独带走',
          count: pending.length,
          enabled: pending.length > 0
        }
      ];
      let selected = this.data.selectedScope || 'all';
      const chosen = scopes.filter((item) => item.id === selected)[0];
      if (!chosen || !chosen.enabled) selected = 'all';
      const chosenNow = scopes.filter((item) => item.id === selected)[0];
      this.setData({
        ready: true,
        hasData: all.length > 0,
        totalCount: all.length,
        classifiedCount: classified.length,
        pendingCount: pending.length,
        dayCount: days.length,
        scopes,
        selectedScope: selected,
        selectedCount: chosenNow ? chosenNow.count : 0,
        canExport: !!chosenNow && chosenNow.count > 0 && !this._exporting
      });
    } catch (err) {
      console.error('导出页读取本地数据失败', err);
      this.setData({ ready: true, hasData: false });
      wx.showToast({ title: '本地数据读取失败', icon: 'none' });
    }
  },

  onSelectScope(e) {
    if (this._exporting) return;
    const id = e.currentTarget.dataset.id;
    const scope = this.data.scopes.filter((item) => item.id === id)[0];
    if (!scope) return;
    if (!scope.enabled) {
      wx.showToast({ title: '这个范围里还没有账单', icon: 'none' });
      return;
    }
    this.setData({
      selectedScope: id,
      selectedCount: scope.count,
      canExport: scope.count > 0
    });
  },

  _listForScope(scope) {
    const all = this._all || [];
    if (scope === 'classified') return all.filter((tx) => tx.categoryId);
    if (scope === 'pending') return all.filter((tx) => !tx.categoryId);
    return all.slice();
  },

  _scopeLabel(scope) {
    return SCOPE_TITLES[scope] || '全部账单';
  },

  _finishRun() {
    this._exporting = false;
    wx.hideLoading();
    this.setData({
      exporting: false,
      canExport: this.data.selectedCount > 0
    });
  },

  _runExport() {
    const scope = this.data.selectedScope;
    const list = this._listForScope(scope);
    if (!list.length) {
      return Promise.reject({ userMessage: '请选择一个有账单的导出范围。' });
    }
    this._exporting = true;
    this.setData({ exporting: true, canExport: false });
    wx.showLoading({ title: '正在生成表格…', mask: true });
    return new Promise((resolve, reject) => {
      let built;
      try {
        built = xlsx.buildClassifiedWorkbook(list, this._categories || [], {
          generatedAt: Date.now(),
          scopeLabel: this._scopeLabel(scope)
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

  goImport() {
    wx.switchTab({ url: '/pages/import/import' });
  }
});

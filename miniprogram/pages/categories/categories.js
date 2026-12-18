const store = require('../../utils/store.js');
const present = require('../../utils/present.js');
const { PALETTE, CATEGORY_ICONS } = require('../../utils/constants.js');

Page({
  data: {
    ready: false,
    categories: [],
    usedCount: 0,
    palette: PALETTE,
    icons: CATEGORY_ICONS,
    sheetOpen: false,
    editing: false,
    sheetTitle: '新建分类',
    saving: false,
    error: '',
    exportUsage: 0,
    form: { id: '', name: '', icon: '🍜', color: 'coral' }
  },

  onShow() {
    this.load();
  },

  load() {
    const categories = store.getCategories();
    const usage = store.getCategoryUsage();
    let usedCount = 0;
    Object.keys(usage).forEach((key) => { usedCount += usage[key]; });
    const decorated = present.decorateCategories(categories, usage).map((cat, index) => Object.assign({}, cat, {
      _canUp: index > 0,
      _canDown: index < categories.length - 1
    }));
    const next = { ready: true, categories: decorated, usedCount };
    if (this.data.sheetOpen && this.data.editing) {
      next.exportUsage = usage[this.data.form.id] || 0;
    }
    this.setData(next);
  },

  openNew() {
    this._saving = false;
    this.setData({
      sheetOpen: true,
      editing: false,
      sheetTitle: '新建分类',
      saving: false,
      error: '',
      exportUsage: 0,
      form: { id: '', name: '', icon: '🍜', color: 'coral' }
    });
  },

  openEdit(e) {
    const id = e.currentTarget.dataset.id;
    const cat = store.getCategories().filter((item) => item.id === id)[0];
    if (!cat) return;
    const usage = store.getCategoryUsage();
    this._saving = false;
    this.setData({
      sheetOpen: true,
      editing: true,
      sheetTitle: '编辑分类',
      saving: false,
      error: '',
      exportUsage: usage[cat.id] || 0,
      form: { id: cat.id, name: cat.name, icon: cat.icon, color: cat.color }
    });
  },

  closeSheet() {
    if (this._saving) return;
    this.setData({ sheetOpen: false, error: '' });
  },

  noop() {},

  exportCategory() {
    if (!this.data.editing || this._saving) return;
    if (!this.data.exportUsage) {
      wx.showToast({ title: '这个分类里还没有账单', icon: 'none' });
      return;
    }
    wx.navigateTo({
      url: '/pages/export/export?categoryId=' + encodeURIComponent(this.data.form.id)
    });
  },

  onNameInput(e) {
    this.setData({ 'form.name': e.detail.value, error: '' });
  },

  onPickIcon(e) {
    this.setData({ 'form.icon': e.currentTarget.dataset.icon });
  },

  onPickColor(e) {
    this.setData({ 'form.color': e.currentTarget.dataset.color });
  },

  onSave() {
    if (this._saving) return;
    const form = this.data.form;
    const editing = this.data.editing;
    this._saving = true;
    this.setData({ saving: true, error: '' });
    try {
      if (editing) {
        store.updateCategory(form.id, { name: form.name, icon: form.icon, color: form.color });
      } else {
        store.addCategory({ name: form.name, icon: form.icon, color: form.color });
      }
      this._saving = false;
      this.setData({ saving: false, sheetOpen: false });
      this.load();
      wx.showToast({ title: editing ? '修改已保存' : '新分类已创建', icon: 'success' });
    } catch (err) {
      this._saving = false;
      this.setData({ saving: false, error: (err && err.userMessage) || '保存失败，请再试一次' });
    }
  },

  onDelete() {
    if (!this.data.editing || this._saving) return;
    const form = this.data.form;
    const current = this.data.categories.filter((item) => item.id === form.id)[0];
    const used = current ? current._usage : 0;
    const content = used > 0
      ? '已有 ' + used + ' 笔账单归在「' + form.name + '」。删除后它们会回到“待分类”，需要重新归类。'
      : '删除后无法恢复。其他分类和账单不受影响。';
    wx.showModal({
      title: '删除「' + form.name + '」？',
      content,
      confirmText: '删除',
      confirmColor: '#B55237',
      cancelText: '再想想',
      success: (res) => {
        if (!res.confirm) return;
        try {
          const result = store.deleteCategory(form.id);
          this._saving = false;
          this.setData({ saving: false, sheetOpen: false });
          this.load();
          wx.showToast({
            title: result.resetCount ? result.resetCount + ' 笔回到待分类' : '分类已删除',
            icon: 'none'
          });
        } catch (err) {
          this.setData({ error: (err && err.userMessage) || '删除失败，请再试一次' });
        }
      }
    });
  },

  move(e) {
    const id = e.currentTarget.dataset.id;
    const offset = Number(e.currentTarget.dataset.dir);
    if (!id || !offset) return;
    if (store.moveCategory(id, offset)) this.load();
  }
});

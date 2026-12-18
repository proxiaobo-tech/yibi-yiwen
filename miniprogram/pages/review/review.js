const store = require('../../utils/store.js');
const fmt = require('../../utils/format.js');
const present = require('../../utils/present.js');

Page({
  data: {
    ready: false,
    completed: false,
    isEdit: false,
    categories: [],
    current: null,
    index: 0,
    total: 0,
    progressPercent: 0,
    pickedId: '',
    busy: false,
    scopeLabel: '',
    remaining: 0,
    changedCount: 0,
    completionEyebrow: '',
    completionTitle: '',
    completionCopy: '',
    primaryLabel: ''
  },

  onLoad(options) {
    const opts = options || {};
    this._edit = opts.mode === 'edit';
    this._fromDay = opts.from === 'day';
    this._date = opts.date ? decodeURIComponent(opts.date) : '';
    const startId = opts.id ? decodeURIComponent(opts.id) : '';
    this._timer = null;
    this._busy = false;
    this._touched = {};
    this._touchedCount = 0;
    this._categories = store.getCategories();
    wx.setNavigationBarTitle({ title: this._edit ? '修改分类' : '逐笔分类' });

    let queue;
    if (this._edit) queue = this._date ? store.getDay(this._date).slice() : [];
    else if (this._date) queue = store.getPending(this._date);
    else queue = store.getPending();
    this._queue = queue;
    this._index = 0;
    if (startId) {
      const found = queue.findIndex((tx) => tx.id === startId);
      if (found >= 0) this._index = found;
    }

    const today = fmt.chinaTodayString();
    let scopeLabel = '全部待分类';
    if (this._edit) scopeLabel = '修改分类';
    else if (this._date) scopeLabel = fmt.dateTitle(this._date, today) + '的待分类';
    this.setData({
      categories: this._categories,
      isEdit: this._edit,
      scopeLabel
    });
    if (!queue.length) {
      this._finish();
    } else {
      this._renderCurrent();
    }
  },

  onUnload() {
    if (this._timer) clearTimeout(this._timer);
    this._timer = null;
  },

  _scrollTop() {
    wx.pageScrollTo({ scrollTop: 0, duration: 0, fail() {} });
  },

  _renderCurrent() {
    this._busy = false;
    const raw = this._queue[this._index];
    const current = present.decorateTransaction(raw, this._categories, fmt.chinaTodayString());
    this.setData({
      ready: true,
      completed: false,
      current,
      index: this._index + 1,
      total: this._queue.length,
      progressPercent: Math.round(((this._index + 1) / this._queue.length) * 100),
      pickedId: '',
      busy: false
    });
    this._scrollTop();
  },

  onChooseCategory(e) {
    if (this._busy || this.data.completed) return;
    const categoryId = e.currentTarget.dataset.id;
    const category = this._categories.filter((item) => item.id === categoryId)[0];
    const raw = this._queue[this._index];
    if (!category || !raw) return;
    this._busy = true;
    let saved;
    try {
      saved = store.classifyTransaction(raw.tradeDate, raw.id, categoryId);
    } catch (err) {
      this._busy = false;
      wx.showToast({ title: (err && err.userMessage) || '保存失败，请再试一次', icon: 'none' });
      return;
    }
    Object.assign(raw, saved);
    if (!this._touched[raw.id]) {
      this._touched[raw.id] = true;
      this._touchedCount++;
    }
    // 先让被选中的分类亮一下，再自动翻到下一笔；这个短暂停顿也避免连点误触下一笔。
    this.setData({
      busy: true,
      pickedId: categoryId,
      current: present.decorateTransaction(raw, this._categories, fmt.chinaTodayString())
    });
    this._timer = setTimeout(() => {
      this._timer = null;
      if (this._index + 1 < this._queue.length) {
        this._index++;
        this._renderCurrent();
      } else {
        this._finish();
      }
    }, 230);
  },

  onSkip() {
    if (this._busy || this.data.completed) return;
    if (this._index + 1 < this._queue.length) {
      this._index++;
      this._renderCurrent();
    } else {
      this._finish();
    }
  },

  onPrev() {
    if (this._busy || this.data.completed || this._index <= 0) return;
    this._index--;
    this._renderCurrent();
  },

  _finish() {
    if (this._timer) clearTimeout(this._timer);
    this._timer = null;
    this._busy = false;
    const isEdit = this._edit;
    const remaining = isEdit ? 0 : (this._date ? store.getPending(this._date).length : store.getPending().length);
    const touched = this._touchedCount;
    let eyebrow = 'ALL CLEAR';
    let title = '';
    let copy = '';
    let primaryLabel = '';
    if (isEdit) {
      if (!this._queue.length) {
        eyebrow = 'OOPS';
        title = '没有找到这笔账单。';
        copy = '它可能已经被清空了，返回明细看看吧。';
      } else if (touched > 0) {
        eyebrow = 'UPDATED';
        title = '改好了。';
        copy = '新的分类已经保存在本机。';
      } else {
        eyebrow = 'ALL SET';
        title = '没有改动。';
        copy = '每一笔都保持原来的分类。';
      }
      primaryLabel = '返回明细';
    } else if (remaining === 0) {
      eyebrow = 'ALL CLEAR';
      if (this._queue.length === 0) {
        title = '没有待分类的账单。';
        copy = '今天的、以前的，每一笔都已经有了去处。';
      } else {
        title = this._date ? '这一天的账，理清了。' : '每一笔，都有了去处。';
        copy = '你为 ' + touched + ' 笔账单选了分类。';
      }
      primaryLabel = this._fromDay ? '返回明细' : '回到今日';
    } else {
      eyebrow = 'TAKE A BREATH';
      title = '这一轮，先到这儿。';
      copy = '已确认 ' + touched + ' 笔，还有 ' + remaining + ' 笔等你回来。';
      primaryLabel = this._fromDay ? '返回明细' : '先回今日';
    }
    this.setData({
      ready: true,
      completed: true,
      current: null,
      busy: false,
      pickedId: '',
      remaining,
      changedCount: touched,
      completionEyebrow: eyebrow,
      completionTitle: title,
      completionCopy: copy,
      primaryLabel
    });
    this._scrollTop();
  },

  continueRemaining() {
    if (this._busy) return;
    this._queue = this._date ? store.getPending(this._date) : store.getPending();
    this._index = 0;
    this._touched = {};
    this._touchedCount = 0;
    if (!this._queue.length) {
      this._finish();
      return;
    }
    this._renderCurrent();
  },

  onLater() {
    if (this._busy) return;
    this._leave();
  },

  goBack() {
    if (this._busy) return;
    this._leave();
  },

  _leave() {
    if (this._fromDay || this._edit) {
      const pages = getCurrentPages();
      if (pages.length > 1) {
        wx.navigateBack({ delta: 1 });
        return;
      }
    }
    wx.switchTab({ url: '/pages/home/home' });
  }
});

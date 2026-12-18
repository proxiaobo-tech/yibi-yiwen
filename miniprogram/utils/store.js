const { STORAGE_KEYS, DEFAULT_CATEGORIES, DEFAULT_SETTINGS, PALETTE } = require('./constants.js');
const { parseDateOnly } = require('./format.js');

function storage() {
  if (typeof wx === 'undefined' || !wx.getStorageSync) {
    throw new Error('当前环境无法访问微信本地存储');
  }
  return wx;
}

function readRaw(key, fallback) {
  try {
    const value = storage().getStorageSync(key);
    if (value === '' || value === undefined || value === null) return fallback;
    return value;
  } catch (err) {
    return fallback;
  }
}

function writeRaw(key, value) {
  storage().setStorageSync(key, value);
}

function removeRaw(key) {
  const api = storage();
  if (typeof api.removeStorageSync === 'function') api.removeStorageSync(key);
  else api.setStorageSync(key, '');
}

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

function nowIso() {
  return new Date().toISOString();
}

function makeId(prefix) {
  return prefix + '_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 7);
}

function defaultMeta() {
  return {
    version: 1,
    createdAt: nowIso(),
    updatedAt: nowIso(),
    categories: clone(DEFAULT_CATEGORIES),
    settings: clone(DEFAULT_SETTINGS)
  };
}

function normalizeMeta(meta) {
  let changed = false;
  if (!meta || meta.version !== 1 || !Array.isArray(meta.categories)) {
    return { meta: defaultMeta(), changed: true };
  }
  if (!meta.settings || typeof meta.settings !== 'object') {
    meta.settings = {};
    changed = true;
  }
  Object.keys(DEFAULT_SETTINGS).forEach((key) => {
    if (meta.settings[key] === undefined) {
      meta.settings[key] = DEFAULT_SETTINGS[key];
      changed = true;
    }
  });
  const paletteKeys = PALETTE.map((c) => c.id);
  meta.categories = meta.categories.map((cat) => {
    const next = Object.assign({}, cat);
    if (!next.icon) next.icon = '🏷️';
    if (paletteKeys.indexOf(next.color) === -1) next.color = 'slate';
    return next;
  });
  if (!meta.categories.length) {
    meta.categories = clone(DEFAULT_CATEGORIES);
    changed = true;
  }
  return { meta, changed };
}

function ensureMeta() {
  const raw = readRaw(STORAGE_KEYS.meta, null);
  const normalized = normalizeMeta(raw);
  if (normalized.changed) writeRaw(STORAGE_KEYS.meta, normalized.meta);
  return normalized.meta;
}

function saveMeta(meta) {
  meta.updatedAt = nowIso();
  writeRaw(STORAGE_KEYS.meta, meta);
  return meta;
}

function getMeta() {
  return ensureMeta();
}

function getCategories() {
  return ensureMeta().categories.slice();
}

function categoryById(id, categories) {
  const list = categories || getCategories();
  for (let i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
  return null;
}

function getSetting(key) {
  const meta = ensureMeta();
  return meta.settings[key];
}

function setSetting(key, value) {
  const meta = ensureMeta();
  meta.settings[key] = value;
  saveMeta(meta);
  return value;
}

function validateCategoryName(name, categories, exceptId) {
  const clean = String(name === null || name === undefined ? '' : name).trim();
  if (!clean) return { ok: false, message: '给分类起个名字吧' };
  if (Array.from(clean).length > 12) return { ok: false, message: '分类名称最多 12 个字' };
  if (/[\r\n\t]/.test(clean)) return { ok: false, message: '分类名称不能包含换行' };
  const duplicate = categories.some((c) => c.id !== exceptId && c.name === clean);
  if (duplicate) return { ok: false, message: '已经有同名分类了' };
  return { ok: true, name: clean };
}

function addCategory(patch) {
  const meta = ensureMeta();
  const checked = validateCategoryName(patch && patch.name, meta.categories, null);
  if (!checked.ok) {
    const err = new Error(checked.message);
    err.userMessage = checked.message;
    throw err;
  }
  const paletteKeys = PALETTE.map((c) => c.id);
  const category = {
    id: makeId('cat'),
    name: checked.name,
    icon: String((patch && patch.icon) || '🏷️').slice(0, 8),
    color: paletteKeys.indexOf(patch && patch.color) !== -1 ? patch.color : 'slate'
  };
  meta.categories.push(category);
  saveMeta(meta);
  return category;
}

function updateCategory(id, patch) {
  const meta = ensureMeta();
  const current = meta.categories.filter((c) => c.id === id)[0];
  if (!current) {
    const err = new Error('分类不存在，可能已经被删除');
    err.userMessage = err.message;
    throw err;
  }
  const next = Object.assign({}, current, patch || {});
  const checked = validateCategoryName(next.name, meta.categories, id);
  if (!checked.ok) {
    const err = new Error(checked.message);
    err.userMessage = checked.message;
    throw err;
  }
  const paletteKeys = PALETTE.map((c) => c.id);
  current.name = checked.name;
  if (patch && patch.icon) current.icon = String(patch.icon).slice(0, 8);
  if (patch && paletteKeys.indexOf(patch.color) !== -1) current.color = patch.color;
  saveMeta(meta);
  return current;
}

function moveCategory(id, offset) {
  const meta = ensureMeta();
  const index = meta.categories.findIndex((c) => c.id === id);
  if (index === -1) return false;
  const target = index + offset;
  if (target < 0 || target >= meta.categories.length) return false;
  const tmp = meta.categories[index];
  meta.categories[index] = meta.categories[target];
  meta.categories[target] = tmp;
  saveMeta(meta);
  return true;
}

function dayKey(date) {
  return STORAGE_KEYS.dayPrefix + date;
}

function safeDate(date) {
  return /^\d{4}-\d{2}-\d{2}$/.test(String(date || '')) && parseDateOnly(date) !== null;
}

function readIndex() {
  const index = readRaw(STORAGE_KEYS.index, {});
  return index && typeof index === 'object' && !Array.isArray(index) ? index : {};
}

function writeIndex(index) {
  writeRaw(STORAGE_KEYS.index, index);
}

function getDay(date) {
  if (!safeDate(date)) return [];
  const list = readRaw(dayKey(date), []);
  return Array.isArray(list) ? list : [];
}

function sortDay(list) {
  return list.sort((a, b) => {
    if (a.tradeTime !== b.tradeTime) return a.tradeTime < b.tradeTime ? -1 : 1;
    return a.id < b.id ? -1 : a.id > b.id ? 1 : 0;
  });
}

function summarize(date, list) {
  let expenseCents = 0;
  let incomeCents = 0;
  let neutralCents = 0;
  let pendingCount = 0;
  let pendingCents = 0;
  for (let i = 0; i < list.length; i++) {
    const tx = list[i];
    if (tx.direction === 'expense') expenseCents += tx.amountCents;
    else if (tx.direction === 'income') incomeCents += tx.amountCents;
    else neutralCents += tx.amountCents;
    if (!tx.categoryId) {
      pendingCount++;
      pendingCents += tx.amountCents;
    }
  }
  return {
    date,
    count: list.length,
    expenseCents,
    incomeCents,
    neutralCents,
    pendingCount,
    pendingCents,
    updatedAt: nowIso()
  };
}

function writeDay(date, list) {
  const index = readIndex();
  const sorted = sortDay(list.slice());
  writeRaw(dayKey(date), sorted);
  index[date] = summarize(date, sorted);
  writeIndex(index);
  return index[date];
}

function getDays() {
  const index = readIndex();
  return Object.keys(index)
    .map((date) => index[date])
    .filter((s) => s && s.count > 0)
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
}

function getSummary(date) {
  if (!safeDate(date)) return null;
  const index = readIndex();
  if (index[date]) return index[date];
  const list = getDay(date);
  return list.length ? summarize(date, list) : null;
}

function totalPending() {
  const days = getDays();
  let count = 0;
  let cents = 0;
  for (let i = 0; i < days.length; i++) {
    count += days[i].pendingCount || 0;
    cents += days[i].pendingCents || 0;
  }
  return { count, cents };
}

function getPending(date) {
  if (date) return getDay(date).filter((tx) => !tx.categoryId);
  const days = getDays();
  const queue = [];
  for (let i = 0; i < days.length; i++) {
    if (!days[i].pendingCount) continue;
    const list = getDay(days[i].date);
    for (let k = 0; k < list.length; k++) {
      if (!list[k].categoryId) queue.push(list[k]);
    }
  }
  return queue;
}

function findTransaction(id) {
  const days = getDays();
  for (let i = 0; i < days.length; i++) {
    const list = getDay(days[i].date);
    for (let k = 0; k < list.length; k++) {
      if (list[k].id === id) return { tx: list[k], date: days[i].date };
    }
  }
  return null;
}

function classifyTransaction(date, id, categoryId) {
  const list = getDay(date);
  const category = categoryById(categoryId);
  if (!category) {
    const err = new Error('这个分类已经不存在了，请换一个分类');
    err.userMessage = err.message;
    throw err;
  }
  let target = null;
  for (let i = 0; i < list.length; i++) {
    if (list[i].id === id) {
      target = list[i];
      break;
    }
  }
  if (!target) {
    const err = new Error('没有找到这笔账单，可能已经被清空');
    err.userMessage = err.message;
    throw err;
  }
  target.categoryId = category.id;
  target.classifiedAt = nowIso();
  target.classifiedBy = 'manual';
  writeDay(date, list);
  return target;
}

function getCategoryUsage() {
  const usage = {};
  const days = getDays();
  for (let i = 0; i < days.length; i++) {
    const list = getDay(days[i].date);
    for (let k = 0; k < list.length; k++) {
      const id = list[k].categoryId;
      if (id) usage[id] = (usage[id] || 0) + 1;
    }
  }
  return usage;
}

function deleteCategory(id) {
  const meta = ensureMeta();
  const exists = meta.categories.some((c) => c.id === id);
  if (!exists) return { removed: false, resetCount: 0 };
  if (meta.categories.length <= 1) {
    const err = new Error('至少保留一个分类，才能继续逐笔归类');
    err.userMessage = err.message;
    throw err;
  }
  let resetCount = 0;
  const days = getDays();
  for (let i = 0; i < days.length; i++) {
    const list = getDay(days[i].date);
    let changed = false;
    for (let k = 0; k < list.length; k++) {
      if (list[k].categoryId === id) {
        list[k].categoryId = null;
        list[k].classifiedAt = null;
        list[k].classifiedBy = null;
        changed = true;
        resetCount++;
      }
    }
    if (changed) writeDay(days[i].date, list);
  }
  meta.categories = meta.categories.filter((c) => c.id !== id);
  saveMeta(meta);
  return { removed: true, resetCount };
}

function normalizeFileName(name) {
  const parts = String(name || '微信支付账单').split(/[\\/]/);
  return parts[parts.length - 1].slice(0, 120) || '微信支付账单';
}

function getImportHistory() {
  const list = readRaw(STORAGE_KEYS.imports, []);
  return Array.isArray(list) ? list : [];
}

function importParsed(parsed, fileInfo) {
  const transactions = parsed && Array.isArray(parsed.transactions) ? parsed.transactions : [];
  if (!transactions.length) {
    const err = new Error('没有可导入的交易记录');
    err.userMessage = err.message;
    throw err;
  }
  const importedAt = nowIso();
  const batchId = makeId('imp');
  const byDate = {};
  for (let i = 0; i < transactions.length; i++) {
    const tx = transactions[i];
    if (!safeDate(tx.tradeDate)) continue;
    if (!byDate[tx.tradeDate]) byDate[tx.tradeDate] = [];
    byDate[tx.tradeDate].push(tx);
  }
  const index = readIndex();
  const dates = Object.keys(byDate).sort();
  let addedCount = 0;
  let existingCount = 0;
  let addedPendingCount = 0;
  const addedDates = [];
  for (let i = 0; i < dates.length; i++) {
    const date = dates[i];
    const oldList = getDay(date);
    const positions = {};
    for (let k = 0; k < oldList.length; k++) positions[oldList[k].id] = k;
    let addedForDay = 0;
    const incoming = byDate[date];
    for (let k = 0; k < incoming.length; k++) {
      const incomingTx = incoming[k];
      if (positions[incomingTx.id] !== undefined) {
        const pos = positions[incomingTx.id];
        const old = oldList[pos];
        const merged = Object.assign({}, old, incomingTx);
        // 重新导入只会刷新账单原文，不会改动用户此前分好的类。
        merged.categoryId = old.categoryId || null;
        merged.classifiedAt = old.classifiedAt || null;
        merged.classifiedBy = old.classifiedBy || null;
        merged.firstImportedAt = old.firstImportedAt || importedAt;
        merged.importBatchId = old.importBatchId || batchId;
        merged.lastImportedAt = importedAt;
        oldList[pos] = merged;
        existingCount++;
      } else {
        oldList.push(Object.assign({}, incomingTx, {
          categoryId: null,
          classifiedAt: null,
          classifiedBy: null,
          firstImportedAt: importedAt,
          lastImportedAt: importedAt,
          importBatchId: batchId
        }));
        addedCount++;
        addedForDay++;
        addedPendingCount++;
      }
    }
    const sorted = sortDay(oldList);
    writeRaw(dayKey(date), sorted);
    index[date] = summarize(date, sorted);
    if (addedForDay > 0) addedDates.push(date);
  }
  writeIndex(index);
  const incomingDates = Object.keys(byDate).sort();
  const report = {
    id: batchId,
    fileName: normalizeFileName(fileInfo && fileInfo.name),
    fileSize: Number(fileInfo && fileInfo.size) || 0,
    fileType: parsed.fileType || '',
    importedAt,
    transactionCount: transactions.length,
    addedCount,
    existingCount,
    addedPendingCount,
    addedDates,
    invalidCount: (parsed.warnings || []).length,
    warningSamples: (parsed.warnings || []).slice(0, 5),
    fromDate: incomingDates[0] || (parsed.range && parsed.range.fromDate) || '',
    toDate: incomingDates[incomingDates.length - 1] || (parsed.range && parsed.range.toDate) || ''
  };
  const history = getImportHistory();
  history.unshift({
    id: report.id,
    fileName: report.fileName,
    importedAt: report.importedAt,
    transactionCount: report.transactionCount,
    addedCount: report.addedCount,
    existingCount: report.existingCount,
    invalidCount: report.invalidCount,
    fromDate: report.fromDate,
    toDate: report.toDate
  });
  writeRaw(STORAGE_KEYS.imports, history.slice(0, 12));
  report.pendingTotalAfter = totalPending().count;
  return report;
}

function clearTransactions() {
  const index = readIndex();
  const dates = Object.keys(index);
  let removedCount = 0;
  for (let i = 0; i < dates.length; i++) {
    removedCount += (index[dates[i]] && index[dates[i]].count) || 0;
    removeRaw(dayKey(dates[i]));
  }
  // 若存在索引之外的残留日期数据，一并按 key 前缀清理。
  const api = storage();
  if (typeof api.getStorageInfoSync === 'function') {
    try {
      const info = api.getStorageInfoSync();
      const keys = (info && info.keys) || [];
      for (let i = 0; i < keys.length; i++) {
        if (keys[i].indexOf(STORAGE_KEYS.dayPrefix) === 0) removeRaw(keys[i]);
      }
    } catch (err) {
      // 索引中的日期已经清理，这里失败不影响主要数据。
    }
  }
  writeIndex({});
  writeRaw(STORAGE_KEYS.imports, []);
  return { removedDays: dates.length, removedCount };
}

module.exports = {
  ensureMeta,
  getMeta,
  getCategories,
  categoryById,
  getSetting,
  setSetting,
  validateCategoryName,
  addCategory,
  updateCategory,
  moveCategory,
  deleteCategory,
  getCategoryUsage,
  getDay,
  getDays,
  getSummary,
  totalPending,
  getPending,
  findTransaction,
  classifyTransaction,
  importParsed,
  getImportHistory,
  clearTransactions
};

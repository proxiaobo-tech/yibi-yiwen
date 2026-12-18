function pad2(n) {
  return n < 10 ? '0' + n : '' + n;
}

function thousands(whole) {
  return String(whole).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

// 金额始终用“分”的整数运算，避免浮点误差。
function yuanNumber(cents) {
  const abs = Math.abs(Math.round(Number(cents) || 0));
  return thousands(Math.floor(abs / 100)) + '.' + pad2(abs % 100);
}

function formatCurrency(cents) {
  return '¥' + yuanNumber(cents);
}

function formatSignedCurrency(cents, direction) {
  const sign = direction === 'expense' ? '−' : direction === 'income' ? '+' : '';
  return sign + '¥' + yuanNumber(cents);
}

// 解析账单中的金额文本，如 “¥1,234.50”“￥23.5”“23.50”。
// 返回整数分；无法解析时返回 null。
function parseYuanToCents(input) {
  let s = input === null || input === undefined ? '' : String(input).trim();
  if (!s) return null;
  s = s.replace(/[¥￥,\s]/g, '').replace(/^\+/, '');
  let negative = false;
  if (s.charAt(0) === '-' || s.charAt(0) === '−') {
    negative = true;
    s = s.slice(1);
  }
  if (!/^\d+(?:\.\d+)?$/.test(s)) return null;
  const parts = s.split('.');
  const whole = parseInt(parts[0], 10);
  let fraction = parts[1] || '';
  fraction = (fraction + '00').slice(0, 2);
  const cents = whole * 100 + parseInt(fraction || '0', 10);
  if (!Number.isFinite(cents)) return null;
  return negative ? -cents : cents;
}

function normalizeDirection(raw) {
  const value = String(raw === null || raw === undefined ? '' : raw).trim();
  if (value === '支出') return 'expense';
  if (value === '收入') return 'income';
  return 'neutral';
}

function directionLabel(direction) {
  if (direction === 'expense') return '支出';
  if (direction === 'income') return '收入';
  return '不计收支';
}

function parseDateOnly(dateStr) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(dateStr || ''));
  if (!match) return null;
  const y = parseInt(match[1], 10);
  const m = parseInt(match[2], 10);
  const d = parseInt(match[3], 10);
  const ts = Date.UTC(y, m - 1, d);
  const dt = new Date(ts);
  if (dt.getUTCFullYear() !== y || dt.getUTCMonth() !== m - 1 || dt.getUTCDate() !== d) return null;
  return { y, m, d, ts };
}

function weekdayOf(dateStr) {
  const p = parseDateOnly(dateStr);
  if (!p) return '';
  return ['周日', '周一', '周二', '周三', '周四', '周五', '周六'][new Date(p.ts).getUTCDay()];
}

// 微信支付个人账单里的交易时间已经是北京时间，按字面日期分组即可。
function chinaTodayString(nowMs) {
  const ms = nowMs === undefined ? Date.now() : nowMs;
  return new Date(ms + 8 * 60 * 60 * 1000).toISOString().slice(0, 10);
}

function chinaHour(nowMs) {
  const ms = nowMs === undefined ? Date.now() : nowMs;
  return parseInt(new Date(ms + 8 * 60 * 60 * 1000).toISOString().slice(11, 13), 10);
}

function greeting(nowMs) {
  const h = chinaHour(nowMs);
  if (h < 6) return '夜深了';
  if (h < 11) return '早上好';
  if (h < 14) return '中午好';
  if (h < 18) return '下午好';
  return '晚上好';
}

function dayDiff(dateStr, baseDateStr) {
  const a = parseDateOnly(dateStr);
  const b = parseDateOnly(baseDateStr);
  if (!a || !b) return null;
  return Math.round((b.ts - a.ts) / 86400000);
}

function dateTitle(dateStr, todayStr) {
  const p = parseDateOnly(dateStr);
  if (!p) return dateStr || '';
  const today = todayStr || chinaTodayString();
  const diff = dayDiff(dateStr, today);
  if (diff === 0) return '今天';
  if (diff === 1) return '昨天';
  if (diff === 2) return '前天';
  const t = parseDateOnly(today);
  const prefix = t && t.y !== p.y ? p.y + '年' : '';
  return prefix + p.m + '月' + p.d + '日';
}

function dateWithWeekday(dateStr, todayStr) {
  const p = parseDateOnly(dateStr);
  if (!p) return dateStr || '';
  return dateTitle(dateStr, todayStr) + ' · ' + weekdayOf(dateStr);
}

function fullDateLabel(dateStr) {
  const p = parseDateOnly(dateStr);
  if (!p) return dateStr || '';
  return p.y + '年' + p.m + '月' + p.d + '日 ' + weekdayOf(dateStr);
}

function monthLabel(monthStr) {
  const m = /^(\d{4})-(\d{2})$/.exec(String(monthStr || ''));
  if (!m) return monthStr || '';
  return m[1] + '年' + parseInt(m[2], 10) + '月';
}

function shortTime(timeStr) {
  const m = /(\d{2}):(\d{2})/.exec(String(timeStr || ''));
  return m ? m[1] + ':' + m[2] : '';
}

// ISO 时间转成北京时间显示（用于“导入于 …”）。
function chinaDateTime(isoString) {
  const ms = Date.parse(isoString);
  if (!Number.isFinite(ms)) return '';
  const d = new Date(ms + 8 * 60 * 60 * 1000);
  return d.getUTCFullYear() + '-' + pad2(d.getUTCMonth() + 1) + '-' + pad2(d.getUTCDate()) +
    ' ' + pad2(d.getUTCHours()) + ':' + pad2(d.getUTCMinutes());
}

function maskNumber(value) {
  const s = String(value || '');
  if (s.length <= 8) return s;
  return s.slice(0, 4) + ' ···· ' + s.slice(-4);
}

function transactionTitle(tx) {
  const clean = (v) => {
    const s = String(v || '').trim();
    return s && s !== '/' && s !== '-' ? s : '';
  };
  return clean(tx && tx.counterparty) || clean(tx && tx.goods) || clean(tx && tx.type) || '未命名交易';
}

function transactionSubtitle(tx) {
  const title = transactionTitle(tx);
  const goods = String(tx.goods || '').trim();
  const type = String(tx.type || '').trim();
  const item = goods && goods !== '/' && goods !== title ? goods : '';
  if (item) return item;
  if (type && type !== title) return type;
  return '微信支付账单';
}

function validNote(note) {
  const s = String(note || '').trim();
  return s && s !== '/' && s !== '-' ? s : '';
}

module.exports = {
  pad2,
  yuanNumber,
  formatCurrency,
  formatSignedCurrency,
  parseYuanToCents,
  normalizeDirection,
  directionLabel,
  parseDateOnly,
  weekdayOf,
  chinaTodayString,
  chinaHour,
  greeting,
  dayDiff,
  dateTitle,
  dateWithWeekday,
  fullDateLabel,
  monthLabel,
  shortTime,
  chinaDateTime,
  maskNumber,
  transactionTitle,
  transactionSubtitle,
  validNote
};

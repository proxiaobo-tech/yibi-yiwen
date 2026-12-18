const fflate = require('../libs/fflate.js');
const { parseYuanToCents, normalizeDirection, pad2 } = require('./format.js');

class BillParseError extends Error {
  constructor(code, message) {
    super(message);
    this.name = 'BillParseError';
    this.code = code;
  }
}

const REQUIRED_HEADERS = ['交易时间', '交易类型', '收/支', '金额'];

function normalizeHeader(value) {
  return String(value === null || value === undefined ? '' : value)
    .replace(/\uFEFF/g, '')
    .replace(/\s+/g, '')
    .replace(/（/g, '(')
    .replace(/）/g, ')')
    .replace(/／/g, '/');
}

function headerToField(header) {
  const h = normalizeHeader(header);
  if (h === '交易时间') return 'tradeTime';
  if (h === '交易类型') return 'type';
  if (h === '交易对方') return 'counterparty';
  if (h === '商品' || h === '商品说明') return 'goods';
  if (h === '收/支' || h === '收支') return 'directionRaw';
  if (h === '金额(元)' || h === '金额' || h === '金额（元）') return 'amountRaw';
  if (h === '支付方式' || h === '收/付款方式') return 'payMethod';
  if (h === '当前状态' || h === '交易状态') return 'status';
  if (h === '交易单号' || h === '交易订单号') return 'transactionNo';
  if (h === '商户单号' || h === '商家订单号') return 'merchantNo';
  if (h === '备注') return 'note';
  return '';
}

function decodeXmlText(s) {
  let value = String(s === null || s === undefined ? '' : s);
  value = value.replace(/&(#x[0-9a-fA-F]+|#\d+|lt|gt|amp|quot|apos);/g, (whole, entity) => {
    if (entity === 'lt') return '<';
    if (entity === 'gt') return '>';
    if (entity === 'amp') return '&';
    if (entity === 'quot') return '"';
    if (entity === 'apos') return "'";
    if (entity.charAt(1) === 'x') {
      const code = parseInt(entity.slice(2), 16);
      return code > 0 ? String.fromCodePoint(code) : '';
    }
    const code = parseInt(entity.slice(1), 10);
    return code > 0 ? String.fromCodePoint(code) : '';
  });
  // Excel 对部分控制字符会用 _x000D_ 这类转义。
  value = value.replace(/_x([0-9A-Fa-f]{4})_/g, (whole, hex) => String.fromCharCode(parseInt(hex, 16)));
  return value;
}

function attrOf(attrText, name) {
  const re = new RegExp('(?:^|\\s)' + name + '="([^"]*)"');
  const m = re.exec(attrText || '');
  return m ? decodeXmlText(m[1]) : '';
}

// 把 <t> 节点中的文字拼起来，兼容 sharedStrings 的富文本分段。
function textRuns(xml) {
  let text = '';
  const re = /<t(?:\s[^>]*)?>([\s\S]*?)<\/t>/g;
  let m;
  while ((m = re.exec(xml))) text += decodeXmlText(m[1]);
  return text;
}

function columnIndex(cellRef) {
  const letters = /^([A-Za-z]+)/.exec(cellRef || '');
  if (!letters) return 0;
  let n = 0;
  for (let i = 0; i < letters[1].length; i++) {
    n = n * 26 + letters[1].toUpperCase().charCodeAt(i) - 64;
  }
  return n - 1;
}

function parseSharedStrings(xml) {
  const out = [];
  if (!xml) return out;
  const re = /<si(?:\s[^>]*)?>([\s\S]*?)<\/si>/g;
  let m;
  while ((m = re.exec(xml))) {
    // rPh 是注音，不属于单元格正文。
    const cleaned = m[1].replace(/<rPh(?:\s[^>]*)?>[\s\S]*?<\/rPh>/g, '');
    out.push(textRuns(cleaned));
  }
  return out;
}

function parseSheet(xml, shared) {
  const rows = [];
  const rowRe = /<row(?:\s[^>]*)?>([\s\S]*?)<\/row>/g;
  let rowMatch;
  while ((rowMatch = rowRe.exec(xml))) {
    const row = [];
    const cellRe = /<c\b([^>]*?)(?:\/>|>([\s\S]*?)<\/c>)/g;
    let cellMatch;
    while ((cellMatch = cellRe.exec(rowMatch[1]))) {
      const attrs = cellMatch[1] || '';
      const inner = cellMatch[2] || '';
      const ref = attrOf(attrs, 'r');
      const type = attrOf(attrs, 't');
      let value = '';
      if (type === 'inlineStr') {
        value = textRuns(inner);
      } else {
        const v = /<v(?:\s[^>]*)?>([\s\S]*?)<\/v>/.exec(inner);
        const raw = v ? decodeXmlText(v[1]) : '';
        if (type === 's') {
          const index = parseInt(raw, 10);
          value = Number.isFinite(index) && shared[index] !== undefined ? shared[index] : '';
        } else if (type === 'e') {
          value = '';
        } else {
          value = raw;
        }
      }
      const col = ref ? columnIndex(ref) : row.length;
      if (col < 100) row[col] = value;
    }
    if (row.some((v) => String(v === undefined || v === null ? '' : v).trim() !== '')) rows.push(row);
  }
  return rows;
}

function excelSerialToTime(serial) {
  const ms = Math.round((serial - 25569) * 86400 * 1000);
  // 25569 是 1970-01-01 相对 Excel 1900 日期系统的序列号。
  const d = new Date(ms);
  if (!Number.isFinite(d.getTime())) return null;
  return d.getUTCFullYear() + '-' + pad2(d.getUTCMonth() + 1) + '-' + pad2(d.getUTCDate()) +
    ' ' + pad2(d.getUTCHours()) + ':' + pad2(d.getUTCMinutes()) + ':' + pad2(d.getUTCSeconds());
}

function normalizeTradeTime(value) {
  let s = String(value === null || value === undefined ? '' : value).trim();
  if (!s) return null;
  if (/^\d+(?:\.\d+)?$/.test(s)) {
    const serial = parseFloat(s);
    if (serial > 20000 && serial < 80000) s = excelSerialToTime(serial) || s;
  }
  const m = /^(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})(?:[ T]+(\d{1,2}):(\d{1,2})(?::(\d{1,2}))?)?/.exec(s);
  if (!m) return null;
  const y = parseInt(m[1], 10);
  const mo = parseInt(m[2], 10);
  const d = parseInt(m[3], 10);
  const hh = parseInt(m[4] || '0', 10);
  const mi = parseInt(m[5] || '0', 10);
  const ss = parseInt(m[6] || '0', 10);
  if (mo < 1 || mo > 12 || d < 1 || d > 31 || hh > 23 || mi > 59 || ss > 59) return null;
  const check = new Date(Date.UTC(y, mo - 1, d));
  if (check.getUTCFullYear() !== y || check.getUTCMonth() !== mo - 1 || check.getUTCDate() !== d) return null;
  return y + '-' + pad2(mo) + '-' + pad2(d) + ' ' + pad2(hh) + ':' + pad2(mi) + ':' + pad2(ss);
}

// 稳定的小哈希（非加密用途），用于给每行生成去重 id。
function hashString(str) {
  let h1 = 0xdeadbeef ^ str.length;
  let h2 = 0x41c6ce57 ^ str.length;
  for (let i = 0; i < str.length; i++) {
    const ch = str.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return (h2 >>> 0).toString(36) + (h1 >>> 0).toString(36);
}

function rowId(tx) {
  const txnNo = String(tx.transactionNo || '').trim();
  // 当前状态不参与 id：订单从“支付成功”变成“已退款”等状态时，仍应更新同一笔记录。
  // 时间、收支方向、金额、交易类型足以区分同一交易单号下的原支付与退款等不同流水。
  const parts = [tx.tradeTime, tx.directionRaw, tx.amountCents, tx.type].join('|');
  if (txnNo) return 'wx_' + txnNo + '_' + hashString(parts).slice(0, 9);
  return 'wx_h_' + hashString([parts, tx.counterparty, tx.goods, tx.payMethod, tx.note].join('|'));
}

function findHeader(rows) {
  const scanTo = Math.min(rows.length, 80);
  for (let r = 0; r < scanTo; r++) {
    const row = rows[r] || [];
    const map = {};
    let matched = 0;
    for (let c = 0; c < row.length; c++) {
      const field = headerToField(row[c]);
      if (field && map[field] === undefined) {
        map[field] = c;
        matched++;
      }
    }
    const hasAll = REQUIRED_HEADERS.every((name) => {
      if (name === '收/支') return map.directionRaw !== undefined;
      if (name === '金额') return map.amountRaw !== undefined;
      return map[headerToField(name)] !== undefined;
    });
    if (hasAll && matched >= 6) return { rowIndex: r, columns: map };
  }
  return null;
}

function normalizedRows(rows) {
  const found = findHeader(rows);
  if (!found) {
    throw new BillParseError(
      'HEADER_NOT_FOUND',
      '没有在这份文件里找到微信支付个人账单的表头。请确认选择的是“用于个人对账”导出的 .xlsx 或 .csv 文件。'
    );
  }
  const cols = found.columns;
  const warnings = [];
  const transactions = [];
  const seen = {};
  for (let r = found.rowIndex + 1; r < rows.length; r++) {
    const row = rows[r] || [];
    const get = (field) => {
      const c = cols[field];
      if (c === undefined) return '';
      const value = row[c];
      return String(value === null || value === undefined ? '' : value).trim();
    };
    const rawTime = get('tradeTime');
    // 汇总行、页脚和空行：没有合法交易时间就跳过，不当作错误数据。
    if (!rawTime || !/\d{4}/.test(rawTime)) continue;
    const tradeTime = normalizeTradeTime(rawTime);
    if (!tradeTime) {
      warnings.push({ row: r + 1, reason: '交易时间无法识别' });
      continue;
    }
    const cents = parseYuanToCents(get('amountRaw'));
    if (cents === null) {
      warnings.push({ row: r + 1, reason: '金额无法识别' });
      continue;
    }
    const tx = {
      tradeTime,
      tradeDate: tradeTime.slice(0, 10),
      type: get('type'),
      counterparty: get('counterparty'),
      goods: get('goods'),
      directionRaw: get('directionRaw'),
      direction: normalizeDirection(get('directionRaw')),
      amountCents: Math.abs(cents),
      payMethod: get('payMethod'),
      status: get('status'),
      transactionNo: get('transactionNo'),
      merchantNo: get('merchantNo'),
      note: get('note')
    };
    tx.id = rowId(tx);
    if (seen[tx.id]) {
      warnings.push({ row: r + 1, reason: '文件内重复的一笔，已忽略' });
      continue;
    }
    seen[tx.id] = true;
    transactions.push(tx);
  }
  if (!transactions.length) {
    throw new BillParseError(
      'NO_VALID_ROWS',
      '找到了表头，但没有读到有效的交易记录。请确认这份账单包含所选时间段的交易。'
    );
  }
  return {
    transactions,
    warnings,
    range: {
      fromDate: transactions[transactions.length - 1].tradeDate,
      toDate: transactions[0].tradeDate
    }
  };
}

function parseCsvText(text) {
  // 微信 CSV 是 UTF-8；Excel 另存为 CSV 时可能带 BOM。
  let s = String(text === null || text === undefined ? '' : text).replace(/^\uFEFF/, '');
  const rows = [];
  let row = [];
  let field = '';
  let inQuotes = false;
  for (let i = 0; i < s.length; i++) {
    const ch = s.charAt(i);
    if (inQuotes) {
      if (ch === '"') {
        if (s.charAt(i + 1) === '"') {
          field += '"';
          i++;
        } else {
          inQuotes = false;
        }
      } else {
        field += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ',') {
      row.push(field);
      field = '';
    } else if (ch === '\n' || ch === '\r') {
      if (ch === '\r' && s.charAt(i + 1) === '\n') i++;
      row.push(field);
      rows.push(row);
      row = [];
      field = '';
    } else {
      field += ch;
    }
  }
  if (field !== '' || row.length) {
    row.push(field);
    rows.push(row);
  }
  return rows;
}

function parseXlsxBytes(bytes) {
  let files;
  try {
    files = fflate.unzipSync(bytes, {
      filter(file) {
        return /^xl\/(?:workbook\.xml|sharedStrings\.xml|_rels\/workbook\.xml\.rels|worksheets\/sheet\d+\.xml)$/.test(file.name);
      }
    });
  } catch (err) {
    throw new BillParseError(
      'UNREADABLE_XLSX',
      '这个 Excel 文件打不开。请使用微信支付下发的原始 .xlsx 文件；如果是邮箱收到的带密码压缩包，请先在电脑上解压，再把 .xlsx 发给自己后导入。'
    );
  }
  const shared = files['xl/sharedStrings.xml']
    ? parseSharedStrings(fflate.strFromU8(files['xl/sharedStrings.xml']))
    : [];
  const sheetNames = Object.keys(files)
    .filter((name) => /^xl\/worksheets\/sheet\d+\.xml$/.test(name))
    .sort((a, b) => parseInt(a.match(/sheet(\d+)/)[1], 10) - parseInt(b.match(/sheet(\d+)/)[1], 10));
  if (!sheetNames.length) {
    throw new BillParseError('UNREADABLE_XLSX', 'Excel 文件里没有找到工作表，请换一份原始账单文件重试。');
  }
  let lastError = null;
  for (let i = 0; i < sheetNames.length; i++) {
    const rows = parseSheet(fflate.strFromU8(files[sheetNames[i]]), shared);
    if (findHeader(rows)) return rows;
  }
  try {
    return parseSheet(fflate.strFromU8(files[sheetNames[0]]), shared);
  } catch (err) {
    lastError = err;
  }
  throw lastError || new BillParseError('UNREADABLE_XLSX', 'Excel 文件无法解析，请换一份原始账单文件重试。');
}

function toUint8Array(input) {
  if (input instanceof Uint8Array) return input;
  if (input instanceof ArrayBuffer) return new Uint8Array(input);
  if (input && input.buffer instanceof ArrayBuffer) {
    return new Uint8Array(input.buffer, input.byteOffset || 0, input.byteLength);
  }
  throw new BillParseError('BAD_INPUT', '没有收到可读取的账单文件。');
}

/**
 * 读取用户选中的微信支付个人账单文件。
 * @param {{bytes: ArrayBuffer|Uint8Array, fileName: string}} input
 * @returns {{transactions: Array, warnings: Array, range: {fromDate:string,toDate:string}, fileType:string}}
 */
function parseBillFile(input) {
  const bytes = toUint8Array(input.bytes);
  const fileName = String(input.fileName || '');
  const lower = fileName.toLowerCase();
  if (lower.endsWith('.zip')) {
    throw new BillParseError(
      'ZIP_NOT_SUPPORTED',
      '这是压缩包，小程序不读取带密码的压缩包。请先在电脑上解压，把里面的 .xlsx 或 .csv 文件发给自己后再选择。'
    );
  }
  if (lower.endsWith('.xls')) {
    throw new BillParseError(
      'XLS_NOT_SUPPORTED',
      '暂不支持旧版 .xls。请选择微信支付公众号下发的原始 .xlsx 文件，或在电脑 Excel 中另存为 .xlsx 后再导入。'
    );
  }
  const isZipMagic = bytes.length > 3 && bytes[0] === 0x50 && bytes[1] === 0x4b && bytes[2] === 0x03 && bytes[3] === 0x04;
  if (lower.endsWith('.xlsx') || isZipMagic) {
    const rows = parseXlsxBytes(bytes);
    const result = normalizedRows(rows);
    result.fileType = 'xlsx';
    return result;
  }
  if (lower.endsWith('.csv') || lower.endsWith('.txt')) {
    let text;
    try {
      text = fflate.strFromU8(bytes);
    } catch (err) {
      text = '';
    }
    if (!text) {
      throw new BillParseError('UNREADABLE_CSV', 'CSV 文件编码无法识别，请优先使用微信支付公众号下发的原始 Excel 文件。');
    }
    const result = normalizedRows(parseCsvText(text));
    result.fileType = 'csv';
    return result;
  }
  throw new BillParseError(
    'UNSUPPORTED_FILE',
    '只支持微信支付“用于个人对账”的 .xlsx 或 .csv 账单文件。请重新从聊天记录里选择正确的文件。'
  );
}

module.exports = {
  BillParseError,
  parseBillFile,
  parseCsvText,
  parseSheet,
  parseSharedStrings,
  parseXlsxBytes,
  normalizedRows,
  normalizeTradeTime,
  normalizeHeader,
  decodeXmlText,
  hashString,
  rowId,
  excelSerialToTime
};

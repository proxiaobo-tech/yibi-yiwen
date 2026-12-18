const fflate = require('../libs/fflate.js');
const { directionLabel, chinaDateTime, validNote } = require('./format.js');

// 手工生成最小但规范的 OOXML 工作簿；不依赖第三方表格库。
// 字符串全部用 inlineStr 写入（不会被当作公式执行），金额是真正的数值单元格。
const STYLE = {
  default: 0,
  header: 1,
  text: 2,
  money: 3,
  integer: 4,
  totalText: 5,
  totalMoney: 6,
  totalInteger: 7,
  title: 8,
  meta: 9,
  center: 10
};

const DETAIL_HEADERS = [
  '交易日期', '交易时间', '交易类型', '交易对方', '商品', '收支', '金额(元)',
  '支付方式', '当前状态', '分类', '备注', '交易单号', '商户单号'
];

const DETAIL_WIDTHS = [12, 10, 14, 22, 30, 10, 14, 18, 18, 16, 28, 32, 24];
const SUMMARY_HEADERS = ['分类', '笔数', '支出(元)', '收入(元)', '不计收支(元)', '收支净额(元)'];
const SUMMARY_WIDTHS = [22, 10, 16, 16, 16, 16];
const FILE_NAME = '一笔一问_分类账单.xlsx';

// 分类名会进入导出文件名。不同系统的文件名非法字符统一换成下划线，避免生成失败。
function safeFileNamePart(name) {
  let s = String(name === null || name === undefined ? '' : name).trim();
  s = s.replace(/[\\/:*?"<>|\r\n\t]/g, '_').replace(/[. ]+$/g, '').slice(0, 30).trim();
  return s || '分类';
}

function buildCategoryFileName(categoryName) {
  return '一笔一问_' + safeFileNamePart(categoryName) + '_分类账单.xlsx';
}

function cleanField(value) {
  const s = String(value === null || value === undefined ? '' : value).trim();
  if (!s || s === '/' || s === '-') return '';
  return s;
}

function moneyFromCents(cents) {
  return Math.round(Number(cents) || 0) / 100;
}

function sortForExport(list) {
  return list.slice().sort((a, b) => {
    if (a.tradeTime !== b.tradeTime) return a.tradeTime < b.tradeTime ? 1 : -1;
    return a.id < b.id ? -1 : a.id > b.id ? 1 : 0;
  });
}

function getDetailData(transactions, categories) {
  const byId = {};
  (categories || []).forEach((cat) => { byId[cat.id] = cat; });
  const sorted = sortForExport(transactions || []);
  const rows = sorted.map((tx) => {
    const cat = tx.categoryId && byId[tx.categoryId] ? byId[tx.categoryId] : null;
    return [
      tx.tradeTime.slice(0, 10),
      tx.tradeTime.slice(11, 19),
      tx.type || '',
      cleanField(tx.counterparty),
      cleanField(tx.goods),
      directionLabel(tx.direction),
      moneyFromCents(tx.amountCents),
      cleanField(tx.payMethod),
      cleanField(tx.status),
      cat ? cat.name : '待分类',
      validNote(tx.note),
      String(tx.transactionNo || ''),
      cleanField(tx.merchantNo)
    ];
  });
  return { headers: DETAIL_HEADERS.slice(), rows, sorted };
}

function getSummaryData(transactions, categories) {
  const list = transactions || [];
  const byId = {};
  (categories || []).forEach((cat) => { byId[cat.id] = cat; });
  const groups = [];
  const groupIndex = {};
  (categories || []).forEach((cat) => {
    groupIndex[cat.id] = groups.length;
    groups.push({
      name: cat.name,
      count: 0,
      expenseCents: 0,
      incomeCents: 0,
      neutralCents: 0
    });
  });
  let pendingIndex = -1;
  let classifiedCount = 0;
  let pendingCount = 0;
  for (let i = 0; i < list.length; i++) {
    const tx = list[i];
    let index;
    if (tx.categoryId && byId[tx.categoryId] && groupIndex[tx.categoryId] !== undefined) {
      index = groupIndex[tx.categoryId];
      classifiedCount++;
    } else {
      if (pendingIndex === -1) {
        pendingIndex = groups.length;
        groups.push({
          name: '待分类',
          count: 0,
          expenseCents: 0,
          incomeCents: 0,
          neutralCents: 0
        });
      }
      index = pendingIndex;
      pendingCount++;
    }
    const group = groups[index];
    group.count++;
    if (tx.direction === 'expense') group.expenseCents += tx.amountCents;
    else if (tx.direction === 'income') group.incomeCents += tx.amountCents;
    else group.neutralCents += tx.amountCents;
  }
  const rows = groups.filter((g) => g.count > 0);
  const totals = {
    name: '合计',
    count: list.length,
    expenseCents: 0,
    incomeCents: 0,
    neutralCents: 0
  };
  rows.forEach((g) => {
    totals.expenseCents += g.expenseCents;
    totals.incomeCents += g.incomeCents;
    totals.neutralCents += g.neutralCents;
  });
  return {
    headers: SUMMARY_HEADERS.slice(),
    rows,
    totals,
    classifiedCount,
    pendingCount
  };
}

function escapeXml(value) {
  let s = String(value === null || value === undefined ? '' : value);
  // XML 1.0 不接受除 tab/LF/CR 之外的控制字符。
  s = s.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, ' ');
  if (s.length > 32767) s = s.slice(0, 32767);
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&apos;');
}

function textCell(value, style) {
  return { t: 's', v: value === null || value === undefined ? '' : String(value), s: style === undefined ? STYLE.text : style };
}

function numberCell(value, style) {
  return { t: 'n', v: value, s: style === undefined ? STYLE.money : style };
}

function columnLetters(index) {
  let n = index;
  let s = '';
  while (n > 0) {
    const rem = (n - 1) % 26;
    s = String.fromCharCode(65 + rem) + s;
    n = Math.floor((n - 1) / 26);
  }
  return s;
}

function buildSheetXml(sheet) {
  const rows = sheet.rows || [];
  let maxCols = sheet.cols.length;
  rows.forEach((row) => { if (row.cells.length > maxCols) maxCols = row.cells.length; });
  const lastRef = columnLetters(maxCols) + rows.length;
  const cols = sheet.cols.map((width, index) =>
    '<col min="' + (index + 1) + '" max="' + (index + 1) + '" width="' + width + '" customWidth="1"/>'
  ).join('');
  const rowsXml = rows.map((row, r) => {
    const parts = [];
    for (let c = 0; c < row.cells.length; c++) {
      const cell = row.cells[c];
      if (cell === null || cell === undefined) continue;
      const ref = columnLetters(c + 1) + (r + 1);
      if (cell.t === 'n') {
        const raw = (cell.s === STYLE.money || cell.s === STYLE.totalMoney)
          ? Number(cell.v).toFixed(2)
          : String(cell.v);
        parts.push('<c r="' + ref + '" s="' + cell.s + '"><v>' + raw + '</v></c>');
      } else {
        parts.push('<c r="' + ref + '" s="' + cell.s + '" t="inlineStr"><is><t xml:space="preserve">' +
          escapeXml(cell.v) + '</t></is></c>');
      }
    }
    const height = row.height ? ' ht="' + row.height + '" customHeight="1"' : '';
    return '<row r="' + (r + 1) + '"' + height + '>' + parts.join('') + '</row>';
  }).join('');

  let pane = '';
  let selection = '';
  if (sheet.freezeRows > 0) {
    const cell = 'A' + (sheet.freezeRows + 1);
    pane = '<pane ySplit="' + sheet.freezeRows + '" topLeftCell="' + cell + '" activePane="bottomLeft" state="frozen"/>';
    selection = '<selection pane="bottomLeft" activeCell="' + cell + '" sqref="' + cell + '"/>';
  }
  const autoFilter = sheet.autoFilter ? '<autoFilter ref="' + sheet.autoFilter + '"/>' : '';
  let merges = '';
  if (sheet.merges && sheet.merges.length) {
    merges = '<mergeCells count="' + sheet.merges.length + '">' +
      sheet.merges.map((ref) => '<mergeCell ref="' + ref + '"/>').join('') + '</mergeCells>';
  }
  return '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
    '<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">' +
    '<dimension ref="A1:' + lastRef + '"/>' +
    '<sheetViews><sheetView workbookViewId="0" showGridLines="0"' + (sheet.selected ? ' tabSelected="1"' : '') + '>' +
    pane + selection + '</sheetView></sheetViews>' +
    '<sheetFormatPr defaultRowHeight="' + (sheet.defaultRowHeight || 22) + '"/>' +
    '<cols>' + cols + '</cols>' +
    '<sheetData>' + rowsXml + '</sheetData>' +
    autoFilter + merges +
    '<pageMargins left="0.5" right="0.5" top="0.6" bottom="0.6" header="0.3" footer="0.3"/>' +
    '</worksheet>';
}

function stylesXml() {
  return '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
    '<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">' +
    '<numFmts count="1"><numFmt numFmtId="164" formatCode="#,##0.00"/></numFmts>' +
    '<fonts count="5">' +
    '<font><sz val="11"/><color rgb="FF21352C"/><name val="Microsoft YaHei"/><family val="2"/></font>' +
    '<font><b/><sz val="11"/><color rgb="FFFFFFFF"/><name val="Microsoft YaHei"/><family val="2"/></font>' +
    '<font><b/><sz val="11"/><color rgb="FF17392E"/><name val="Microsoft YaHei"/><family val="2"/></font>' +
    '<font><b/><sz val="16"/><color rgb="FF174E3F"/><name val="Microsoft YaHei"/><family val="2"/></font>' +
    '<font><sz val="10"/><color rgb="FF738176"/><name val="Microsoft YaHei"/><family val="2"/></font>' +
    '</fonts>' +
    '<fills count="4">' +
    '<fill><patternFill patternType="none"/></fill>' +
    '<fill><patternFill patternType="gray125"/></fill>' +
    '<fill><patternFill patternType="solid"><fgColor rgb="FF1B6B56"/><bgColor indexed="64"/></patternFill></fill>' +
    '<fill><patternFill patternType="solid"><fgColor rgb="FFE6F0EA"/><bgColor indexed="64"/></patternFill></fill>' +
    '</fills>' +
    '<borders count="2">' +
    '<border><left/><right/><top/><bottom/><diagonal/></border>' +
    '<border><left style="thin"><color rgb="FFD8E2DA"/></left><right style="thin"><color rgb="FFD8E2DA"/></right>' +
    '<top style="thin"><color rgb="FFD8E2DA"/></top><bottom style="thin"><color rgb="FFD8E2DA"/></bottom><diagonal/></border>' +
    '</borders>' +
    '<cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>' +
    '<cellXfs count="11">' +
    '<xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/>' +
    '<xf numFmtId="0" fontId="1" fillId="2" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center" wrapText="1"/></xf>' +
    '<xf numFmtId="0" fontId="0" fillId="0" borderId="1" xfId="0" applyBorder="1" applyAlignment="1"><alignment vertical="center" wrapText="1"/></xf>' +
    '<xf numFmtId="164" fontId="0" fillId="0" borderId="1" xfId="0" applyNumberFormat="1" applyBorder="1" applyAlignment="1"><alignment horizontal="right" vertical="center"/></xf>' +
    '<xf numFmtId="1" fontId="0" fillId="0" borderId="1" xfId="0" applyNumberFormat="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>' +
    '<xf numFmtId="0" fontId="2" fillId="3" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment vertical="center"/></xf>' +
    '<xf numFmtId="164" fontId="2" fillId="3" borderId="1" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="right" vertical="center"/></xf>' +
    '<xf numFmtId="1" fontId="2" fillId="3" borderId="1" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>' +
    '<xf numFmtId="0" fontId="3" fillId="0" borderId="0" xfId="0" applyFont="1" applyAlignment="1"><alignment vertical="center"/></xf>' +
    '<xf numFmtId="0" fontId="4" fillId="0" borderId="0" xfId="0" applyFont="1" applyAlignment="1"><alignment vertical="center" wrapText="1"/></xf>' +
    '<xf numFmtId="0" fontId="0" fillId="0" borderId="1" xfId="0" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center" wrapText="1"/></xf>' +
    '</cellXfs>' +
    '<cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles>' +
    '<dxfs count="0"/>' +
    '<tableStyles count="0" defaultTableStyle="TableStyleMedium2" defaultPivotStyle="PivotStyleLight16"/>' +
    '</styleSheet>';
}

function detailSheet(transactions, categories) {
  const data = getDetailData(transactions, categories);
  const rows = [{
    cells: DETAIL_HEADERS.map((header) => textCell(header, STYLE.header)),
    height: 28
  }];
  data.rows.forEach((row) => {
    rows.push({
      cells: [
        textCell(row[0], STYLE.center),
        textCell(row[1], STYLE.center),
        textCell(row[2], STYLE.text),
        textCell(row[3], STYLE.text),
        textCell(row[4], STYLE.text),
        textCell(row[5], STYLE.center),
        numberCell(row[6], STYLE.money),
        textCell(row[7], STYLE.text),
        textCell(row[8], STYLE.text),
        textCell(row[9], STYLE.text),
        textCell(row[10], STYLE.text),
        textCell(row[11], STYLE.text),
        textCell(row[12], STYLE.text)
      ]
    });
  });
  return {
    name: '分类明细',
    rows,
    cols: DETAIL_WIDTHS,
    freezeRows: 1,
    autoFilter: 'A1:M' + rows.length,
    selected: true,
    defaultRowHeight: 23
  };
}

function summarySheet(transactions, categories, options) {
  const data = getSummaryData(transactions, categories);
  const stamp = chinaDateTime(new Date(options.generatedAt).toISOString());
  const scopeLabel = options.scopeLabel || '全部账单';
  const meta1 = '导出时间：' + stamp + '（北京时间）　·　导出范围：' + scopeLabel;
  const dates = Array.from(new Set((transactions || []).map((tx) => tx.tradeDate).filter(Boolean))).sort();
  const rangeText = dates.length
    ? '账单日期：' + dates[0] + (dates.length > 1 ? ' 至 ' + dates[dates.length - 1] : '')
    : '';
  const meta2 = (rangeText ? rangeText + '　·　' : '') + '共 ' + data.totals.count + ' 笔（已分类 ' +
    data.classifiedCount + ' 笔，待分类 ' + data.pendingCount + ' 笔）';
  const rows = [{
    cells: [textCell('一笔一问 · 分类账单汇总', STYLE.title)],
    height: 34
  }, {
    cells: [textCell(meta1, STYLE.meta)],
    height: 22
  }, {
    cells: [textCell(meta2, STYLE.meta)],
    height: 24
  }, {
    cells: SUMMARY_HEADERS.map((header) => textCell(header, STYLE.header)),
    height: 28
  }];
  data.rows.forEach((group) => {
    rows.push({
      cells: [
        textCell(group.name, STYLE.text),
        numberCell(group.count, STYLE.integer),
        numberCell(moneyFromCents(group.expenseCents), STYLE.money),
        numberCell(moneyFromCents(group.incomeCents), STYLE.money),
        numberCell(moneyFromCents(group.neutralCents), STYLE.money),
        numberCell(moneyFromCents(group.incomeCents - group.expenseCents), STYLE.money)
      ]
    });
  });
  const t = data.totals;
  rows.push({
    cells: [
      textCell('合计', STYLE.totalText),
      numberCell(t.count, STYLE.totalInteger),
      numberCell(moneyFromCents(t.expenseCents), STYLE.totalMoney),
      numberCell(moneyFromCents(t.incomeCents), STYLE.totalMoney),
      numberCell(moneyFromCents(t.neutralCents), STYLE.totalMoney),
      numberCell(moneyFromCents(t.incomeCents - t.expenseCents), STYLE.totalMoney)
    ]
  });
  const lastDataRow = 4 + data.rows.length;
  return {
    name: '分类汇总',
    rows,
    cols: SUMMARY_WIDTHS,
    freezeRows: 4,
    autoFilter: 'A4:F' + lastDataRow,
    merges: ['A1:F1', 'A2:F2', 'A3:F3'],
    defaultRowHeight: 23
  };
}

function workbookXml() {
  return '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
    '<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" ' +
    'xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">' +
    '<bookViews><workbookView xWindow="0" yWindow="0" windowWidth="26000" windowHeight="12000"/></bookViews>' +
    '<sheets><sheet name="分类明细" sheetId="1" r:id="rId1"/><sheet name="分类汇总" sheetId="2" r:id="rId2"/></sheets>' +
    '<calcPr calcId="191029"/></workbook>';
}

function makeZipFiles(transactions, categories, options) {
  const generatedAt = options.generatedAt || Date.now();
  const local = Object.assign({}, options, { generatedAt });
  const detail = detailSheet(transactions, categories);
  const summary = summarySheet(transactions, categories, local);
  const iso = new Date(generatedAt).toISOString().replace(/\.\d{3}Z$/, 'Z');
  const contentTypes = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
    '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">' +
    '<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>' +
    '<Default Extension="xml" ContentType="application/xml"/>' +
    '<Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>' +
    '<Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>' +
    '<Override PartName="/xl/worksheets/sheet2.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>' +
    '<Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>' +
    '<Override PartName="/docProps/core.xml" ContentType="application/vnd.openxmlformats-package.core-properties+xml"/>' +
    '<Override PartName="/docProps/app.xml" ContentType="application/vnd.openxmlformats-officedocument.extended-properties+xml"/>' +
    '</Types>';
  const rels = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
    '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' +
    '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/>' +
    '<Relationship Id="rId2" Type="http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties" Target="docProps/core.xml"/>' +
    '<Relationship Id="rId3" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/extended-properties" Target="docProps/app.xml"/>' +
    '</Relationships>';
  const workbookRels = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
    '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' +
    '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/>' +
    '<Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet2.xml"/>' +
    '<Relationship Id="rId3" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>' +
    '</Relationships>';
  const core = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
    '<cp:coreProperties xmlns:cp="http://schemas.openxmlformats.org/package/2006/metadata/core-properties" ' +
    'xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:dcterms="http://purl.org/dc/terms/" ' +
    'xmlns:dcmitype="http://purl.org/dc/dcmitype/" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">' +
    '<dc:title>一笔一问 · 分类账单</dc:title><dc:creator>一笔一问</dc:creator><cp:lastModifiedBy>一笔一问</cp:lastModifiedBy>' +
    '<dcterms:created xsi:type="dcterms:W3CDTF">' + iso + '</dcterms:created>' +
    '<dcterms:modified xsi:type="dcterms:W3CDTF">' + iso + '</dcterms:modified></cp:coreProperties>';
  const app = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
    '<Properties xmlns="http://schemas.openxmlformats.org/officeDocument/2006/extended-properties" ' +
    'xmlns:vt="http://schemas.openxmlformats.org/officeDocument/2006/docPropsVTypes">' +
    '<Application>一笔一问</Application><AppVersion>1.0</AppVersion></Properties>';
  return {
    '[Content_Types].xml': contentTypes,
    '_rels/.rels': rels,
    'docProps/app.xml': app,
    'docProps/core.xml': core,
    'xl/workbook.xml': workbookXml(),
    'xl/_rels/workbook.xml.rels': workbookRels,
    'xl/styles.xml': stylesXml(),
    'xl/worksheets/sheet1.xml': buildSheetXml(detail),
    'xl/worksheets/sheet2.xml': buildSheetXml(summary)
  };
}

/**
 * 生成“一笔一问”分类账单工作簿。
 * @param {Array} transactions 要导出的交易（已经按范围筛好的）
 * @param {Array} categories 当前分类目录
 * @param {{generatedAt?:number, scopeLabel?:string}} options
 * @returns {{bytes:Uint8Array, fileName:string, rowCount:number, summary:object}}
 */
function buildClassifiedWorkbook(transactions, categories, options) {
  const list = transactions || [];
  if (!list.length) {
    const err = new Error('没有可以导出的账单');
    err.userMessage = err.message;
    throw err;
  }
  const opts = options || {};
  const files = makeZipFiles(list, categories || [], opts);
  const zipped = {};
  Object.keys(files).forEach((name) => {
    zipped[name] = fflate.strToU8(files[name]);
  });
  const bytes = fflate.zipSync(zipped, { level: 6 });
  const fileName = opts.fileName || FILE_NAME;
  return {
    bytes,
    fileName,
    rowCount: list.length,
    summary: getSummaryData(list, categories || [])
  };
}

module.exports = {
  STYLE,
  DETAIL_HEADERS,
  SUMMARY_HEADERS,
  FILE_NAME,
  safeFileNamePart,
  buildCategoryFileName,
  getDetailData,
  getSummaryData,
  buildClassifiedWorkbook,
  buildSheetXml,
  makeZipFiles,
  escapeXml,
  columnLetters
};

// 用合成账单生成一份“按分类导出”的示例工作簿，方便直接查看导出效果。
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import { createMemoryWx } from '../tests/memory-wx.js';
const require = createRequire(import.meta.url);
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
global.wx = createMemoryWx();
const parser = require('../miniprogram/utils/parse.js');
const store = require('../miniprogram/utils/store.js');
const xlsx = require('../miniprogram/utils/xlsx.js');

const parsed = parser.parseBillFile({
  bytes: fs.readFileSync(path.join(root, 'samples', '微信支付账单_合成示例.xlsx')),
  fileName: '微信支付账单_合成示例.xlsx'
});
store.importParsed(parsed, { name: '微信支付账单_合成示例.xlsx' });
const day18 = store.getDay('2026-12-18');
const pickGoods = (goods) => day18.find((tx) => tx.goods === goods);
for (const goods of ['茶叶蛋', '豆浆油条', '燕麦拿铁', '午餐']) {
  store.classifyTransaction('2026-12-18', pickGoods(goods).id, 'cat_food');
}
store.classifyTransaction('2026-12-18', pickGoods('乘车码').id, 'cat_transit');
store.classifyTransaction('2026-12-18', pickGoods('纸巾、洗衣液等日用品').id, 'cat_daily');
const foodFriend = day18.find((tx) => tx.counterparty === '示例好友A');
store.classifyTransaction('2026-12-18', foodFriend.id, 'cat_social');

// 这份样例展示：点开“餐饮”分类后导出的工作簿只包含该分类的 4 笔交易。
const category = store.categoryById('cat_food');
const days = store.getDays();
const foodTransactions = [];
days.forEach((day) => {
  store.getDay(day.date).forEach((tx) => {
    if (tx.categoryId === 'cat_food') foodTransactions.push(tx);
  });
});
const fileName = xlsx.buildCategoryFileName(category.name);
const exported = xlsx.buildClassifiedWorkbook(foodTransactions, store.getCategories(), {
  generatedAt: Date.UTC(2026, 11, 18, 2, 50, 0),
  scopeLabel: '「' + category.name + '」分类',
  fileName
});
const output = path.join(root, 'samples', '一笔一问_餐饮_分类账单_合成示例.xlsx');
fs.writeFileSync(output, Buffer.from(exported.bytes));
console.log('export sample:', output, exported.bytes.length, 'bytes;', foodTransactions.length, 'rows');

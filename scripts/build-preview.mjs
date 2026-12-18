// 生成浏览器预览包：把真实的小程序页面 JS、WXML、WXSS 和示例 XLSX 打成一个静态包。
// 这个预览只用于在没有微信开发者工具时检查界面和交互，不等同于微信运行时。
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..');
const mp = path.join(root, 'miniprogram');
const outDir = path.join(root, 'preview');
fs.mkdirSync(outDir, { recursive: true });

function read(file) {
  return fs.readFileSync(file, 'utf8');
}

function json(file) {
  return JSON.parse(read(file));
}

function listFiles(dir, re) {
  const found = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) found.push(...listFiles(full, re));
    else if (re.test(entry.name)) found.push(full);
  }
  return found;
}

const appJson = json(path.join(mp, 'app.json'));
const appWxss = read(path.join(mp, 'app.wxss'));
const pageBundles = {};
for (const route of appJson.pages) {
  pageBundles[route] = {
    wxml: read(path.join(mp, route + '.wxml')),
    wxss: read(path.join(mp, route + '.wxss')),
    json: json(path.join(mp, route + '.json'))
  };
}

const jsFiles = [
  ...listFiles(path.join(mp, 'utils'), /\.js$/),
  ...listFiles(path.join(mp, 'pages'), /\.js$/),
  ...listFiles(path.join(mp, 'libs'), /fflate\.js$/)
];
// 保证 fflate 在 parse.js 之前注册（其实按需求值，顺序无关；排序让产物稳定）。
jsFiles.sort();

const modules = {};
for (const file of jsFiles) {
  const id = path.relative(mp, file).split(path.sep).join('/');
  modules[id] = read(file);
}

const assetDir = path.join(mp, 'assets');
const tabIcons = {};
for (const item of appJson.tabBar.list) {
  for (const key of ['iconPath', 'selectedIconPath']) {
    const rel = item[key];
    const buf = fs.readFileSync(path.join(mp, rel));
    tabIcons[rel] = 'data:image/png;base64,' + buf.toString('base64');
  }
}

const samplePath = path.join(root, 'samples', '微信支付账单_合成示例.xlsx');
const sample = {
  name: '微信支付账单_合成示例.xlsx',
  size: fs.statSync(samplePath).size,
  base64: fs.readFileSync(samplePath).toString('base64')
};

const output = [];
output.push('/* 由 scripts/build-preview.mjs 生成。请勿直接编辑。 */');
output.push('window.__PREVIEW_MODULES__ = {');
for (const [id, source] of Object.entries(modules)) {
  output.push(JSON.stringify(id) + ': function(module, exports, require) {');
  output.push(source);
  output.push('},');
}
output.push('};');
output.push('window.__PREVIEW_ASSETS__ = ' + JSON.stringify({
  appJson,
  appWxss,
  pages: pageBundles,
  tabIcons,
  sample
}) + ';');
fs.writeFileSync(path.join(outDir, 'bundle.js'), output.join('\n') + '\n', 'utf8');
console.log('preview bundle:', (fs.statSync(path.join(outDir, 'bundle.js')).size / 1024).toFixed(1) + ' KB');
console.log('pages:', Object.keys(pageBundles).join(', '));

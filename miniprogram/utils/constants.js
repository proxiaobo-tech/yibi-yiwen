const APP_NAME = '一笔一问';

// 颜色只在 WXSS 里以 tone-* 类的形式出现。新增色调时两处要一起改。
const PALETTE = [
  { id: 'coral', name: '珊瑚' },
  { id: 'amber', name: '琥珀' },
  { id: 'moss', name: '苔绿' },
  { id: 'teal', name: '青绿' },
  { id: 'sky', name: '天青' },
  { id: 'iris', name: '鸢尾' },
  { id: 'rose', name: '蔷薇' },
  { id: 'slate', name: '岩灰' }
];

const DEFAULT_CATEGORIES = [
  { id: 'cat_food', name: '餐饮', icon: '🍜', color: 'coral' },
  { id: 'cat_transit', name: '交通出行', icon: '🚇', color: 'sky' },
  { id: 'cat_daily', name: '日常购物', icon: '🛒', color: 'amber' },
  { id: 'cat_home', name: '居家账单', icon: '🏠', color: 'moss' },
  { id: 'cat_fun', name: '休闲娱乐', icon: '🎮', color: 'iris' },
  { id: 'cat_health', name: '健康', icon: '💊', color: 'teal' },
  { id: 'cat_social', name: '人情往来', icon: '🎁', color: 'rose' },
  { id: 'cat_other', name: '其他', icon: '📦', color: 'slate' }
];

const CATEGORY_ICONS = [
  '🍜', '🍔', '☕', '🧋', '🥗', '🛒', '🧺', '👕',
  '🚇', '🚕', '🚗', '⛽', '✈️', '🏠', '💡', '📱',
  '🎮', '🎬', '🎵', '📚', '💊', '🏥', '🎁', '🐱',
  '👶', '💰', '💼', '📦', '✏️', '🏷️', '🍎', '❤️'
];

const STORAGE_KEYS = {
  meta: 'ybyw_meta_v1',
  index: 'ybyw_days_v1',
  imports: 'ybyw_imports_v1',
  dayPrefix: 'ybyw_day_v1_'
};

const DEFAULT_SETTINGS = {
  autoReviewOnOpen: true
};

module.exports = {
  APP_NAME,
  PALETTE,
  DEFAULT_CATEGORIES,
  CATEGORY_ICONS,
  STORAGE_KEYS,
  DEFAULT_SETTINGS
};

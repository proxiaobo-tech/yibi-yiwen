const store = require('./utils/store.js');

App({
  onLaunch() {
    try {
      store.ensureMeta();
    } catch (err) {
      console.error('初始化本地数据失败', err);
    }
  },
  globalData: {
    // 每次冷启动只自动进入一次逐笔分类，避免用户返回首页后被反复拉回去。
    autoReviewShown: false
  }
});

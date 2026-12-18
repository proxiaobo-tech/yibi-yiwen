// 测试用的 wx 本地存储替身。写入和读取都做一次深拷贝，模拟真实的小程序存储序列化。
function createMemoryWx() {
  const map = new Map();
  const clone = (value) => (value === undefined ? undefined : JSON.parse(JSON.stringify(value)));
  return {
    _map: map,
    getStorageSync(key) {
      return map.has(key) ? clone(map.get(key)) : '';
    },
    setStorageSync(key, value) {
      map.set(key, clone(value));
    },
    removeStorageSync(key) {
      map.delete(key);
    },
    getStorageInfoSync() {
      return { keys: Array.from(map.keys()) };
    }
  };
}

module.exports = { createMemoryWx };

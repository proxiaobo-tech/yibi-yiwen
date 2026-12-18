/* 浏览器预览运行时：执行真实的页面 JS，用一个小型 WXML 解释器渲染到 HTML。
   仅用于视觉和交互检查，不等同于微信小程序运行时。 */
(function () {
  'use strict';

  var assets = window.__PREVIEW_ASSETS__;
  var defs = window.__PREVIEW_MODULES__;
  var params = new URLSearchParams(location.search);
  if (params.get('clean') === '1') document.body.classList.add('clean');

  var moduleCache = {};
  function normalizeId(fromId, request) {
    var parts = fromId.split('/');
    parts.pop();
    request.split('/').forEach(function (seg) {
      if (!seg || seg === '.') return;
      if (seg === '..') parts.pop();
      else parts.push(seg);
    });
    var id = parts.join('/');
    if (!/\.js$/.test(id)) id += '.js';
    return id;
  }

  function requireFrom(fromId, request) {
    var id = normalizeId(fromId, request);
    if (moduleCache[id]) return moduleCache[id].exports;
    var fn = defs[id];
    if (!fn) throw new Error('预览模块不存在：' + id + '（来自 ' + fromId + '）');
    var module = { exports: {} };
    moduleCache[id] = module;
    fn(module, module.exports, function (next) { return requireFrom(id, next); });
    return module.exports;
  }

  function clone(value) {
    if (value === undefined) return undefined;
    return JSON.parse(JSON.stringify(value));
  }

  // ---------- 本地存储替身 ----------
  var storagePrefix = 'ybyw_preview_v1__';
  function loadStored(key) {
    var raw = localStorage.getItem(storagePrefix + key);
    if (raw === null) return '';
    try { return JSON.parse(raw); } catch (err) { return raw; }
  }

  // ---------- 应用与页面生命周期 ----------
  var appInstance = { globalData: { autoReviewShown: false } };
  window.getApp = function () { return appInstance; };
  var stack = [];
  window.getCurrentPages = function () { return stack.slice(); };
  var capturedConfig = null;
  window.App = function (config) { if (config && config.onLaunch) config.onLaunch(); };
  window.Page = function (config) { capturedConfig = config; };
  var pageConfigs = {};
  var pageRoutes = assets.appJson.pages.slice();
  var tabRoutes = assets.appJson.tabBar.list.map(function (item) { return item.pagePath; });

  function resolveRoute(name) {
    if (!name) return 'pages/home/home';
    if (pageRoutes.indexOf(name) !== -1) return name;
    var short = 'pages/' + name + '/' + name;
    if (pageRoutes.indexOf(short) !== -1) return short;
    if (pageRoutes.indexOf('pages/' + name + '/' + name) !== -1) return 'pages/' + name + '/' + name;
    throw new Error('未知页面：' + name);
  }

  function getPageConfig(route) {
    if (pageConfigs[route]) return pageConfigs[route];
    capturedConfig = null;
    requireFrom('__preview_entry__.js', './' + route + '.js');
    if (!capturedConfig) throw new Error('页面没有调用 Page()：' + route);
    pageConfigs[route] = capturedConfig;
    return capturedConfig;
  }

  function setByPath(target, path, value) {
    var segs = path.split('.');
    var obj = target;
    for (var i = 0; i < segs.length - 1; i++) {
      if (!obj[segs[i]] || typeof obj[segs[i]] !== 'object') obj[segs[i]] = {};
      obj = obj[segs[i]];
    }
    obj[segs[segs.length - 1]] = value;
  }

  var renderQueued = false;
  function scheduleRender() {
    if (renderQueued) return;
    renderQueued = true;
    Promise.resolve().then(function () {
      renderQueued = false;
      renderActive();
    });
  }

  function createInstance(route, options) {
    var config = getPageConfig(route);
    var inst = { route: route, options: options || {} };
    Object.keys(config).forEach(function (key) {
      if (key === 'data') inst.data = clone(config.data || {});
      else inst[key] = config[key];
    });
    inst.setData = function (patch) {
      if (!patch) return;
      Object.keys(patch).forEach(function (key) {
        setByPath(inst.data, key, clone(patch[key]));
      });
      scheduleRender();
    };
    return inst;
  }

  function activeRecord() { return stack[stack.length - 1]; }

  function pushNew(route, options) {
    var pageMeta = assets.pages[route] || {};
    var title = (pageMeta.json && pageMeta.json.navigationBarTitleText) ||
      assets.appJson.window.navigationBarTitleText || '';
    var rec = { route: route, options: options || {}, title: title, inst: createInstance(route, options || {}) };
    stack.push(rec);
    if (rec.inst.onLoad) rec.inst.onLoad(rec.options);
    if (rec.inst.onShow) rec.inst.onShow();
    scheduleRender();
    return rec;
  }

  function scrollTop() {
    try { window.scrollTo(0, 0); } catch (err) { /* ignore */ }
  }

  // ---------- wx API 替身 ----------
  var sampleBytes = null;
  function sampleArrayBuffer() {
    if (!sampleBytes) {
      var raw = atob(assets.sample.base64);
      sampleBytes = new Uint8Array(raw.length);
      for (var i = 0; i < raw.length; i++) sampleBytes[i] = raw.charCodeAt(i);
    }
    return sampleBytes.buffer.slice(sampleBytes.byteOffset, sampleBytes.byteOffset + sampleBytes.byteLength);
  }

  function overlayHost() { return document.getElementById('preview-overlays'); }

  function closeOverlays() {
    var host = overlayHost();
    while (host.firstChild) host.removeChild(host.firstChild);
    var toast = document.getElementById('preview-toast');
    if (toast) toast.className = 'preview-toast';
  }

  var toastTimer = null;
  function showToast(opts) {
    var toast = document.getElementById('preview-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'preview-toast';
      toast.className = 'preview-toast';
      overlayHost().appendChild(toast);
    }
    toast.textContent = (opts && opts.title) || '';
    toast.classList.add('is-visible');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.classList.remove('is-visible');
      toastTimer = null;
    }, (opts && opts.duration) || 1700);
  }

  function showModal(opts) {
    opts = opts || {};
    var mask = document.createElement('div');
    mask.className = 'preview-modal-mask';
    mask.setAttribute('data-preview-modal', '1');
    var box = document.createElement('div');
    box.className = 'preview-modal';
    var title = document.createElement('div');
    title.className = 'preview-modal-title';
    title.textContent = opts.title || '';
    var content = document.createElement('div');
    content.className = 'preview-modal-content';
    content.textContent = opts.content || '';
    var actions = document.createElement('div');
    actions.className = 'preview-modal-actions';
    function finish(confirm) {
      if (mask.parentNode) mask.parentNode.removeChild(mask);
      if (typeof opts.success === 'function') opts.success({ confirm: confirm, cancel: !confirm });
      if (typeof opts.complete === 'function') opts.complete({ confirm: confirm, cancel: !confirm });
    }
    if (opts.showCancel !== false) {
      var cancel = document.createElement('button');
      cancel.type = 'button';
      cancel.className = 'preview-modal-cancel';
      cancel.setAttribute('data-preview-action', 'modal-cancel');
      cancel.textContent = opts.cancelText || '取消';
      cancel.addEventListener('click', function () { finish(false); });
      actions.appendChild(cancel);
    }
    var confirm = document.createElement('button');
    confirm.type = 'button';
    confirm.className = 'preview-modal-confirm';
    confirm.setAttribute('data-preview-action', 'modal-confirm');
    confirm.textContent = opts.confirmText || '确定';
    confirm.addEventListener('click', function () { finish(true); });
    actions.appendChild(confirm);
    box.appendChild(title);
    box.appendChild(content);
    box.appendChild(actions);
    mask.appendChild(box);
    overlayHost().appendChild(mask);
  }

  function showLoading(opts) {
    hideLoading();
    var el = document.createElement('div');
    el.id = 'preview-loading';
    el.className = 'preview-loading';
    el.textContent = (opts && opts.title) || '加载中';
    overlayHost().appendChild(el);
  }

  function hideLoading() {
    var el = document.getElementById('preview-loading');
    if (el && el.parentNode) el.parentNode.removeChild(el);
  }

  // ---------- 预览环境的假文件系统（导出 xlsx 用） ----------
  var previewFiles = {};
  var previewLastExport = null;
  function rememberPreviewFile(filePath, data) {
    var bytes;
    if (data instanceof ArrayBuffer) bytes = new Uint8Array(data.slice(0));
    else if (data && data.buffer instanceof ArrayBuffer) {
      bytes = new Uint8Array(data.buffer.slice(data.byteOffset || 0, (data.byteOffset || 0) + data.byteLength));
    } else if (typeof data === 'string') {
      bytes = new TextEncoder().encode(data);
    } else {
      throw new Error('预览文件系统不支持这种数据');
    }
    var entry = { name: String(filePath).split('/').pop(), path: filePath, bytes: bytes };
    previewFiles[filePath] = entry;
    if (/\.xlsx$/i.test(entry.name)) previewLastExport = entry;
    return entry;
  }

  function triggerBrowserDownload(entry) {
    if (window.__PREVIEW_NO_DOWNLOAD__) return;
    try {
      var blob = new Blob([entry.bytes], {
        type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
      });
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url;
      a.download = entry.name;
      a.style.display = 'none';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
    } catch (err) {
      console.warn('预览环境下载模拟失败', err);
    }
  }

  function bytesToBase64(bytes) {
    var binary = '';
    var chunk = 0x8000;
    for (var i = 0; i < bytes.length; i += chunk) {
      binary += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
    }
    return btoa(binary);
  }

  function successAsync(fn) {
    if (typeof fn === 'function') setTimeout(function () { fn({}); }, 0);
  }

  var wx = {
    env: { USER_DATA_PATH: 'wxfile://usr' },
    getStorageSync: loadStored,
    setStorageSync: function (key, value) {
      localStorage.setItem(storagePrefix + key, JSON.stringify(value));
    },
    removeStorageSync: function (key) { localStorage.removeItem(storagePrefix + key); },
    getStorageInfoSync: function () {
      var keys = [];
      for (var i = 0; i < localStorage.length; i++) {
        var key = localStorage.key(i);
        if (key && key.indexOf(storagePrefix) === 0) keys.push(key.slice(storagePrefix.length));
      }
      return { keys: keys };
    },
    getFileSystemManager: function () {
      return {
        readFileSync: function (path) {
          if (path === '__PREVIEW_SAMPLE__') return sampleArrayBuffer();
          throw new Error('预览环境只提供合成示例文件');
        },
        writeFile: function (opts) {
          setTimeout(function () {
            try {
              rememberPreviewFile(opts.filePath, opts.data);
              if (typeof opts.success === 'function') opts.success({});
            } catch (err) {
              if (typeof opts.fail === 'function') opts.fail(err);
            }
            if (typeof opts.complete === 'function') opts.complete({});
          }, 25);
        },
        writeFileSync: function (filePath, data) {
          rememberPreviewFile(filePath, data);
        }
      };
    },
    openDocument: function (opts) {
      var entry = previewFiles[opts.filePath];
      if (!entry) {
        if (typeof opts.fail === 'function') opts.fail({ errMsg: 'openDocument:fail file not found' });
        return;
      }
      triggerBrowserDownload(entry);
      showToast({ title: '已开始下载 .xlsx', icon: 'none' });
      if (typeof opts.success === 'function') successAsync(opts.success);
    },
    shareFileMessage: function (opts) {
      var entry = previewFiles[opts.filePath];
      if (!entry) {
        if (typeof opts.fail === 'function') opts.fail({ errMsg: 'shareFileMessage:fail file not found' });
        return;
      }
      triggerBrowserDownload(entry);
      showToast({ title: '浏览器预览：文件已开始下载', icon: 'none' });
      successAsync(opts.success);
    },
    chooseMessageFile: function (opts) {
      setTimeout(function () {
        if (opts && typeof opts.success === 'function') {
          opts.success({
            tempFiles: [{
              path: '__PREVIEW_SAMPLE__',
              name: assets.sample.name,
              size: assets.sample.size,
              type: 'file',
              time: Math.floor(Date.now() / 1000)
            }]
          });
        }
      }, 20);
    },
    showToast: showToast,
    showModal: showModal,
    showLoading: showLoading,
    hideLoading: hideLoading,
    navigateTo: function (opts) {
      var parsed = new URL(opts.url, 'http://preview.local');
      var route = parsed.pathname.replace(/^\//, '');
      var options = {};
      parsed.searchParams.forEach(function (value, key) { options[key] = value; });
      var current = activeRecord();
      if (current && current.inst.onHide) current.inst.onHide();
      scrollTop();
      pushNew(route, options);
    },
    switchTab: function (opts) {
      var parsed = new URL(opts.url, 'http://preview.local');
      var route = parsed.pathname.replace(/^\//, '');
      var old = stack.slice();
      stack = [];
      old.forEach(function (rec) {
        if (rec.inst.onUnload) {
          try { rec.inst.onUnload(); } catch (err) { console.error(err); }
        }
      });
      hideLoading();
      scrollTop();
      pushNew(route, {});
    },
    navigateBack: function (opts) {
      if (stack.length <= 1) return;
      var top = stack.pop();
      if (top.inst.onUnload) top.inst.onUnload();
      var next = activeRecord();
      if (next && next.inst.onShow) next.inst.onShow();
      scrollTop();
      scheduleRender();
    },
    setNavigationBarTitle: function (opts) {
      var rec = activeRecord();
      if (rec) {
        rec.title = (opts && opts.title) || '';
        renderChrome(rec);
      }
    },
    pageScrollTo: function (opts) {
      try { window.scrollTo(0, (opts && opts.scrollTop) || 0); } catch (err) { /* ignore */ }
    }
  };
  window.wx = wx;

  var store = requireFrom('__preview_entry__.js', './utils/store.js');

  // ---------- WXML 解释器（只覆盖本项目用到的 WXML 子集） ----------
  var exprCache = {};
  function evalExpr(expr, scope) {
    var fn = exprCache[expr];
    try {
      if (!fn) {
        fn = new Function('scope', 'with (scope) { return (' + expr + '); }');
        exprCache[expr] = fn;
      }
      return fn(scope);
    } catch (err) {
      console.warn('WXML 表达式求值失败：[' + expr + '] ' + err.message);
      return undefined;
    }
  }

  function interpolate(value, scope) {
    if (typeof value !== 'string') return value;
    // 整个属性/文本只有一个 {{ }} 时保留原始类型（数组、布尔值、数字等）。
    // 文本里同时有多个 {{ }} 时，不能把从第一个 {{ 到最后一个 }} 当成一个表达式。
    var whole = /^\s*\{\{((?:(?!\}\}|\{\{)[\s\S])+)\}\}\s*$/.exec(value);
    if (whole) return evalExpr(whole[1], scope);
    return value.replace(/\{\{([\s\S]+?)\}\}/g, function (all, expr) {
      var v = evalExpr(expr, scope);
      return v === undefined || v === null ? '' : String(v);
    });
  }

  function truthy(value) { return !!value; }

  function renderTextNode(raw, scope) {
    if (!raw || !raw.trim()) return '';
    var text = /[\r\n]/.test(raw) ? raw.replace(/\s+/g, ' ').trim() : raw;
    var value = interpolate(text, scope);
    return value === undefined || value === null ? '' : String(value);
  }

  function bindDomEvent(el, attrName, handlerName, scope) {
    var eventName = attrName.replace(/^(bind|catch)/, '');
    var domEvent = eventName === 'tap' ? 'click' : eventName === 'confirm' ? 'keydown' : eventName;
    el.addEventListener(domEvent, function (event) {
      if (eventName === 'confirm' && event.key !== 'Enter' && event.keyCode !== 13) return;
      event.stopPropagation();
      var rec = activeRecord();
      if (!rec) return;
      var fn = rec.inst[handlerName];
      if (typeof fn !== 'function') return;
      var dataset = {};
      Object.keys(el.dataset).forEach(function (key) { dataset[key] = el.dataset[key]; });
      var detail = {};
      if (eventName === 'input' || eventName === 'confirm') detail = { value: el.value };
      else if (eventName === 'change') detail = { value: el.type === 'checkbox' ? el.checked : el.value };
      fn.call(rec.inst, {
        type: eventName,
        currentTarget: { dataset: dataset },
        target: { dataset: dataset },
        detail: detail
      });
    });
  }

  function renderElement(parent, node, scope) {
    var tag = node.tagName.toLowerCase();
    if (tag === 'block') {
      renderNodes(parent, node, scope);
      return;
    }
    var el;
    if (tag === 'switch') {
      el = document.createElement('input');
      el.type = 'checkbox';
      el.className = 'preview-switch';
    } else {
      el = document.createElement(tag);
      if (tag === 'button') el.type = 'button';
    }
    var skipAttrs = ['hover-class', 'placeholder-class', 'confirm-type', 'cursor-spacing', 'loading',
      'scroll-y', 'scroll-x', 'enhanced', 'show-scrollbar', 'enable-flex'];
    var attrs = node.attributes;
    for (var i = 0; i < attrs.length; i++) {
      var name = attrs[i].name;
      var raw = attrs[i].value;
      if (name.indexOf('wx:') === 0) continue;
      if (name === 'class') {
        var cls = interpolate(raw, scope);
        if (tag === 'switch') el.className = 'preview-switch ' + (cls || '');
        else el.className = cls || '';
      } else if (name === 'style') {
        el.setAttribute('style', String(interpolate(raw, scope) || ''));
      } else if (name === 'disabled') {
        if (truthy(interpolate(raw, scope))) el.disabled = true;
      } else if (name === 'checked') {
        if (tag === 'switch') el.checked = truthy(interpolate(raw, scope));
      } else if (name === 'value') {
        var v = interpolate(raw, scope);
        if (tag === 'input') el.value = v === undefined || v === null ? '' : String(v);
        else el.setAttribute('value', v === undefined || v === null ? '' : String(v));
      } else if (name === 'placeholder') {
        el.setAttribute('placeholder', String(interpolate(raw, scope) || ''));
      } else if (name === 'maxlength') {
        el.setAttribute('maxlength', String(interpolate(raw, scope)));
      } else if (name === 'id') {
        el.id = String(interpolate(raw, scope) || '');
      } else if (name.indexOf('data-') === 0) {
        var dataKey = name.slice(5).replace(/-([a-z])/g, function (all, ch) { return ch.toUpperCase(); });
        el.dataset[dataKey] = interpolate(raw, scope);
      } else if (/^(bind|catch)(tap|input|change|confirm)$/.test(name)) {
        bindDomEvent(el, name, raw.trim(), scope);
      } else if (skipAttrs.indexOf(name) !== -1) {
        // 不影响预览的微信专有属性
      } else if (!/\{\{/.test(raw) && (name === 'aria-label' || name === 'role' || name === 'title')) {
        el.setAttribute(name, raw);
      }
    }
    if (tag === 'input') {
      el.setAttribute('autocomplete', 'off');
    }
    if (tag !== 'input' && tag !== 'switch') renderNodes(el, node, scope);
    parent.appendChild(el);
  }

  function renderNodes(parent, domParent, scope) {
    var chain = null;
    var nodes = domParent.childNodes;
    for (var i = 0; i < nodes.length; i++) {
      var node = nodes[i];
      if (node.nodeType === 3) {
        if (!node.nodeValue.trim()) continue;
        var text = renderTextNode(node.nodeValue, scope);
        if (text) parent.appendChild(document.createTextNode(text));
        continue;
      }
      if (node.nodeType !== 1) continue;
      var forAttr = node.getAttribute('wx:for');
      if (forAttr !== null) {
        chain = null;
        var list = interpolate(forAttr, scope);
        if (!Array.isArray(list)) continue;
        var itemName = node.getAttribute('wx:for-item') || 'item';
        var indexName = node.getAttribute('wx:for-index') || 'index';
        for (var k = 0; k < list.length; k++) {
          var loopScope = Object.assign(Object.create(null), scope);
          loopScope[itemName] = list[k];
          loopScope[indexName] = k;
          if (node.hasAttribute('wx:if') && !truthy(interpolate(node.getAttribute('wx:if'), loopScope))) continue;
          renderElement(parent, node, loopScope);
        }
        continue;
      }
      if (node.hasAttribute('wx:if')) {
        var ok = truthy(interpolate(node.getAttribute('wx:if'), scope));
        chain = { matched: ok };
        if (ok) renderElement(parent, node, scope);
        continue;
      }
      if (node.hasAttribute('wx:elif')) {
        if (chain && !chain.matched) {
          var okElif = truthy(interpolate(node.getAttribute('wx:elif'), scope));
          if (okElif) {
            chain.matched = true;
            renderElement(parent, node, scope);
          }
        }
        continue;
      }
      if (node.hasAttribute('wx:else')) {
        if (chain && !chain.matched) {
          chain.matched = true;
          renderElement(parent, node, scope);
        }
        continue;
      }
      chain = null;
      renderElement(parent, node, scope);
    }
  }

  // ---------- WXSS -> CSS（rpx 固定按 390px 视口换算） ----------
  var rpxBase = 390 / 750;
  function rpxToPx(match, number) {
    var value = parseFloat(number) * rpxBase;
    if (value !== 0 && Math.abs(value) < 0.6) value = value < 0 ? -0.6 : 0.6;
    return String(Number(value.toFixed(2))) + 'px';
  }

  function cssFor(route) {
    var css = assets.appWxss + '\n' + ((assets.pages[route] && assets.pages[route].wxss) || '');
    css = css.replace(/(^|\n)\s*page(\s*\{)/g, '$1.wx-page$2');
    css = css.replace(/(-?\d*\.?\d+)rpx/g, rpxToPx);
    css = css.replace(/env\(safe-area-inset-bottom\)/g, '0px');
    css = css.replace(/min-height:\s*100vh/g, 'min-height: calc(100vh - 40px)');
    return css;
  }

  function renderChrome(rec) {
    var title = (rec.title || '').trim();
    document.getElementById('preview-title').textContent = title || '\u00a0';
    var back = document.getElementById('preview-back');
    back.hidden = stack.length <= 1;
    var isTab = tabRoutes.indexOf(rec.route) !== -1;
    var app = document.getElementById('preview-app');
    app.classList.toggle('has-tabbar', isTab);
    var bar = document.getElementById('preview-tabbar');
    bar.hidden = !isTab;
    if (!isTab) {
      bar.innerHTML = '';
      return;
    }
    bar.innerHTML = assets.appJson.tabBar.list.map(function (item) {
      var active = item.pagePath === rec.route;
      var icon = assets.tabIcons[active ? item.selectedIconPath : item.iconPath];
      return '<div class="preview-tab-item ' + (active ? 'is-active' : '') + '" data-tab-route="' + item.pagePath + '">' +
        '<img src="' + icon + '" alt=""><span>' + item.text + '</span></div>';
    }).join('');
    var items = bar.querySelectorAll('[data-tab-route]');
    for (var i = 0; i < items.length; i++) {
      (function (itemEl) {
        itemEl.addEventListener('click', function () {
          if (itemEl.dataset.tabRoute === activeRecord().route) return;
          wx.switchTab({ url: '/' + itemEl.dataset.tabRoute });
        });
      })(items[i]);
    }
  }

  function renderActive() {
    var rec = activeRecord();
    if (!rec) return;
    var oldY = 0;
    try { oldY = window.scrollY || window.pageYOffset || 0; } catch (err) { /* ignore */ }
    try {
      var pageMeta = assets.pages[rec.route];
      document.getElementById('preview-page-style').textContent = cssFor(rec.route);
      var doc = new DOMParser().parseFromString(
        '<!doctype html><html><body>' + pageMeta.wxml + '</body></html>',
        'text/html'
      );
      var scope = Object.assign(Object.create(null), rec.inst.data);
      var fragment = document.createDocumentFragment();
      renderNodes(fragment, doc.body, scope);
      var screen = document.getElementById('preview-screen');
      screen.innerHTML = '';
      screen.appendChild(fragment);
      renderChrome(rec);
      try { window.scrollTo(0, oldY); } catch (err2) { /* ignore */ }
    } catch (err) {
      console.error('预览渲染失败', err);
    }
  }

  // ---------- 初始化与调试接口 ----------
  function resetPreviewState() {
    closeOverlays();
    stack.forEach(function (rec) {
      if (rec.inst.onUnload) {
        try { rec.inst.onUnload(); } catch (err) { console.error(err); }
      }
    });
    stack = [];
    localStorage.clear();
    previewFiles = {};
    previewLastExport = null;
    appInstance.globalData.autoReviewShown = false;
    store.ensureMeta();
    scrollTop();
    pushNew('pages/home/home', {});
  }

  function openByName(name, options) {
    var route = resolveRoute(name);
    var query = '';
    if (options) {
      var pairs = [];
      Object.keys(options).forEach(function (key) {
        pairs.push(encodeURIComponent(key) + '=' + encodeURIComponent(options[key]));
      });
      if (pairs.length) query = '?' + pairs.join('&');
    }
    if (tabRoutes.indexOf(route) !== -1) wx.switchTab({ url: '/' + route });
    else wx.navigateTo({ url: '/' + route + query });
  }

  function init() {
    if (params.get('reset') === '1') localStorage.clear();
    store.ensureMeta();
    var initial = resolveRoute(params.get('page') || 'home');
    var initialOptions = {};
    params.forEach(function (value, key) {
      if (['page', 'reset', 'clean'].indexOf(key) === -1) initialOptions[key] = value;
    });
    pushNew(initial, initialOptions);
    var back = document.getElementById('preview-back');
    back.addEventListener('click', function () { wx.navigateBack({ delta: 1 }); });
  }

  window.__preview = {
    reset: resetPreviewState,
    open: openByName,
    chooseSample: function () {
      var rec = activeRecord();
      if (!rec || rec.route !== 'pages/import/import') return false;
      rec.inst.chooseBill();
      return true;
    },
    pending: function () { return store.totalPending(); },
    exportedFile: function () {
      if (!previewLastExport) return null;
      return {
        fileName: previewLastExport.name,
        size: previewLastExport.bytes.length,
        base64: bytesToBase64(previewLastExport.bytes)
      };
    },
    state: function () {
      var rec = activeRecord();
      return {
        route: rec ? rec.route : null,
        title: rec ? rec.title : null,
        stack: stack.map(function (r) { return r.route; }),
        data: rec ? clone(rec.inst.data) : null
      };
    },
    activeInstance: function () { return activeRecord() ? activeRecord().inst : null; }
  };

  init();
})();

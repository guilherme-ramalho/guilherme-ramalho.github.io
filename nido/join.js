// Nido pairing link page. Shown only when the phone that scanned the camera's QR code doesn't
// have Nido installed (otherwise the link opens the app directly).
// The camera's details are in the part after "#", which browsers never send to this website.
(function () {
  'use strict';
  var cfg = window.NIDO_PAGE || {};
  var $ = function (id) { return document.getElementById(id); };

  function readPairing() {
    var hash = window.location.hash || '';
    if (hash.indexOf('#p=') !== 0) return null;
    try {
      var p = JSON.parse(decodeURIComponent(hash.slice(3)));
      if (!p || typeof p.host !== 'string' || typeof p.name !== 'string') return null;
      return p;
    } catch (e) {
      return null;
    }
  }

  // Only ever send people to a camera on a home network address, never anywhere else.
  function isPrivateIPv4(host) {
    var m = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/.exec(host);
    if (!m) return false;
    var a = +m[1], b = +m[2];
    if ([a, b, +m[3], +m[4]].some(function (n) { return n > 255; })) return false;
    return a === 10 || (a === 172 && b >= 16 && b <= 31) || (a === 192 && b === 168);
  }

  // ---- Language: the browser's, or the one picked in the menu (kept in this browser). ----
  var I18N = window.NIDO_TEXTS;
  function saved(value) {
    try {
      if (value === undefined) return localStorage.getItem('nido-lang');
      localStorage.setItem('nido-lang', value);
    } catch (e) {}
    return null;
  }
  function browserLang() {
    var list = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || 'en'];
    for (var i = 0; i < list.length; i++) {
      var tag = String(list[i] || '').toLowerCase(), base = tag.split('-')[0];
      // Only Simplified Chinese is translated: Traditional readers get English rather than the wrong script.
      if (base === 'zh' && /hant|-tw|-hk|-mo/.test(tag)) continue;
      if (I18N.texts[base]) return base;
    }
    return 'en';
  }
  var lang = saved();
  if (!I18N.texts[lang]) lang = browserLang();
  function tr(key, params) {
    var s = I18N.texts[lang][key] || I18N.texts.en[key] || '';
    return s.replace(/\{\{(\w+)\}\}/g, function (m, k) { return params && k in params ? String(params[k]) : m; });
  }

  var ua = navigator.userAgent || '';
  var isAndroid = /Android/i.test(ua);
  var pairing = readPairing();

  if (pairing) {
    $('open').href = cfg.scheme + '://join' + window.location.hash;
    $('open').hidden = false;
    var port = Number(pairing.w);
    if (isPrivateIPv4(pairing.host) && Number.isInteger(port) && port > 0 && port < 65536) {
      $('browser').href = 'http://' + pairing.host + (port === 80 ? '' : ':' + port) + '/';
      $('browser').hidden = false;
    }
  }

  // Which store to offer: the one for this phone. Without that store link, a "not in the store yet" note.
  var store = isAndroid ? cfg.playStore : cfg.appStore;
  if (store) {
    $('get').href = store;
    $('get').hidden = false;
  } else {
    $('soon').hidden = false;
  }

  function render() {
    document.documentElement.lang = lang === 'zh' ? 'zh-Hans' : lang === 'pt' ? 'pt-BR' : lang;
    $('pio').alt = tr('link.pioAlt');
    if (pairing) {
      $('title').textContent = tr('link.titleNamed', { name: pairing.name });
      $('intro').textContent = tr('link.intro');
    } else {
      $('title').textContent = tr('link.scanTitle');
      $('intro').textContent = tr('link.scanIntro');
    }
    $('get').textContent = isAndroid ? tr('link.playStore') : tr('link.appStore');
    $('soon').textContent = cfg.devNote || (isAndroid && cfg.appStore ? tr('link.androidSoon') : tr('link.notInStore'));
    $('open').textContent = tr('link.open');
    $('browser').textContent = tr('link.browser');
    $('footer').textContent = tr('link.footer');
    $('langLabel').textContent = tr('common.languageMenu');
  }

  I18N.codes.forEach(function (c) {
    var o = document.createElement('option');
    o.value = c;
    o.lang = c;
    o.textContent = I18N.names[c];
    $('lang').appendChild(o);
  });
  $('lang').value = lang;
  $('lang').addEventListener('change', function () {
    lang = $('lang').value;
    saved(lang);
    render();
  });
  render();
})();

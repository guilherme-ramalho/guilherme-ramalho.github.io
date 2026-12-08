// Nido home page: language (same choice and menu as the pairing link page) and store link tracking.
// The page is complete in English without this script.
(function () {
  'use strict';
  var NAMES = window.NIDO_TEXTS; // codes, language names, shared texts (i18n.js)
  var HOME = window.NIDO_HOME_TEXTS; // this page's texts (home-texts.js)
  if (!NAMES || !HOME) return;

  function text(lang, key) {
    var own = HOME[lang] && HOME[lang][key];
    var shared = NAMES.texts[lang] && NAMES.texts[lang][key];
    return own || shared || HOME.en[key] || NAMES.texts.en[key] || '';
  }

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
      if (HOME[base]) return base;
    }
    return 'en';
  }

  // Campaign tag: a link like .../nido/?ct=tiktok passes "tiktok" on to both stores (App Store Connect's
  // campaign, Google Play's utm_source), so it shows up in each store's install sources.
  var ct = 'website';
  var m = /[?&]ct=([a-z0-9_-]{1,40})(?:&|$)/i.exec(window.location.search);
  if (m) ct = m[1].toLowerCase();
  var stores = {
    apple: 'https://apps.apple.com/app/apple-store/id6842879474?pt=129696627&ct=' + ct + '&mt=8',
    google: 'https://play.google.com/store/apps/details?id=com.guilhermeramalho.nido&referrer=utm_source%3D' + ct
  };
  Array.prototype.forEach.call(document.querySelectorAll('a.store'), function (a) {
    a.href = stores[a.getAttribute('data-store')];
  });

  var lang = saved();
  if (!HOME[lang]) lang = browserLang();
  var select = document.getElementById('lang');

  function render() {
    document.documentElement.lang = lang === 'zh' ? 'zh-Hans' : lang === 'pt' ? 'pt-BR' : lang;
    document.title = text(lang, 'meta.title');
    var desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', text(lang, 'meta.desc'));
    Array.prototype.forEach.call(document.querySelectorAll('[data-t]'), function (el) {
      el.textContent = text(lang, el.getAttribute('data-t'));
    });
    Array.prototype.forEach.call(document.querySelectorAll('[data-alt]'), function (el) {
      el.alt = text(lang, el.getAttribute('data-alt'));
    });
    Array.prototype.forEach.call(document.querySelectorAll('img[data-shot]'), function (img) {
      var src = 'img/shots/' + lang + '/' + img.getAttribute('data-shot') + '.webp';
      if (img.getAttribute('src') !== src) img.setAttribute('src', src);
    });
  }

  select.textContent = '';
  NAMES.codes.forEach(function (c) {
    if (!HOME[c]) return;
    var o = document.createElement('option');
    o.value = c;
    o.lang = c;
    o.textContent = NAMES.names[c];
    select.appendChild(o);
  });
  select.value = lang;
  select.addEventListener('change', function () {
    lang = select.value;
    saved(lang);
    render();
  });
  if (lang !== 'en') render();
})();

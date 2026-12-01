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

  var ua = navigator.userAgent || '';
  var isAndroid = /Android/i.test(ua);
  var pairing = readPairing();

  if (pairing) {
    $('title').textContent = 'You’re invited to watch the ' + pairing.name + ' camera';
    $('open').href = cfg.scheme + '://join' + window.location.hash;
    $('open').hidden = false;
    var port = Number(pairing.w);
    if (isPrivateIPv4(pairing.host) && Number.isInteger(port) && port > 0 && port < 65536) {
      $('browser').href = 'http://' + pairing.host + (port === 80 ? '' : ':' + port) + '/';
      $('browser').hidden = false;
    }
  } else {
    $('title').textContent = 'Scan the code on the camera phone';
    $('intro').textContent = 'This page opens from the QR code on a phone running Nido as a camera.';
  }

  var store = isAndroid ? cfg.playStore : cfg.appStore;
  if (store) {
    $('get').href = store;
    $('get').textContent = isAndroid ? 'Get Nido on Google Play' : 'Get Nido from the App Store';
    $('get').hidden = false;
  } else {
    $('soon').textContent = cfg.notInStore;
    $('soon').hidden = false;
  }
})();

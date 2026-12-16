/* Teachers' area gate.
   The teachers content is not present in this file as readable text. It is XOR-encrypted
   under a key derived from the passphrase by iterated SHA-256, and is only reconstructed
   in memory once the correct passphrase is entered. No network call, no storage. */
(function () {
"use strict";

var SALT = '475085ac8d1fcca2';
var ROUNDS = 50000;
var VERIFY = '8706bda01c30915b3a2c91cdc720d022';
var PAYLOAD = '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';

/* ---------------------------------------------------------------- sha-256 */
var K = [
  0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
  0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
  0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
  0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
  0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
  0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
  0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
  0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2
];

function rotr(x, n) { return (x >>> n) | (x << (32 - n)); }

function sha256(bytes) {
  var H = [0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a,
           0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19];
  var len = bytes.length, msg = bytes.slice(0), i, j;
  msg.push(0x80);
  while (msg.length % 64 !== 56) msg.push(0);
  var bits = len * 8;
  var hi = Math.floor(bits / 4294967296), lo = bits >>> 0;
  msg.push((hi >>> 24) & 255, (hi >>> 16) & 255, (hi >>> 8) & 255, hi & 255);
  msg.push((lo >>> 24) & 255, (lo >>> 16) & 255, (lo >>> 8) & 255, lo & 255);

  var w = new Array(64);
  for (i = 0; i < msg.length; i += 64) {
    for (j = 0; j < 16; j++) {
      w[j] = (msg[i + j * 4] << 24) | (msg[i + j * 4 + 1] << 16) |
             (msg[i + j * 4 + 2] << 8) | msg[i + j * 4 + 3];
    }
    for (j = 16; j < 64; j++) {
      var s0 = rotr(w[j - 15], 7) ^ rotr(w[j - 15], 18) ^ (w[j - 15] >>> 3);
      var s1 = rotr(w[j - 2], 17) ^ rotr(w[j - 2], 19) ^ (w[j - 2] >>> 10);
      w[j] = (w[j - 16] + s0 + w[j - 7] + s1) | 0;
    }
    var a = H[0], b = H[1], c = H[2], d = H[3], e = H[4], f = H[5], g = H[6], h = H[7];
    for (j = 0; j < 64; j++) {
      var S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
      var ch = (e & f) ^ (~e & g);
      var t1 = (h + S1 + ch + K[j] + w[j]) | 0;
      var S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
      var maj = (a & b) ^ (a & c) ^ (b & c);
      var t2 = (S0 + maj) | 0;
      h = g; g = f; f = e; e = (d + t1) | 0;
      d = c; c = b; b = a; a = (t1 + t2) | 0;
    }
    H[0] = (H[0] + a) | 0; H[1] = (H[1] + b) | 0; H[2] = (H[2] + c) | 0; H[3] = (H[3] + d) | 0;
    H[4] = (H[4] + e) | 0; H[5] = (H[5] + f) | 0; H[6] = (H[6] + g) | 0; H[7] = (H[7] + h) | 0;
  }
  var out = [];
  for (i = 0; i < 8; i++) {
    out.push((H[i] >>> 24) & 255, (H[i] >>> 16) & 255, (H[i] >>> 8) & 255, H[i] & 255);
  }
  return out;
}

/* ---------------------------------------------------------------- encoding */
function utf8Bytes(str) {
  var out = [], i, c;
  for (i = 0; i < str.length; i++) {
    c = str.charCodeAt(i);
    if (c < 0x80) out.push(c);
    else if (c < 0x800) out.push(0xc0 | (c >> 6), 0x80 | (c & 63));
    else if (c >= 0xd800 && c <= 0xdbff && i + 1 < str.length) {
      var c2 = str.charCodeAt(++i);
      c = 0x10000 + ((c - 0xd800) << 10) + (c2 - 0xdc00);
      out.push(0xf0 | (c >> 18), 0x80 | ((c >> 12) & 63), 0x80 | ((c >> 6) & 63), 0x80 | (c & 63));
    } else out.push(0xe0 | (c >> 12), 0x80 | ((c >> 6) & 63), 0x80 | (c & 63));
  }
  return out;
}

function utf8String(bytes) {
  var out = '', i = 0, c, c2, c3, c4, cp;
  while (i < bytes.length) {
    c = bytes[i++];
    if (c < 0x80) out += String.fromCharCode(c);
    else if (c < 0xe0) { c2 = bytes[i++]; out += String.fromCharCode(((c & 31) << 6) | (c2 & 63)); }
    else if (c < 0xf0) {
      c2 = bytes[i++]; c3 = bytes[i++];
      out += String.fromCharCode(((c & 15) << 12) | ((c2 & 63) << 6) | (c3 & 63));
    } else {
      c2 = bytes[i++]; c3 = bytes[i++]; c4 = bytes[i++];
      cp = (((c & 7) << 18) | ((c2 & 63) << 12) | ((c3 & 63) << 6) | (c4 & 63)) - 0x10000;
      out += String.fromCharCode(0xd800 + (cp >> 10), 0xdc00 + (cp & 1023));
    }
  }
  return out;
}

var B64 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
function b64Bytes(str) {
  var out = [], buf = 0, bits = 0, i, v;
  for (i = 0; i < str.length; i++) {
    v = B64.indexOf(str.charAt(i));
    if (v < 0) continue;
    buf = (buf << 6) | v; bits += 6;
    if (bits >= 8) { bits -= 8; out.push((buf >> bits) & 255); }
  }
  return out;
}

function hex(bytes) {
  var s = '', i;
  for (i = 0; i < bytes.length; i++) s += (bytes[i] < 16 ? '0' : '') + bytes[i].toString(16);
  return s;
}

/* ---------------------------------------------------------------- gate */
function derive(pass) {
  var k = sha256(utf8Bytes(SALT + pass)), i;
  for (i = 0; i < ROUNDS; i++) k = sha256(k);
  return k;
}

function unlock(pass) {
  var k = derive(pass);
  if (hex(sha256(k.concat(utf8Bytes(':check')))).slice(0, 32) !== VERIFY) return null;
  var data = b64Bytes(PAYLOAD), out = new Array(data.length), block = null, i;
  for (i = 0; i < data.length; i++) {
    if (i % 32 === 0) block = sha256(k.concat(utf8Bytes(':' + (i / 32))));
    out[i] = data[i] ^ block[i % 32];
  }
  return utf8String(out);
}

function init() {
  var form = document.getElementById('gate-form');
  if (!form) return;
  var input = document.getElementById('gate-pass');
  var err = document.getElementById('gate-error');
  var btn = document.getElementById('gate-submit');
  var host = document.getElementById('teachers-content');

  function fail(msg) {
    err.textContent = msg;
    input.setAttribute('aria-invalid', 'true');
    btn.disabled = false;
    btn.textContent = 'Unlock';
    input.focus();
  }

  input.oninput = function () {
    err.textContent = '';
    input.removeAttribute('aria-invalid');
  };

  form.onsubmit = function (e) {
    if (e && e.preventDefault) e.preventDefault();
    var pass = input.value.trim().toLowerCase();
    if (!pass) { fail('Enter the passphrase to continue.'); return false; }
    btn.disabled = true;
    btn.textContent = 'Checking\u2026';
    err.textContent = '';
    /* let the button repaint before the key derivation blocks the thread */
    setTimeout(function () {
      var html;
      try { html = unlock(pass); } catch (ex) { html = null; }
      if (html === null) { fail('That passphrase is not correct.'); return; }
      var gate = document.getElementById('gate');
      if (gate && gate.parentNode) gate.parentNode.removeChild(gate);
      host.innerHTML = html;
      host.removeAttribute('hidden');
      var h = host.querySelector('h2');
      if (h) { h.setAttribute('tabindex', '-1'); h.focus(); }
      var live = document.getElementById('gate-live');
      if (live) live.textContent = 'Teachers\u2019 area unlocked.';
    }, 30);
    return false;
  };
}

if (document.readyState === 'loading' && window.addEventListener) {
  window.addEventListener('DOMContentLoaded', init, false);
} else {
  init();
}
}());

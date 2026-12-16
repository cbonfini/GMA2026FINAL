/* Teachers' area gate.
   The teachers content is not present in this file as readable text. It is XOR-encrypted
   under a key derived from the passphrase by iterated SHA-256, and is only reconstructed
   in memory once the correct passphrase is entered. No network call, no storage. */
(function () {
"use strict";

var SALT = '7a0dbfbf942cf73b';
var ROUNDS = 50000;
var VERIFY = 'c9a75c94a5224ec27e69c7826017e108';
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

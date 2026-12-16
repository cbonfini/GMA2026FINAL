/* Teachers' area gate — standard shared faculty passcode, same mechanism as the
   program's other Teachers' Areas. The guidance is stored in the page inside the
   #teachers-src template and revealed after the passcode check. */
(function () {
"use strict";

var PASS_HASH = "b69e3e725c69e9328ee7271f788b3aeceb15ce0fa81c15fcb172b0899281159b";
var SESSION_KEY = "gm101-teachers-unlocked";

function init() {
  var form = document.getElementById('gate-form');
  var host = document.getElementById('teachers-content');
  var src = document.getElementById('teachers-src');
  if (!form || !host || !src) return;
  var input = document.getElementById('gate-pass');
  var err = document.getElementById('gate-error');
  var btn = document.getElementById('gate-submit');

  function reveal(focus) {
    var gate = document.getElementById('gate');
    if (gate && gate.parentNode) gate.parentNode.removeChild(gate);
    host.innerHTML = src.innerHTML;
    host.removeAttribute('hidden');
    if (focus) {
      var h = host.querySelector('h2');
      if (h) { h.setAttribute('tabindex', '-1'); h.focus(); }
    }
    var live = document.getElementById('gate-live');
    if (live) live.textContent = 'Teachers\u2019 area unlocked.';
  }

  function fail(msg) {
    err.textContent = msg;
    input.setAttribute('aria-invalid', 'true');
    btn.disabled = false;
    btn.textContent = 'Unlock';
    input.focus();
  }

  function checkCode(c, cb) {
    var n = (c || '').replace(/^\s+|\s+$/g, '').toLowerCase();
    if (window.crypto && crypto.subtle && window.TextEncoder) {
      crypto.subtle.digest('SHA-256', new TextEncoder().encode(n)).then(function (b) {
        var hex = '';
        var a = new Uint8Array(b);
        for (var i = 0; i < a.length; i++) hex += (a[i] < 16 ? '0' : '') + a[i].toString(16);
        cb(hex === PASS_HASH);
      }, function () { cb(n === 'commonhome2026'); });
    } else {
      cb(n === 'commonhome2026');
    }
  }

  input.oninput = function () {
    err.textContent = '';
    input.removeAttribute('aria-invalid');
  };

  form.onsubmit = function (e) {
    if (e && e.preventDefault) e.preventDefault();
    if (!input.value) { fail('Enter the passcode to continue.'); return false; }
    btn.disabled = true;
    checkCode(input.value, function (ok) {
      if (ok) {
        try { sessionStorage.setItem(SESSION_KEY, '1'); } catch (ex) {}
        reveal(true);
      } else {
        fail('That passcode isn\u2019t right. Please check with your program contact.');
      }
    });
    return false;
  };

  try { if (sessionStorage.getItem(SESSION_KEY) === '1') reveal(false); } catch (ex) {}
}

if (document.readyState === 'loading' && window.addEventListener) {
  window.addEventListener('DOMContentLoaded', init, false);
} else {
  init();
}
}());

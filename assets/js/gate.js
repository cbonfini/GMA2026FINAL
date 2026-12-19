/* Mother Cabrini Global Migration Academy — faculty access gate (Modules 2–14).
   Client-side passcode barrier. Module 1 remains open to everyone. */
(function () {
  'use strict';
  var HASH = '12980890ec43a677c301e6735749ebaf94fec6905e971affb7f71651d08d96d6';
  var DJB2 = 2922070017;
  var KEY = 'gma101-access';

  try { if (window.localStorage && localStorage.getItem(KEY) === 'granted') return; }
  catch (e) { return; /* storage blocked (e.g. privacy mode quirk): fail open rather than brick the page */ }

  var style = document.createElement('style');
  style.id = 'gma-gate-style';
  style.textContent = 'html{visibility:hidden !important}';
  (document.head || document.documentElement).appendChild(style);

  function djb2(t) { var h = 5381; for (var i = 0; i < t.length; i++) { h = ((h * 33) ^ t.charCodeAt(i)) >>> 0; } return h; }

  function sha256hex(t) {
    if (!(window.crypto && crypto.subtle && window.TextEncoder)) return Promise.resolve(null);
    return crypto.subtle.digest('SHA-256', new TextEncoder().encode(t)).then(function (buf) {
      var a = new Uint8Array(buf), s = '';
      for (var i = 0; i < a.length; i++) { s += ('0' + a[i].toString(16)).slice(-2); }
      return s;
    }).catch(function () { return null; });
  }

  function unlock() {
    try { localStorage.setItem(KEY, 'granted'); } catch (e) {}
    var g = document.getElementById('gma-gate'); if (g) g.remove();
    var s = document.getElementById('gma-gate-style'); if (s) s.remove();
  }

  var SCRIPT_SRC = (document.currentScript && document.currentScript.src) || '';
  function depthPrefix() {
    // derive the site root from this script's own src, so the gate works at any folder depth
    var m = SCRIPT_SRC.match(/^(.*?)assets\/js\/gate\.js/);
    return m ? m[1] : '../';
  }

  function build() {
    if (document.getElementById('gma-gate')) return;
    var p = depthPrefix();
    var g = document.createElement('div');
    g.id = 'gma-gate';
    g.setAttribute('role', 'dialog');
    g.setAttribute('aria-modal', 'true');
    g.setAttribute('aria-label', 'Faculty access');
    g.style.cssText = 'position:fixed;inset:0;z-index:2147483647;background:#073F64;display:flex;align-items:center;justify-content:center;padding:20px;visibility:visible';
    g.innerHTML =
      '<div style="background:#fff;border-radius:16px;max-width:430px;width:100%;padding:34px 34px 28px;font-family:Inter,Arial,sans-serif;color:#33332E;box-shadow:0 30px 80px rgba(0,0,0,.35)">' +
      '<img src="' + p + 'assets/img/RMCH_Primary_Horizontal_Color_web.png" alt="Refugees &amp; Migrants in Our Common Home" style="height:44px;margin-bottom:16px">' +
      '<h1 style="font-family:Montserrat,Arial,sans-serif;font-size:1.25rem;margin:0 0 6px;color:#073F64">Course access</h1>' +
      '<p style="margin:0 0 16px;font-size:.92rem;color:#55524B;line-height:1.5">Mother Cabrini Global Migration Academy curriculum materials are for participating faculty and their classes. Enter the course passcode to continue.</p>' +
      '<form id="gma-gate-form" style="display:flex;gap:8px">' +
      '<input id="gma-gate-input" type="password" autocomplete="off" aria-label="Course passcode" placeholder="Passcode" style="flex:1;font:inherit;font-size:.95rem;padding:10px 14px;border:1.5px solid #D8D3C7;border-radius:10px;min-width:0">' +
      '<button type="submit" style="font:inherit;font-weight:700;font-size:.92rem;background:#1D6E9E;color:#fff;border:none;border-radius:10px;padding:10px 20px;cursor:pointer">Unlock</button>' +
      '</form>' +
      '<p id="gma-gate-err" style="margin:10px 0 0;font-size:.85rem;color:#B3261E;display:none">That passcode isn&rsquo;t right &mdash; check with the course team.</p>' +
      '<p style="margin:14px 0 0;font-size:.88rem;color:#33332E;background:#FFF8E8;border:1px solid #F1DFAE;border-radius:10px;padding:10px 14px">Don&rsquo;t have the passcode? <a href="https://villanova.az1.qualtrics.com/jfe/form/SV_5yvqyXNXeb7opx4" target="_blank" rel="noopener" style="color:#8A5C00;font-weight:700">Register to use this curriculum &rarr;</a></p>' +
      '<p style="margin:14px 0 0;font-size:.84rem;color:#55524B;border-top:1px solid #EFEBE2;padding-top:14px"><a href="' + p + 'modules/module-01.html" style="color:#1D6E9E">Module 1 is open to everyone &rarr;</a><br>' +
      '<a href="' + p + 'index.html" style="color:#55524B">&larr; Back to the course home</a><br>' +
      'For help or technical assistance, please reach out to <a href="mailto:globalmigration@villanova.edu" style="color:#1D6E9E">globalmigration@villanova.edu</a></p>' +
      '</div>';
    document.body.appendChild(g);
    var input = document.getElementById('gma-gate-input');
    var err = document.getElementById('gma-gate-err');
    document.getElementById('gma-gate-form').addEventListener('submit', function (ev) {
      ev.preventDefault();
      var v = input.value.trim();
      if (!v) return;
      sha256hex(v).then(function (hex) {
        var ok = hex ? (hex === HASH) : (djb2(v) === DJB2);
        if (ok) { unlock(); }
        else { err.style.display = 'block'; input.select(); }
      });
    });
    setTimeout(function () { try { input.focus(); } catch (e) {} }, 50);
  }

  if (document.body) build();
  else document.addEventListener('DOMContentLoaded', build);
})();

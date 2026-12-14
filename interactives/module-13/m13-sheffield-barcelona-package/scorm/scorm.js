/* SCORM 1.2 wrapper — completion only, no score reported. */
var RMCH_SCORM = (function () {
  "use strict";

  var api = null, initialised = false, finished = false;

  function findAPI(win) {
    var tries = 0;
    while (win && !win.API && win.parent && win.parent !== win && tries < 500) {
      tries++;
      win = win.parent;
    }
    return win ? win.API || null : null;
  }

  function locate() {
    var found = findAPI(window);
    if (!found && window.opener) found = findAPI(window.opener);
    return found;
  }

  function set(key, value) {
    if (!api) return false;
    return api.LMSSetValue(key, value) === 'true';
  }

  function init() {
    if (initialised) return true;
    api = locate();
    if (!api) return false;
    if (api.LMSInitialize('') !== 'true') return false;
    initialised = true;
    var status = api.LMSGetValue('cmi.core.lesson_status');
    if (!status || status === 'not attempted' || status === '') {
      set('cmi.core.lesson_status', 'incomplete');
    }
    set('cmi.core.session_time', '00:00:00');
    api.LMSCommit('');
    return true;
  }

  function finish() {
    if (!initialised || finished) return;
    finished = true;
    set('cmi.core.lesson_status', 'completed');
    api.LMSCommit('');
  }

  function terminate() {
    if (!initialised) return;
    api.LMSCommit('');
    api.LMSFinish('');
    initialised = false;
  }

  if (window.addEventListener) {
    window.addEventListener('load', init, false);
    window.addEventListener('unload', terminate, false);
    window.addEventListener('pagehide', terminate, false);
  }

  return { init: init, finish: finish, terminate: terminate };
}());

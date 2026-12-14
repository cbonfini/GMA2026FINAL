/* SCORM 1.2 wrapper — completion only. No score, no mastery score.
   Exposes window.RMCH_SCORM.finish(), called once by the simulation when the
   learner reaches the practice review. Safe to load outside an LMS. */
(function () {
  "use strict";

  var api = null, initialized = false, finished = false;

  function findAPI(win) {
    var tries = 0;
    while (win && !win.API && win.parent && win.parent !== win && tries < 12) {
      tries++;
      win = win.parent;
    }
    return win ? win.API || null : null;
  }

  function getAPI() {
    var found = findAPI(window);
    if (!found && window.opener) { found = findAPI(window.opener); }
    return found;
  }

  function init() {
    try {
      api = getAPI();
      if (!api) { return false; }
      initialized = (api.LMSInitialize("") + "") === "true";
      if (initialized) {
        var status = api.LMSGetValue("cmi.core.lesson_status");
        if (!status || status === "not attempted" || status === "") {
          api.LMSSetValue("cmi.core.lesson_status", "incomplete");
          api.LMSCommit("");
        }
      }
      return initialized;
    } catch (e) { return false; }
  }

  function finish() {
    if (!initialized || finished) { return; }
    try {
      api.LMSSetValue("cmi.core.lesson_status", "completed");
      api.LMSSetValue("cmi.core.exit", "");
      api.LMSCommit("");
      finished = true;
    } catch (e) { /* no-op */ }
  }

  function terminate() {
    if (!initialized) { return; }
    try {
      if (!finished) { api.LMSSetValue("cmi.core.exit", "suspend"); api.LMSCommit(""); }
      api.LMSFinish("");
    } catch (e) { /* no-op */ }
    initialized = false;
  }

  window.RMCH_SCORM = { finish: finish, terminate: terminate };

  init();
  if (window.addEventListener) {
    window.addEventListener("beforeunload", terminate, false);
    window.addEventListener("pagehide", terminate, false);
  }
})();

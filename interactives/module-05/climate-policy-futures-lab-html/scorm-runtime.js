(function () {
  "use strict";
  var api = null;
  var initialized = false;
  var finished = false;

  function findApi(win) {
    var attempts = 0;
    while (win && attempts < 500) {
      try { if (win.API) return win.API; } catch (_) {}
      if (win.parent === win) break;
      win = win.parent;
      attempts += 1;
    }
    try { if (window.opener) return findApi(window.opener); } catch (_) {}
    return null;
  }

  function call(method, args) {
    try { return api && typeof api[method] === "function" ? api[method].apply(api, args || []) : null; }
    catch (_) { return null; }
  }

  function initialize() {
    api = findApi(window);
    if (!api) return false;
    initialized = call("LMSInitialize", [""]) === "true";
    if (!initialized) return false;
    var status = call("LMSGetValue", ["cmi.core.lesson_status"]);
    if (!status || status === "not attempted") call("LMSSetValue", ["cmi.core.lesson_status", "incomplete"]);
    call("LMSCommit", [""]);
    return true;
  }

  function complete(detail) {
    if (!initialized) initialize();
    if (!initialized) return;
    call("LMSSetValue", ["cmi.core.lesson_status", "completed"]);
    call("LMSSetValue", ["cmi.core.score.min", "0"]);
    call("LMSSetValue", ["cmi.core.score.max", "100"]);
    call("LMSSetValue", ["cmi.core.score.raw", "100"]);
    if (detail) call("LMSSetValue", ["cmi.suspend_data", JSON.stringify(detail).slice(0, 4096)]);
    call("LMSCommit", [""]);
  }

  function finish() {
    if (!initialized || finished) return;
    call("LMSCommit", [""]);
    call("LMSFinish", [""]);
    finished = true;
  }

  document.addEventListener("DOMContentLoaded", function () {
    initialize();
    var button = document.getElementById("complete");
    if (button) button.addEventListener("click", function () {
      var projection = document.getElementById("projection");
      complete({ module: 5, activity: "policy-futures-lab", projection: Number(projection && projection.textContent) || null });
    });
  });
  window.addEventListener("pagehide", finish);
  window.addEventListener("beforeunload", finish);
})();

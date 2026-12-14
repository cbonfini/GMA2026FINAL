/* ------------------------------------------------------------------
   SCORM 1.2 run-time wrapper.

   Reports two things to the LMS:
     - cmi.core.lesson_status  ("incomplete" -> "completed")
     - cmi.core.score.raw      (0-100, from the four sorting items)

   Also stores a compact resume record in cmi.suspend_data so a learner
   who leaves part-way through does not have to start again.

   If no LMS API is present (opened as a plain web page, or previewed
   outside a course), every method becomes a no-op and the activity
   behaves exactly as it does standalone. Nothing here is required for
   the activity to work.
   ------------------------------------------------------------------ */
window.SCORM = (function () {
  "use strict";

  var api = null;
  var live = false;
  var startedAt = new Date();
  var finished = false;
  var lockedComplete = false; // true if the LMS already had a final status

  /* ---------- locate the API ---------- */

  /* Reading a property off a cross-origin window throws a SecurityError.
     That happens whenever this page is framed by a different origin — an
     LMS preview pane, a course-page embed, a plain iframe on a website.
     Every hop is therefore guarded individually: a blocked frame just ends
     the search instead of taking the whole activity down with it. */
  function peek(win) {
    try { return win.API || null; } catch (e) { return null; }
  }

  function scan(win) {
    var depth = 0;
    while (win && depth < 500) {
      var found = peek(win);
      if (found) return found;
      var up;
      try { up = win.parent; } catch (e) { return null; }
      if (!up || up === win) return null;
      win = up;
      depth++;
    }
    return null;
  }

  function find() {
    var found = null;
    try { found = scan(window); } catch (e) { found = null; }
    if (!found) {
      try { if (window.opener) found = scan(window.opener); } catch (e) { /* blocked */ }
    }
    if (!found) {
      try { if (window.top && window.top.opener) found = scan(window.top.opener); } catch (e) { /* blocked */ }
    }
    return found;
  }

  /* ---------- primitives ---------- */

  function get(key) {
    if (!live) return "";
    try {
      var v = api.LMSGetValue(key);
      return v === null || v === undefined ? "" : String(v);
    } catch (e) { live = false; return ""; }
  }

  function set(key, val) {
    if (!live) return false;
    try { return api.LMSSetValue(key, String(val)) === "true"; }
    catch (e) { live = false; return false; }
  }

  function commit() {
    if (!live) return false;
    try { return api.LMSCommit("") === "true"; }
    catch (e) { live = false; return false; }
  }

  /* ---------- session time, HHHH:MM:SS.SS ---------- */

  function sessionTime() {
    var ms = new Date().getTime() - startedAt.getTime();
    var s = Math.floor(ms / 1000);
    var h = Math.floor(s / 3600);
    var m = Math.floor((s % 3600) / 60);
    var sec = s % 60;
    var cs = Math.floor((ms % 1000) / 10);
    function p(n, w) { n = String(n); while (n.length < w) n = "0" + n; return n; }
    return p(h, 4) + ":" + p(m, 2) + ":" + p(sec, 2) + "." + p(cs, 2);
  }

  /* ---------- public ---------- */

  var self = {

    available: function () { return live; },

    /* Returns the resume record the LMS held, or null. */
    init: function () {
      try { api = find(); } catch (e) { api = null; }
      if (!api) return null;

      try {
        if (api.LMSInitialize("") !== "true") {
          var err = api.LMSGetLastError();
          // 101 = general exception; some LMSs return false when already initialised
          if (err !== "0" && err !== "101") return null;
        }
      } catch (e) { api = null; return null; }
      live = true;

      var status = get("cmi.core.lesson_status");
      if (status === "not attempted" || status === "" || status === "browsed") {
        set("cmi.core.lesson_status", "incomplete");
      } else if (status === "completed" || status === "passed" || status === "failed") {
        lockedComplete = true;
      }

      // A numeric grade needs a declared range in SCORM 1.2.
      set("cmi.core.score.min", "0");
      set("cmi.core.score.max", "100");
      commit();

      var raw = get("cmi.suspend_data");
      var resume = null;
      if (raw) {
        try { resume = JSON.parse(raw); } catch (e) { resume = null; }
      }
      if (resume && typeof resume !== "object") resume = null;
      return resume;
    },

    /* Compact resume record. Kept well under the 4096-character
       ceiling SCORM 1.2 puts on cmi.suspend_data. */
    save: function (state) {
      if (!live) return;
      var packed = JSON.stringify(state);
      if (packed.length > 4000) return; // never risk a truncated write
      set("cmi.suspend_data", packed);
      set("cmi.core.lesson_location", String(state.at || 0));
      commit();
    },

    /* raw is 0-100. */
    score: function (raw) {
      if (!live) return;
      set("cmi.core.score.raw", String(Math.round(raw)));
      commit();
    },

    complete: function () {
      if (!live || lockedComplete) return;
      set("cmi.core.lesson_status", "completed");
      lockedComplete = true;
      commit();
    },

    finish: function (suspending) {
      if (!live || finished) return;
      finished = true;
      set("cmi.core.session_time", sessionTime());
      set("cmi.core.exit", suspending && !lockedComplete ? "suspend" : "");
      commit();
      try { api.LMSFinish(""); } catch (e) { /* session already torn down */ }
      live = false;
    }
  };

  /* Close the session cleanly however the learner leaves. */
  function bye() { try { self.finish(true); } catch (e) { /* never block unload */ } }
  window.addEventListener("pagehide", bye);
  window.addEventListener("beforeunload", bye);
  window.addEventListener("unload", bye);

  return self;
})();

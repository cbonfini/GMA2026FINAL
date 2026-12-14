#!/usr/bin/env python3
"""Assemble the four build targets for 'Supporting Andrés' from one source set:
standalone index.html, embeddable module/index.html, SCORM 1.2 package, PDF kit."""

import base64, os, shutil, zipfile

SRC = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.join(os.path.dirname(SRC), "build", "supporting-andres")
DL = os.path.join(ROOT, "downloads")

read = lambda p: open(os.path.join(SRC, p), encoding="utf-8").read()

CSS = read("styles.css")
SIMJS = read("sim.js")
SCORMJS = read("scorm.js")
LOGO = read("logo.svg").strip()
HERO = read("hero-art.svg").strip()
SIMBODY = read("sim-body.html").replace("{{LOGO}}", LOGO)
LANDING = read("landing.html").replace("{{HERO_ART}}", HERO)
TEACHERS = read("teachers-body.html")

# --- teachers' area access gate -------------------------------------------
# Client-side only: this keeps the area out of a learner's casual reach, it is
# not security. The passphrase is not stored in plain text, but anyone who
# reads the page source can defeat it. Do not put anything confidential here.
GATE_HASH = 1663164417  # djb2-xor of the lowercased passphrase

GATE = """<section class="tzone" style="padding-top:56px"><div class="wrap">
  <p class="eyebrow">For faculty</p>
  <h2 class="section-title">Teachers&rsquo; area</h2>
  <hr class="rule">
  <div class="gate" id="tgate">
    <h2>Enter the access passphrase</h2>
    <p>This area holds the facilitator kit, the debrief map, the session plans and the LMS import instructions. Your program contact has the passphrase.</p>
    <label for="tpw">Access passphrase</label>
    <input type="password" id="tpw" name="tpw" autocomplete="current-password" spellcheck="false"
           aria-describedby="tperr">
    <div class="row">
      <button class="btn" type="button" id="tunlock">Unlock the area</button>
      %s
    </div>
    <p class="err" id="tperr" role="alert"></p>
    <p class="tinynote">Learners do not need this. The simulation and all student-facing materials are open on the overview page.</p>
  </div>
</div></section>
<div id="tcontent" hidden>%s</div>"""

BACK_MAIN = '<button class="btn ghost" type="button" data-view="home">Back to overview</button>'
BACK_MIRROR = '<a class="btn ghost" href="index.html">Back to overview</a>' 

GATE_JS = """
function rmchHash(s){
  var h = 5381, i;
  for (i = 0; i < s.length; i++){ h = ((h * 33) ^ s.charCodeAt(i)) >>> 0; }
  return h;
}
function bindGate(){
  var gate = document.getElementById('tgate');
  if (!gate) { return; }
  var input = document.getElementById('tpw');
  var err = document.getElementById('tperr');
  function attempt(){
    var v = (input.value || '').replace(/^\\s+|\\s+$/g, '').toLowerCase();
    if (rmchHash(v) === %d){
      gate.setAttribute('hidden','hidden');
      var c = document.getElementById('tcontent');
      c.removeAttribute('hidden');
      var h = c.querySelector('h2');
      if (h){ h.setAttribute('tabindex','-1'); h.focus(); }
    } else {
      err.textContent = 'That passphrase is not correct. Check with your program contact.';
      input.value = '';
      input.focus();
    }
  }
  document.getElementById('tunlock').onclick = attempt;
  input.onkeydown = function(e){
    if (e.keyCode === 13 || e.key === 'Enter'){ e.preventDefault(); attempt(); }
  };
}
""" % GATE_HASH


def gated(teachers_html, mirror=False):
    return GATE % (BACK_MIRROR if mirror else BACK_MAIN, teachers_html)


TITLE = "Supporting Andr&eacute;s | A Service-Provider Simulation in Bogot&aacute;"
DESC = ("A choice-based service-provider simulation supporting a Venezuelan family during its first year "
        "in Bogot\u00e1. Five decisions, five integration markers, nothing scored.")
FONTS = '<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800&display=swap" rel="stylesheet">'


def head(title, css_inline=True, css_href=None, extra=""):
    style = "<style>\n%s</style>" % CSS if css_inline else '<link rel="stylesheet" href="%s">' % css_href
    return ('<!DOCTYPE html>\n<html lang="en">\n<head>\n<meta charset="UTF-8">\n'
            '<meta name="viewport" content="width=device-width, initial-scale=1">\n'
            '<meta name="description" content="%s">\n<title>%s</title>\n%s\n%s\n%s</head>\n'
            % (DESC, title, FONTS, style, extra))


ROUTER = """
<script>
function RMCHview(name){
  var views = ['home','simulation','teachers'], i, n;
  /* single-view pages (the teachers mirror) don't host the other views —
     switching would blank the page, so leave it alone */
  if (!document.getElementById('view-' + name)) { return; }
  for (i = 0; i < views.length; i++){
    n = document.getElementById('view-' + views[i]);
    if (n) { n.className = (views[i] === name) ? 'on' : ''; }
  }
  try { window.scrollTo(0,0); } catch(e){}
  if (name === 'teachers'){
    var pw = document.getElementById('tpw');
    var g = document.getElementById('tgate');
    if (pw && g && !g.hasAttribute('hidden')) { try { pw.focus(); } catch(e){} }
  }
  /* replaceState throws on file:// and in sandboxed frames — the switch must not depend on it */
  try {
    history.replaceState(null,'', name === 'home' ? location.pathname + location.search : '#' + name);
  } catch(e){ if (name !== 'home') { location.hash = name; } }
}
document.addEventListener('click', function(e){
  var a = e.target;
  while (a && a !== document && !(a.getAttribute && a.getAttribute('data-view'))) { a = a.parentNode; }
  if (!a || a === document) { return; }
  var target = a.getAttribute('data-view');
  var hash = a.getAttribute('href') || '';
  e.preventDefault();
  RMCHview(target);
  if (target === 'home' && hash.length > 1 && hash.charAt(0) === '#'){
    var el = document.querySelector(hash);
    if (el) { window.setTimeout(function(){ el.scrollIntoView(); }, 40); }
  }
});
window.addEventListener('DOMContentLoaded', function(){
  var h = (location.hash || '').replace('#','');
  RMCHview(h === 'simulation' || h === 'teachers' ? h : 'home');
  bindCopy();
  bindGate();
});
function bindCopy(){
  var c = document.getElementById('copyembed');
  if (!c) { return; }
  c.onclick = function(){
    var t = document.getElementById('embed').textContent;
    try { if (navigator.clipboard) { navigator.clipboard.writeText(t); } } catch(e){}
    c.textContent = 'Copied';
    window.setTimeout(function(){ c.textContent = 'Copy embed code'; }, 1600);
  };
}
GATE_JS_PLACEHOLDER
</script>
""".replace('GATE_JS_PLACEHOLDER', GATE_JS)

def nav(mirror=False):
    """mirror=True → a page that hosts only the teachers view, so links leave the page."""
    if mirror:
        return """<header class="nav"><div class="nav-in">
  <a class="brand" href="index.html">
    %s
    <span><b>Supporting Andr&eacute;s</b><span>Refugees &amp; Migrants in Our Common Home</span></span>
  </a>
  <a class="link" href="index.html#companion">Materials</a>
  <a class="link" href="index.html">Overview</a>
  <a class="btn" href="index.html#simulation">Open the simulation</a>
</div></header>""" % LOGO
    return """<header class="nav"><div class="nav-in">
  <button class="brand" type="button" data-view="home">
    %s
    <span><b>Supporting Andr&eacute;s</b><span>Refugees &amp; Migrants in Our Common Home</span></span>
  </button>
  <a class="link" href="#companion" data-view="home">Materials</a>
  <a class="link" href="#teachers" data-view="teachers">Teachers</a>
  <a class="btn" href="#simulation" data-view="simulation">Open the simulation</a>
</div></header>""" % LOGO

FOOTER_TPL = """<footer><div class="wrap">
  <div class="foot-grid">
    <div><span class="foot-mark">%s</span></div>
    <div>
      <p style="margin:0 0 8px"><b>Supporting Andr&eacute;s &mdash; A Service-Provider Simulation in Bogot&aacute;</b></p>
      <p style="margin:0">A learning module of Refugees &amp; Migrants in Our Common Home. Global Migration 101 &#183; Cities, Communities, and Integration. Free to reproduce for classroom use.</p>
      <p style="margin:14px 0 0">%s</p>
    </div>
  </div>
  <div class="foot-bar">
    <span>Nothing is scored. Responses stay in the browser for the session only.</span>
    <span>migrationandacademia.org</span>
  </div>
</div></footer>"""

FOOT_LINKS_MAIN = ('<a href="#simulation" data-view="simulation">Open the simulation</a> &#183; '
                   '<a href="#teachers" data-view="teachers">Teachers&rsquo; area</a> &#183; '
                   '<a href="#companion" data-view="home">Companion materials</a>')
FOOT_LINKS_MIRROR = ('<a href="index.html#simulation">Open the simulation</a> &#183; '
                     '<a href="index.html">Overview</a> &#183; '
                     '<a href="index.html#companion">Companion materials</a>')


def footer(mirror=False):
    return FOOTER_TPL % (LOGO, FOOT_LINKS_MIRROR if mirror else FOOT_LINKS_MAIN)


def viewbar(title, buttons):
    b = "".join('<button type="button" data-view="%s">%s</button>' % (v, l) for v, l in buttons)
    return '<div class="viewbar"><div class="wrap"><b>%s</b>%s</div></div>' % (title, b)


def dl_links(mode):
    """mode 'inline' → data URIs; mode 'relative' → downloads/ paths."""
    files = {
        "{{DL_FACILITATOR}}": ("supporting-andres-facilitator-guide.pdf", "application/pdf"),
        "{{DL_WORKSHEET}}": ("supporting-andres-student-worksheet.pdf", "application/pdf"),
        "{{DL_QUESTIONS}}": ("supporting-andres-discussion-questions.pdf", "application/pdf"),
        "{{DL_POSTER}}": ("supporting-andres-poster.pdf", "application/pdf"),
        "{{DL_SCORM}}": ("supporting-andres-scorm12.zip", "application/zip"),
    }
    out = {}
    for token, (name, mime) in files.items():
        path = os.path.join(DL, name)
        if mode == "inline" and os.path.exists(path):
            with open(path, "rb") as fh:
                out[token] = "data:%s;base64,%s" % (mime, base64.b64encode(fh.read()).decode("ascii"))
        else:
            out[token] = "downloads/" + name
    return out


def write(path, text):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, "w", encoding="utf-8") as fh:
        fh.write(text)
    return len(text.encode("utf-8"))


# ---------------------------------------------------------------- targets

def build_module(target_dir, scorm=False):
    scripts = '<script src="scorm.js"></script>\n' if scorm else ""
    html = (head("Supporting Andr&eacute;s &mdash; simulation") +
            '<body>\n<a class="skip-link" href="#stage">Skip to the simulation</a>\n' +
            SIMBODY + "\n" + scripts + "<script>\n" + SIMJS + "</script>\n</body>\n</html>\n")
    return write(os.path.join(target_dir, "index.html"), html)


def build_scorm_package():
    d = os.path.join(ROOT, "scorm")
    build_module(d, scorm=True)
    write(os.path.join(d, "scorm.js"), SCORMJS)
    manifest = """<?xml version="1.0" encoding="UTF-8"?>
<manifest identifier="RMCH-SUPPORTING-ANDRES" version="1.2"
  xmlns="http://www.imsproject.org/xsd/imscp_rootv1p1p2"
  xmlns:adlcp="http://www.adlnet.org/xsd/adlcp_rootv1p2"
  xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
  xsi:schemaLocation="http://www.imsproject.org/xsd/imscp_rootv1p1p2 imscp_rootv1p1p2.xsd
                      http://www.imsglobal.org/xsd/imsmd_rootv1p2p1 imsmd_rootv1p2p1.xsd
                      http://www.adlnet.org/xsd/adlcp_rootv1p2 adlcp_rootv1p2.xsd">
  <metadata>
    <schema>ADL SCORM</schema>
    <schemaversion>1.2</schemaversion>
  </metadata>
  <organizations default="RMCH-ORG">
    <organization identifier="RMCH-ORG">
      <title>Supporting Andr\u00e9s \u2014 A Service-Provider Simulation in Bogot\u00e1</title>
      <item identifier="ITEM-1" identifierref="RES-1" isvisible="true">
        <title>Supporting Andr\u00e9s</title>
        <adlcp:masteryscore/>
      </item>
    </organization>
  </organizations>
  <resources>
    <resource identifier="RES-1" type="webcontent" adlcp:scormtype="sco" href="index.html">
      <file href="index.html"/>
      <file href="scorm.js"/>
    </resource>
  </resources>
</manifest>
"""
    write(os.path.join(d, "imsmanifest.xml"), manifest)
    zip_path = os.path.join(DL, "supporting-andres-scorm12.zip")
    with zipfile.ZipFile(zip_path, "w", zipfile.ZIP_DEFLATED) as z:
        for name in ["index.html", "scorm.js", "imsmanifest.xml"]:
            z.write(os.path.join(d, name), name)
    return os.path.getsize(zip_path)


def build_standalone():
    links = dl_links("inline")
    landing, teachers = LANDING, TEACHERS
    for token, url in links.items():
        landing = landing.replace(token, url)
        teachers = teachers.replace(token, url)
    body = ("<body>\n" + nav() + "\n"
            '<div id="view-home" class="on">\n<a class="skip-link" href="#top">Skip to the overview</a>\n'
            + landing + "\n</div>\n"
            '<div id="view-simulation">\n<a class="skip-link" href="#stage">Skip to the simulation</a>\n'
            + viewbar("Supporting Andr&eacute;s &#183; service-provider simulation",
                      [("home", "&larr; Back to overview"), ("teachers", "Teachers&rsquo; area")])
            + "\n" + SIMBODY + "\n</div>\n"
            '<div id="view-teachers">\n'
            + viewbar("Teachers&rsquo; area",
                      [("home", "&larr; Back to overview"), ("simulation", "Open the simulation")])
            + "\n<main>" + gated(teachers) + "</main>\n</div>\n"
            + footer() + "\n<script>\n" + SIMJS + "</script>\n" + ROUTER + "</body>\n</html>\n")
    return write(os.path.join(ROOT, "index.html"), head(TITLE) + body)


def build_teachers_page():
    links = dl_links("relative")
    teachers = TEACHERS
    for token, url in links.items():
        teachers = teachers.replace(token, url)
    html = (head("Teachers&rsquo; area &mdash; Supporting Andr&eacute;s", css_inline=False,
                 css_href="assets/styles.css") +
            '<body>\n<a class="skip-link" href="#tmain">Skip to content</a>\n' + nav(mirror=True) +
            '\n<div id="view-teachers" class="on"><main id="tmain">' + gated(teachers, mirror=True) + "</main></div>\n" +
            footer(mirror=True) + "\n" + ROUTER + "</body>\n</html>\n")
    write(os.path.join(ROOT, "assets", "styles.css"), CSS)
    return write(os.path.join(ROOT, "teachers.html"), html)


if __name__ == "__main__":
    os.makedirs(DL, exist_ok=True)
    m = build_module(os.path.join(ROOT, "module"))
    z = build_scorm_package()
    s = build_standalone()
    t = build_teachers_page()
    print("module/index.html   %8.1f KB" % (m / 1024.0))
    print("scorm zip           %8.1f KB" % (z / 1024.0))
    print("index.html          %8.1f KB" % (s / 1024.0))
    print("teachers.html       %8.1f KB" % (t / 1024.0))

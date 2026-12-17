(function () {
"use strict";

/* ==========================================================
   CONTENT DATA TABLES
   Everything the module says lives here. Swapping the topic
   is mostly a matter of swapping these tables.
   ========================================================== */

var DOMAINS = [
  { id: "home",      label: "Housing and physical mobility",  short: "Housing" },
  { id: "access",    label: "Documentation and service access", short: "Access" },
  { id: "future",    label: "Learning and livelihood",        short: "Future" },
  { id: "health",    label: "Health and disability support",  short: "Health" },
  { id: "belonging", label: "Belonging and positive contact", short: "Belonging" }
];

var MARKER_LABELS = ["Urgent gap", "Unstable", "Taking shape", "Strengthening", "Strong for now"];

var START_MARKERS = { home: 1, access: 1, future: 1, health: 1, belonging: 0 };

var PERSONA = {
  role: "Your role \u00b7 Family support coordinator",
  roleNote: "You partner with Andr\u00e9s, Luc\u00eda and their two children during their first year in Bogot\u00e1",
  facts: [
    ["Family assets", "Phone-repair experience, shared problem-solving and emerging community ties"],
    ["Access needs", "Mobility-accessible routes, buildings, appointments and workplaces"],
    ["Your constraints", "A high caseload, limited flexible funds and partner waitlists"]
  ],
  note: "You will make five service decisions with the family. Unexpected developments will show how provider choices interact with employers, institutions, residents and public systems. There is no perfect route and no pass/fail score.",
  contextLabel: "Bogot\u00e1 context \u00b7 MPI, 2025",
  context: [
    "Colombia hosts nearly 3 million Venezuelans.",
    "A ten-year temporary protection policy enabled nearly 2 million Venezuelans to obtain legal status by early 2025.",
    "Public unease coexists with support for migrants\u2019 access to schools and health care; sustained positive contact can reduce support for exclusion."
  ]
};

var STAGES = [
  {
    chapter: "A place to land in Bogot\u00e1",
    time: "Week 1",
    title: "Help the family secure an accessible place to land",
    prompt: "The family\u2019s savings are limited, and your emergency housing fund can support only one short intervention. One apartment is close to TransMilenio and a clinic; another is cheaper but upstairs. A Venezuelan mutual-aid group can also help search.",
    choices: [
      { label: "Use flexible funds for the transit-accessible apartment",
        tradeoff: "Ask the family whether the higher rent is workable, then cover the deposit gap so Andr\u00e9s can reach schools, work and care.",
        outcome: "Daily routes become manageable, but both the family and your program have less room for another emergency.",
        effect: { home: 1, health: 1, future: 1 },
        barrier: "Accessible, well-connected housing costs more" },
      { label: "Support the lower-rent walk-up with transport assistance",
        tradeoff: "It is available now, but stairs and a long route to transit will require ongoing workarounds.",
        outcome: "Housing is secured quickly. Transport support helps, but it cannot remove the stairs or make every trip manageable.",
        effect: { home: 1, health: -1, future: -1 },
        barrier: "Low-cost housing may exclude people with limited mobility" },
      { label: "Coordinate a temporary host while continuing the search",
        tradeoff: "Partner with a Venezuelan network so the family can wait for a more accessible rental.",
        outcome: "The family gives up privacy for now, but community knowledge uncovers options that formal listings missed.",
        effect: { home: 1, belonging: 1, access: 1 },
        barrier: "New arrivals lack local guarantors and reliable rental information" }
    ],
    developments: [
      { title: "The landlord changes the terms",
        text: "At signing, the landlord asks for another deposit because the family lacks a Colombian guarantor. You bring in a housing advocate, but the negotiation costs time and trust.",
        effect: { home: -1, access: 1 }, barrier: "Unequal rental terms for newcomers", kind: "pressure" },
      { title: "A neighbor becomes a resource",
        text: "A Colombian neighbor connects the family\u2014and your organization\u2014with a parent group that shares school, clinic and accessible-route information.",
        effect: { belonging: 1, access: 1 }, barrier: "", kind: "support" },
      { title: "The building elevator fails",
        text: "Repairs are delayed. Your transport voucher cannot help Andr\u00e9s get down the stairs, revealing the limit of an individual service response.",
        effect: { health: -1, future: -1 }, barrier: "Inaccessible buildings restrict daily participation", kind: "pressure" }
    ]
  },
  {
    chapter: "Status and services",
    time: "Month 1",
    title: "Set priorities without reducing the family to a checklist",
    prompt: "Colombia\u2019s temporary protection policy has enabled many Venezuelans to regularize their status, but records, appointments and immediate income still shape access. The family asks what your organization recommends doing first.",
    choices: [
      { label: "Refer Andr\u00e9s to immediate informal work",
        tradeoff: "Honor the family\u2019s urgent need for cash while warning that documentation appointments may be delayed.",
        outcome: "The first payments stabilize the household, but missing records and irregular work keep formal services out of reach.",
        effect: { future: 2, access: -1, health: -1 },
        barrier: "Urgent income can delay regularization and service access" },
      { label: "Prioritize legal guidance and documentation",
        tradeoff: "Use transport assistance and staff time for records and appointments while helping the family plan for an income gap.",
        outcome: "The family gains a clearer route toward lawful work and services, while short-term finances tighten.",
        effect: { access: 2, future: 1, home: -1 },
        barrier: "Regularization processes require time, records and accessible travel" },
      { label: "Convene a coordinated family intake",
        tradeoff: "Bring documentation, school and health partners together rather than sending the family to separate intake processes.",
        outcome: "Shared information prevents duplicate trips and connects each family member to a different service, though Andr\u00e9s\u2019s care still waits.",
        effect: { access: 1, future: 1, health: -1 },
        barrier: "Fragmented services make families repeat their story and paperwork" }
    ],
    developments: [
      { title: "The appointment portal changes",
        text: "A required step moves online. Your office can provide Wi-Fi, but the site remains difficult to use accessibly and staff cannot bypass it.",
        effect: { access: -1, health: -1 }, barrier: "Digital and disability access barriers", kind: "pressure" },
      { title: "A legal clinic confirms a pathway",
        text: "A university partner reviews the family\u2019s documents and explains what temporary protection can\u2014and cannot\u2014unlock, improving the advice you can offer.",
        effect: { access: 1, health: 1 }, barrier: "", kind: "support" },
      { title: "A record is missing",
        text: "One child\u2019s document cannot be located. You coordinate with a school liaison on an interim route while the family replaces it.",
        effect: { access: -1, belonging: 1 }, barrier: "Missing records delay otherwise available rights", kind: "pressure" }
    ]
  },
  {
    chapter: "Work and dignity",
    time: "Month 3",
    title: "Design a livelihood response around dignity, not placement numbers",
    prompt: "Andr\u00e9s repaired phones in Venezuela. Your program is measured partly by rapid job placements, but many available roles are informal, underpaid or physically inaccessible.",
    choices: [
      { label: "Make the quickest available cash-work referral",
        tradeoff: "Income starts today, but there is no contract and the workstation is difficult to reach.",
        outcome: "Food is covered this week and your program records a placement. The employer saves on wages while Andr\u00e9s carries the risk.",
        effect: { future: 1, home: 1 },
        barrier: "Employers can exploit newcomers\u2019 urgent need for income" },
      { label: "Fund a repair-skills and accessibility plan",
        tradeoff: "Delay full-time earnings while subsidizing training, transport and an adapted workstation.",
        outcome: "The program validates Andr\u00e9s\u2019s experience and accommodates his mobility, but fees and delayed income strain the household and your budget.",
        effect: { future: 2, access: 1, home: -1 },
        barrier: "Training costs and inaccessible workplaces narrow formal options" },
      { label: "Build a mentor-led search for fair employment",
        tradeoff: "Ask a Colombian repair professional to open networks and screen roles for pay and accessibility.",
        outcome: "A trusted introduction improves the quality of leads, but the household absorbs a longer period of uncertainty.",
        effect: { future: 2, belonging: 1, home: -1 },
        barrier: "Newcomers lack trusted local work networks" }
    ],
    developments: [
      { title: "An employer lowers the offer",
        text: "After learning Andr\u00e9s is Venezuelan, the employer offers less than advertised and calls it a favor. Your referral agreement has no enforcement mechanism.",
        effect: { future: -1, health: -1 }, barrier: "Nationality-based wage discrimination", kind: "pressure" },
      { title: "An accessible apprenticeship opens",
        text: "A neighborhood repair shop responds to your outreach with a seated workstation, formal hours and mentorship.",
        effect: { future: 1, access: 1 }, barrier: "", kind: "support" },
      { title: "A customer becomes a connector",
        text: "A Colombian customer values Andr\u00e9s\u2019s repair work and refers him to a shop seeking experienced staff\u2014an opening your formal job board did not identify.",
        effect: { future: 1, belonging: 1 }, barrier: "", kind: "support" }
    ]
  },
  {
    chapter: "School and care",
    time: "Month 6",
    title: "Coordinate rights across services that rarely coordinate themselves",
    prompt: "Most Colombians support Venezuelans\u2019 access to public schools and health care. The children need school places, and Andr\u00e9s needs mobility care\u2014but local services and your team are stretched.",
    choices: [
      { label: "Concentrate staff time on the children\u2019s enrollment",
        tradeoff: "Follow the family\u2019s urgent school priority and schedule Andr\u00e9s\u2019s mobility care for a later case-management cycle.",
        outcome: "The children enter school, but pain and fatigue begin to limit Andr\u00e9s\u2019s work and parenting.",
        effect: { health: -2, future: -1 },
        barrier: "Caregiving and income pressures push disability care aside" },
      { label: "Coordinate school and clinic referrals together",
        tradeoff: "Assign extra case-management time and transport support even though appointments involve long waits.",
        outcome: "The children are enrolled and Andr\u00e9s receives a rehabilitation referral. Coordination still requires several trips and repeated follow-up.",
        effect: { health: 2, access: 1 },
        barrier: "Strained local services create long, costly access routes" },
      { label: "Partner with a disability-led organization",
        tradeoff: "Share responsibility for health coverage, rehabilitation, accommodation and accessible transport navigation.",
        outcome: "A disability advocate makes the system more legible and documents an accommodation request with Andr\u00e9s, not only for him.",
        effect: { health: 2, access: 1, belonging: 1 },
        barrier: "Disability supports and migration services are poorly connected" }
    ],
    developments: [
      { title: "The clinic has stairs at the entrance",
        text: "The listed accessible entrance is locked. Your advance call does not prevent a delay, and Andr\u00e9s misses his appointment slot.",
        effect: { health: -1, access: 1 }, barrier: "Nominally available services remain physically inaccessible", kind: "pressure" },
      { title: "A school relationship fills the gap",
        text: "Another parent offers an accessible ride and helps the family follow up on the referral, adding practical support that your service plan could not supply.",
        effect: { health: 1, belonging: 1 }, barrier: "", kind: "support" },
      { title: "A coverage record is incomplete",
        text: "A partner navigator spots and corrects the family record before the next appointment is lost.",
        effect: { health: 1, access: 1 }, barrier: "Administrative errors interrupt care", kind: "pressure" }
    ]
  },
  {
    chapter: "A place in Bogot\u00e1",
    time: "Month 10",
    title: "Move from delivering services to sharing civic space",
    prompt: "Public unease about jobs, crime and scarce services is real, but it does not erase support for migrants\u2019 dignity. Your organization can fund one community strategy. Sustained contact can shift who gets blamed\u2014and what solutions seem fair.",
    choices: [
      { label: "Fund a Venezuelan-led mutual-support circle",
        tradeoff: "Invest in trusted relationships among people who understand displacement and can exchange practical help.",
        outcome: "Practical advice and mutual support deepen. Your organization follows community leadership, while connections beyond the group still need room to grow.",
        effect: { belonging: 2, health: 1 },
        barrier: "Trusted social bonds are often overlooked as infrastructure" },
      { label: "Co-design a school accessibility project",
        tradeoff: "Support Andr\u00e9s, Luc\u00eda and Colombian parents to improve routes for children and adults with disabilities.",
        outcome: "Repeated work around a shared goal turns recognition into trust across nationality, and the family is seen as a contributor rather than a client.",
        effect: { belonging: 2, access: 1 },
        barrier: "Few spaces create sustained contact across communities" },
      { label: "Share power through a migrant-local service forum",
        tradeoff: "Provide stipends and decision-making roles to migrants and vulnerable Colombians shaping local service priorities.",
        outcome: "The family\u2019s experience becomes civic evidence rather than a case story. Whether officials fund the proposed changes remains open.",
        effect: { belonging: 2, access: 1, future: 1 },
        barrier: "Participation can be invited without sharing decision power" }
    ],
    developments: [
      { title: "A rumor targets Venezuelans",
        text: "A neighborhood message blames migrants for crime. A public statement from your organization has limited reach, but parents who know the family push back from within the community.",
        effect: { belonging: -1, health: -1 }, barrier: "Xenophobic narratives attach old problems to newcomers", kind: "pressure" },
      { title: "The school sustains the contact",
        text: "School leaders continue the monthly parent group after your initial facilitation, bringing Colombian and Venezuelan families together around access and neighborhood safety.",
        effect: { belonging: 1, access: 1 }, barrier: "", kind: "support" },
      { title: "The advisory budget is cut",
        text: "Shrinking humanitarian support pauses the program. Your organization must decide which relationships can continue without paid coordination.",
        effect: { belonging: -1, access: -1 }, barrier: "Shrinking aid and stretched local capacity", kind: "pressure" }
    ]
  }
];

var REVIEW = {
  title: "Service provision shapes a journey\u2014but never controls it.",
  lede: "Your decisions mattered, but they operated within housing markets, transport, institutional rules, funding constraints, family priorities and community relationships.",
  reflection: "Support in one area can unlock others; a setback can also cascade. That is why a completed referral or rapid job placement cannot stand in for integration\u2014or for the family\u2019s own definition of progress.",
  barrierHeading: "The friction was structural and relational",
  takeaway: "Effective service provision is person-centered, disability-responsive and coordinated across systems. It treats newcomers as decision-makers and community contributors, uses relationships as infrastructure, and pairs individual support with advocacy for more accessible institutions."
};

var LIMITS = [
  ["The family and the organization are composites.", "Andr\u00e9s, Luc\u00eda, their children and the service organization are fictional. Bogot\u00e1 is real, and the policy, labor-market, service-access and public-attitude dynamics are grounded in the cited Colombia research."],
  ["One family cannot represent Venezuelan displacement.", "Age, gender, race, Indigenous identity, sexuality, prior status and where a family enters Colombia would each change this journey. Andr\u00e9s is a device for making service decisions visible, not a representative migrant."],
  ["The view is the provider\u2019s, which is a limit in itself.", "You see the case from a coordinator\u2019s desk. The family\u2019s own reasoning, disagreements and priorities are mostly off-screen \u2014 which is exactly the distortion a person-centered practice has to work against."],
  ["Five decisions cannot model a service system.", "Real casework runs on caseload maths, funding cycles, staff turnover and partner politics. The markers move in whole steps here; nothing in the activity is scored, and no route is correct."],
  ["This is not legal, medical or case-management advice.", "Colombian regularization, health coverage and disability provisions change. Verify current requirements with qualified local practitioners before advising anyone."]
];

var SOURCES = "The activity draws on the Mother Cabrini Global Migration Academy course dossier and student guide; RCUSA, Refugee Congress & ECDC, Integration Outcomes for Forcibly Displaced Persons (2022); Strang & Ager, \u201cRefugee Integration: Emerging Trends and Remaining Agendas\u201d (2010); Klarenbeek, \u201cReconceptualising Integration as a Two-Way Process\u201d (2021); Ross, McBrien & Byers, \u201cExpanding Educational Access to Create Self-Sufficiency\u201d (2019); and Banulescu-Bogdan, Mora & Tropp, \u201cWhy Colombians\u2019 Unease about Venezuelan Immigration Has Not Led to New Restrictions\u201d (Migration Policy Institute, 2025).";

/* ==========================================================
   STATE
   ========================================================== */

var S = {
  step: 0,
  stageIndex: 0,
  markers: copy(START_MARKERS),
  pending: null,
  path: [],
  barriers: []
};

/* ==========================================================
   HELPERS
   ========================================================== */

var stage = document.getElementById("stage");
var live = document.getElementById("live");

function copy(o) {
  var n = {}, k;
  for (k in o) { if (Object.prototype.hasOwnProperty.call(o, k)) { n[k] = o[k]; } }
  return n;
}
function el(html) { var d = document.createElement("div"); d.innerHTML = html; return d; }
function esc(s) {
  return String(s).replace(/[&<>"]/g, function (c) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
  });
}
function say(msg) {
  if (!live) { return; }
  live.textContent = "";
  window.setTimeout(function () { live.textContent = msg; }, 60);
}
function clamp(v) { return Math.max(0, Math.min(4, v)); }
function pad2(n) { return n < 10 ? "0" + n : "" + n; }

function applyEffects(current, effA, effB) {
  var next = copy(current), i, eff, k;
  var list = [effA, effB];
  for (i = 0; i < list.length; i++) {
    eff = list[i];
    if (!eff) { continue; }
    for (k in eff) {
      if (Object.prototype.hasOwnProperty.call(eff, k)) { next[k] = clamp(next[k] + eff[k]); }
    }
  }
  return next;
}

function focusEl(selector, resetScroll) {
  window.setTimeout(function () {
    var target = document.querySelector(selector);
    if (!target) { return; }
    if (resetScroll && window.scrollTo) { try { window.scrollTo(0, 0); } catch (e) {} }
    try { target.focus({ preventScroll: !!resetScroll }); } catch (e) { target.focus(); }
  }, 20);
}

function setProgress(key) {
  var items = document.querySelectorAll("#prog li");
  var order = ["s0", "s1", "s2", "s3", "s4", "review"];
  var idx = order.indexOf(key);
  var i, li;
  for (i = 0; i < items.length; i++) {
    li = items[i];
    li.className = "";
    li.removeAttribute("aria-current");
    if (!li.getAttribute("data-base")) { li.setAttribute("data-base", li.textContent); }
    if (idx > -1 && i < idx) {
      li.className = "done";
      li.setAttribute("aria-label", li.getAttribute("data-base") + ", completed");
    } else if (idx > -1 && i === idx) {
      li.setAttribute("aria-current", "step");
      li.setAttribute("aria-label", li.getAttribute("data-base") + ", current step");
    } else {
      li.setAttribute("aria-label", li.getAttribute("data-base") + ", upcoming");
    }
  }
}

function render(html, progKey) {
  stage.innerHTML = "";
  stage.appendChild(el(html));
  setProgress(progKey);
  if (window.scrollTo) { try { window.scrollTo(0, 0); } catch (e) {} }
  stage.focus();
}

/* markers panel — state is carried by text as well as by fill */
function markerPanel(current, previous) {
  var rows = "", i, d, val, prev, move = "";
  for (i = 0; i < DOMAINS.length; i++) {
    d = DOMAINS[i];
    val = current[d.id];
    prev = previous ? previous[d.id] : val;
    move = "";
    if (val > prev) { move = '<span class="mk-move mk-up">\u25b2 Improved this round</span>'; }
    else if (val < prev) { move = '<span class="mk-move mk-down">\u25bc Under pressure this round</span>'; }
    rows += '<div class="mk mk-' + d.id + '">' +
      '<div class="mk-label"><span>' + esc(d.short) + '</span><output>' + esc(MARKER_LABELS[val]) + '</output></div>' +
      '<div class="mk-track" role="img" aria-label="' + esc(d.label) + ': ' + esc(MARKER_LABELS[val]) + ', ' + val + ' of 4">' +
      '<i class="' + (val > 0 ? "filled" : "") + '"></i><i class="' + (val > 1 ? "filled" : "") + '"></i>' +
      '<i class="' + (val > 2 ? "filled" : "") + '"></i><i class="' + (val > 3 ? "filled" : "") + '"></i>' +
      '</div>' + move + '</div>';
  }
  return '<aside class="markers" id="markers" aria-label="The family\u2019s current markers of integration">' +
    '<div class="markers-head"><b>Family markers</b><small>Not a provider score</small></div>' +
    rows + '</aside>';
}

/* ==========================================================
   SCREENS
   ========================================================== */

var SCREENS = [];

/* ---------- 0. case opening ---------- */
SCREENS.push(function () {
  var facts = "", i;
  for (i = 0; i < PERSONA.facts.length; i++) {
    facts += "<div><dt>" + esc(PERSONA.facts[i][0]) + "</dt><dd>" + esc(PERSONA.facts[i][1]) + "</dd></div>";
  }
  var context = "";
  for (i = 0; i < PERSONA.context.length; i++) { context += "<li>" + esc(PERSONA.context[i]) + "</li>"; }

  render(
    '<p class="eyebrow">Bogot\u00e1 \u00b7 Service-provider simulation</p>' +
    '<h1>You support Andr\u00e9s\u2019s family.</h1>' +
    '<hr class="rule">' +
    '<p class="lede">You are a case coordinator at a community-based refugee and newcomer service organization in Bogot\u00e1. Andr\u00e9s has arrived from Venezuela with his wife, Luc\u00eda, and two children, ages 8 and 12. A lower-limb injury makes stairs, long walks and extended standing difficult; he uses a forearm crutch.</p>' +
    '<div class="persona">' +
      '<div class="persona-head"><span class="persona-badge" aria-hidden="true">SP</span>' +
      '<span><strong>' + esc(PERSONA.role) + '</strong><span>' + esc(PERSONA.roleNote) + '</span></span></div>' +
      '<dl class="persona-facts">' + facts + '</dl>' +
      '<div class="context"><p class="lbl">' + esc(PERSONA.contextLabel) + '</p><ul>' + context + '</ul></div>' +
    '</div>' +
    '<div class="card tone-gold"><p class="eyebrow gold" style="margin-bottom:6px">Your goal</p><h3>Work with the family, not on the case</h3>' +
    '<p class="small" style="margin:0">Work with the family to strengthen safety, access and long-term possibilities during their first year\u2014while respecting their choices and navigating limited funds, waitlists and systems you do not control.</p>' +
    '<p class="tiny" style="margin:12px 0 0">' + esc(PERSONA.note) + '</p>' +
    '<p class="tiny" style="margin:8px 0 0">About 4\u20136 minutes. Nothing is scored. Responses stay in this browser for the session only.</p></div>' +
    '<div class="actions"><button class="btn" type="button" id="go">Open the family\u2019s first-year case</button></div>', "");

  document.getElementById("go").onclick = function () { go(1); };
});

/* ---------- 1–5. the five service decisions ---------- */
function makeStageScreen(index) {
  return function () {
    var st = STAGES[index];
    var opts = "", i, c;
    for (i = 0; i < st.choices.length; i++) {
      c = st.choices[i];
      opts += '<button type="button" class="opt" data-choice="' + i + '">' +
        '<span class="letter" aria-hidden="true">' + String.fromCharCode(65 + i) + '</span>' +
        '<span><strong>' + esc(c.label) + '</strong><small>' + esc(c.tradeoff) + '</small></span></button>';
    }

    render(
      '<div class="topline">' +
        '<div><p class="eyebrow" style="margin-bottom:4px">' + esc(st.time) + ' \u00b7 ' + esc(st.chapter) + '</p>' +
        '<p class="tiny" style="margin:0">You are partnering with Andr\u00e9s and his family in Bogot\u00e1</p></div>' +
        '<p class="stagecount"><b>' + pad2(index + 1) + '</b> / ' + pad2(STAGES.length) + ' decisions</p>' +
      '</div>' +
      '<div class="grid">' +
        '<div><h1 id="stage-title">' + esc(st.title) + '</h1>' +
        '<p class="lede">' + esc(st.prompt) + '</p>' +
        '<div id="decision"><div class="opts" id="opts">' + opts + '</div></div></div>' +
        '<div id="mkwrap">' + markerPanel(S.markers, null) + '</div>' +
      '</div>', "s" + index);

    document.getElementById("opts").onclick = function (e) {
      var b = e.target;
      while (b && b !== this && !(b.className && b.className.indexOf("opt") > -1)) { b = b.parentNode; }
      if (!b || b === this) { return; }
      choose(index, parseInt(b.getAttribute("data-choice"), 10));
    };
  };
}

function choose(index, choiceIndex) {
  var st = STAGES[index];
  var choice = st.choices[choiceIndex];
  var development = st.developments[(choiceIndex + index) % 3];
  var next = applyEffects(S.markers, choice.effect, development.effect);
  S.pending = { choice: choice, development: development, nextMarkers: next };

  var last = (index === STAGES.length - 1);
  document.getElementById("decision").innerHTML =
    '<div class="outcome">' +
      '<div class="outcome-choice"><p class="eyebrow" style="margin-bottom:6px">Your service decision</p>' +
      '<h2 id="outcome-title" tabindex="-1">' + esc(choice.label) + '</h2>' +
      '<p>' + esc(choice.outcome) + '</p>' +
      '<span class="tag t-barrier">Barrier revealed \u00b7 ' + esc(choice.barrier) + '</span></div>' +
      '<div class="dev ' + esc(development.kind) + '">' +
      '<p class="lbl"><span class="tag t-' + esc(development.kind) + '">Unexpected development</span></p>' +
      '<h3>' + esc(development.title) + '</h3><p>' + esc(development.text) + '</p></div>' +
    '</div>' +
    '<div class="actions"><button class="btn" type="button" id="continue">' +
    (last ? "Review your practice" : "Continue") + '</button></div>';

  document.getElementById("mkwrap").innerHTML = markerPanel(next, S.markers);
  document.getElementById("continue").onclick = function () { continueJourney(index); };
  focusEl("#outcome-title", false);
  say("Unexpected development: " + development.title + ". Family markers have been updated.");
}

function continueJourney(index) {
  var p = S.pending, i, b;
  S.markers = p.nextMarkers;
  S.path.push(p.choice.label);
  var found = [p.choice.barrier, p.development.barrier];
  for (i = 0; i < found.length; i++) {
    b = found[i];
    if (b && S.barriers.indexOf(b) === -1) { S.barriers.push(b); }
  }
  S.pending = null;
  if (index === STAGES.length - 1) { go(STAGES.length + 1); }
  else { go(index + 2); }
}

for (var si = 0; si < STAGES.length; si++) { SCREENS.push(makeStageScreen(si)); }

/* ---------- 6. practice review ---------- */
SCREENS.push(function () {
  var sorted = DOMAINS.slice(0).sort(function (a, b) { return S.markers[b.id] - S.markers[a.id]; });
  var route = "", i;
  for (i = 0; i < S.path.length; i++) {
    route += '<li><b>' + (i + 1) + '</b><span>' + esc(S.path[i]) + '</span></li>';
  }
  var barriers = "";
  for (i = 0; i < S.barriers.length; i++) { barriers += "<li>" + esc(S.barriers[i]) + "</li>"; }
  var limits = "";
  for (i = 0; i < LIMITS.length; i++) {
    limits += "<li><strong>" + esc(LIMITS[i][0]) + "</strong> " + esc(LIMITS[i][1]) + "</li>";
  }

  render(
    '<p class="eyebrow">Month 12 \u00b7 Practice reflection</p>' +
    '<div class="final"><h1 id="review-title" tabindex="-1">' + esc(REVIEW.title) + '</h1>' +
    '<hr class="rule">' +
    '<p>' + esc(REVIEW.lede) + '</p></div>' +

    '<div class="grid" style="margin-top:22px">' +
      '<div><div class="card"><p class="eyebrow">What your decisions reveal</p>' +
      '<h2>' + esc(sorted[0].short) + ' became a source of momentum. ' +
      esc(sorted[sorted.length - 1].short) + ' remained under pressure.</h2>' +
      '<p class="small">' + esc(REVIEW.reflection) + '</p>' +
      '<ol class="route" aria-label="Your five service decisions">' + route + '</ol></div>' +

      '<div class="card tone-purple"><p class="eyebrow">Barrier trail</p>' +
      '<h2>' + esc(REVIEW.barrierHeading) + '</h2>' +
      '<ul class="barriers">' + barriers + '</ul></div>' +

      '<div class="takeaway"><p class="eyebrow" style="margin-bottom:6px">Carry this into practice</p>' +
      '<p>' + esc(REVIEW.takeaway) + '</p></div>' +

      '<div class="actions"><button class="btn ghost" type="button" id="print">Print my responses</button>' +
      '<button class="btn ghost" type="button" id="restart">Try another approach</button></div>' +

      '<details class="limits"><summary>What this activity does not represent</summary>' +
      '<ul>' + limits + '</ul></details>' +
      '<p class="sources">' + esc(SOURCES) + '</p></div>' +

      '<div>' + markerPanel(S.markers, null) + '</div>' +
    '</div>', "review");

  document.getElementById("print").onclick = function () { window.print(); };
  document.getElementById("restart").onclick = restart;
  focusEl("#review-title", true);
  say("Simulation complete. Review your service decisions and practice reflection.");
  complete();
});

function restart() {
  S.stageIndex = 0;
  S.markers = copy(START_MARKERS);
  S.pending = null;
  S.path = [];
  S.barriers = [];
  go(0);
  say("Simulation restarted. You are supporting Andr\u00e9s and his family as a service provider.");
}

/* ==========================================================
   FLOW
   ========================================================== */

function go(i) {
  S.step = i;
  SCREENS[i]();
  if (i > 0 && i <= STAGES.length) {
    say("Service decision " + i + " of " + STAGES.length + ": " + STAGES[i - 1].title);
  }
}

/* SCORM 1.2 — completion only; silently ignored outside an LMS */
function complete() {
  try {
    if (window.parent && window.parent.RMCH_SCORM && window.parent.RMCH_SCORM.finish) {
      window.parent.RMCH_SCORM.finish();
    } else if (window.RMCH_SCORM && window.RMCH_SCORM.finish) {
      window.RMCH_SCORM.finish();
    }
  } catch (e) { /* running outside an LMS */ }
}

go(0);
})();

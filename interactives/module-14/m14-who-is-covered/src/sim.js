(function () {
"use strict";

/* ==========================================================
   CONTENT DATA TABLES
   Tiers, nodes, edges, cases and state vocabulary. Swapping
   the topic is mostly a matter of swapping these tables.
   ========================================================== */

var TIERS = [
  { id: "law",  name: "Global legal instruments" },
  { id: "comp", name: "The Global Compacts" },
  { id: "org",  name: "International organizations" },
  { id: "reg",  name: "Regional frameworks" },
  { id: "nat",  name: "Bilateral and national" }
];

var NODES = [
  { id: "c51",       tier: "law",  label: "1951 Refugee Convention & 1967 Protocol",     kind: "Treaty" },
  { id: "nonref",    tier: "law",  label: "Non-refoulement",                             kind: "Customary + treaty" },
  { id: "icrmw",     tier: "law",  label: "Migrant Workers Convention (1990)",           kind: "Treaty" },
  { id: "crc",       tier: "law",  label: "Convention on the Rights of the Child",       kind: "Treaty" },
  { id: "stateless", tier: "law",  label: "Statelessness Conventions (1954 / 1961)",     kind: "Treaty" },
  { id: "idp",       tier: "law",  label: "Guiding Principles on Internal Displacement", kind: "Soft law" },

  { id: "gcr",       tier: "comp", label: "Global Compact on Refugees (2018)",           kind: "Non-binding" },
  { id: "gcm",       tier: "comp", label: "Global Compact for Migration (2018)",         kind: "Non-binding" },

  { id: "unhcr",     tier: "org",  label: "UNHCR", kind: "Protection mandate" },
  { id: "iom",       tier: "org",  label: "IOM",   kind: "Migration management" },
  { id: "ilo",       tier: "org",  label: "ILO",   kind: "Labor standards" },
  { id: "unrwa",     tier: "org",  label: "UNRWA", kind: "Palestine refugees only" },

  { id: "eu",        tier: "reg",  label: "EU asylum law & Temporary Protection Directive", kind: "Binding regional" },
  { id: "cartagena", tier: "reg",  label: "Cartagena Declaration (1984)",                kind: "Regional declaration" },
  { id: "rcp",       tier: "reg",  label: "Regional consultative processes",             kind: "Bali \u00b7 Quito \u00b7 PIF" },

  { id: "bilat",     tier: "nat",  label: "Bilateral agreements",                        kind: "State to state" },
  { id: "status",    tier: "nat",  label: "National status and legal stay",              kind: "Domestic law" },
  { id: "work",      tier: "nat",  label: "Right to work and movement",                  kind: "Domestic law" }
];

var EDGES = [
  { a: "c51",       b: "unhcr",     type: "implements", note: "UNHCR supervises the Convention" },
  { a: "c51",       b: "unrwa",     type: "overlaps",   note: "Article 1D carves Palestine refugees out of the Convention regime" },
  { a: "c51",       b: "cartagena", type: "overlaps",   note: "Cartagena widens the refugee definition regionally" },
  { a: "c51",       b: "eu",        type: "implements", note: "EU asylum law transposes the Convention" },
  { a: "nonref",    b: "status",    type: "implements", note: "Constrains what a state may do at its border" },
  { a: "icrmw",     b: "ilo",       type: "overlaps",   note: "Overlapping labor protection standards" },
  { a: "ilo",       b: "iom",       type: "conflicts",  note: "Workers\u2019 rights against migration management" },
  { a: "unhcr",     b: "iom",       type: "conflicts",  note: "Protection against management in mixed movements" },
  { a: "gcr",       b: "unhcr",     type: "implements", note: "UNHCR carries the Compact forward" },
  { a: "gcm",       b: "iom",       type: "implements", note: "IOM coordinates the UN Network on Migration" },
  { a: "gcm",       b: "bilat",     type: "overlaps",   note: "Objectives are delivered, if at all, bilaterally" },
  { a: "rcp",       b: "bilat",     type: "overlaps",   note: "Consultative talk becomes bilateral deals" },
  { a: "crc",       b: "status",    type: "implements", note: "Obligations toward children regardless of status" },
  { a: "stateless", b: "status",    type: "implements", note: "Duties to reduce statelessness fall to national law" },
  { a: "eu",        b: "work",      type: "implements", note: "Directive confers work and residence rights directly" },
  { a: "iom",       b: "bilat",     type: "overlaps",   note: "Returns and readmission delivered through bilateral arrangements" }
];

var STATE_META = {
  full:  { label: "Binds",        tone: "full",
           blurb: "This state has legally accepted the obligation, and the family can actually use it. Refusal would be a breach of law, not a policy choice." },
  soft:  { label: "Commits only", tone: "soft",
           blurb: "A pledge, a framework, or an agency presence exists \u2014 but nothing compels the state to follow it and no one can be held to account for ignoring it." },
  clash: { label: "Contested",    tone: "clash",
           blurb: "Either two bodies claim the same ground and pull against each other, or the obligation exists on paper and is withheld in practice." },
  void:  { label: "No provision", tone: "void",
           blurb: "Nothing here. Not underfunded, not weakly enforced, not slow \u2014 this instrument does not reach this family in any form." }
};

var STATE_ORDER = ["full", "soft", "clash", "void"];

var CASES = [
  {
    id: "rohingya",
    who: "A Rohingya family",
    where: "Cox\u2019s Bazar, Bangladesh",
    tag: "Stateless \u00b7 eight years in camp \u00b7 no legal status",
    blurb: "They fled a campaign a UN fact-finding mission called a widespread and systematic attack on civilians. Myanmar stripped their citizenship in 1982. Bangladesh calls them Forcibly Displaced Myanmar Nationals \u2014 deliberately not refugees.",
    verdict: "The largest protection crisis in the region sits almost entirely outside protection law. What holds the family in place is a humanitarian appeal renewed each year, not a right anyone owes them.",
    gaps: [
      "Bangladesh is <strong>not a party to the Refugee Convention</strong>, so there is no status to apply for and no procedure to apply through.",
      "No <strong>regional refugee instrument</strong> exists in South or Southeast Asia. There is no Cartagena, no Kampala, no directive to activate.",
      "Statelessness is the family\u2019s defining condition and <strong>neither state is party to either statelessness convention</strong>.",
      "The one binding-looking thing \u2014 non-refoulement \u2014 has <strong>no forum</strong> in which the family could invoke it."
    ],
    states: {
      c51: "void", nonref: "clash", icrmw: "void", crc: "clash", stateless: "void", idp: "void",
      gcr: "soft", gcm: "soft",
      unhcr: "clash", iom: "clash", ilo: "void", unrwa: "void",
      eu: "void", cartagena: "void", rcp: "soft",
      bilat: "clash", status: "void", work: "void"
    },
    notes: {
      c51: "Bangladesh has ratified neither the Convention nor the Protocol. There is no asylum law, no refugee status determination, and no legal category for the family to enter.",
      nonref: "Binding on every state as customary law, and Bangladesh has largely honored it. But no court or committee is open to the family to enforce it, and the state has publicly pressed for return.",
      icrmw: "Bangladesh ratified in 2011 \u2014 but the Convention protects migrant workers, and the family is barred from lawful work. There is no employment relationship for it to reach.",
      crc: "Bangladesh is a party. Formal education was withheld from camp children for years until a Myanmar-curriculum program began rolling out; there is no individual complaint route.",
      stateless: "Myanmar denationalized the Rohingya under its 1982 citizenship law. Neither Myanmar nor Bangladesh is party to the 1954 or 1961 Conventions. The condition is the case, and the treaties are absent.",
      idp: "The family crossed an international border. The Guiding Principles cover people displaced inside their own country and do not reach them.",
      gcr: "Bangladesh engages, and the Joint Response Plan is the Compact\u2019s machinery in practice. It generates appeals, not obligations \u2014 and the appeal is chronically underfunded.",
      gcm: "Bangladesh supports the Compact. It is non-binding, and none of its objectives create a right the family can claim.",
      unhcr: "Present, but operating on the government\u2019s terms under a memorandum of understanding. UNHCR treats them as refugees prima facie; the host state does not, and the host state controls status.",
      iom: "The government initially chose IOM \u2014 not UNHCR \u2014 to lead the response, and IOM accepted without contesting the label of irregular migrants. An agency without a protection mandate led a protection crisis.",
      ilo: "The family has no right to work. Labor standards attach to labor, and there is none to attach to.",
      unrwa: "UNRWA\u2019s mandate covers Palestine refugees in five fields of operation. It has no bearing here.",
      eu: "Regional instrument of another region.",
      cartagena: "Latin American instrument. There is no Asian equivalent \u2014 this cell is empty for every displaced person in the region.",
      rcp: "The Bali Process convenes Bangladesh and Myanmar and produces statements. It is consultative by design and creates nothing enforceable.",
      bilat: "A 2017 repatriation arrangement with Myanmar exists, revived through a China-brokered pilot. It has produced no return at scale, because conditions for safe and voluntary return have never been met.",
      status: "No refugee status, no residence permit, no identity document recognized as conferring stay. The registration card records presence, not standing.",
      work: "Movement is restricted to the camps; employment outside them is unlawful. Eight years of confinement with neither a livelihood nor a route out."
    }
  },
  {
    id: "venezuela",
    who: "A Venezuelan worker",
    where: "C\u00facuta, Colombia",
    tag: "Regularized by national decree \u00b7 not by asylum",
    blurb: "One of roughly seven and a half million people who left Venezuela. Colombia hosts the largest share. She crossed without a visa, works, and is now registered \u2014 through a route her hosts invented rather than one international law supplied.",
    verdict: "The instrument doing nearly all the work is a Colombian decree, not a treaty. International law was available and largely bypassed; the state chose a faster tool and kept control of it.",
    gaps: [
      "Colombia is party to the Refugee Convention, yet fewer than one in a hundred Venezuelans went through asylum. <strong>The system existed and was routed around.</strong>",
      "Cartagena\u2019s broader refugee definition sits in Colombian law and was <strong>never applied at scale</strong> to this population.",
      "The permit is <strong>revocable</strong>. What a decree grants, a decree can withdraw \u2014 with no international body to appeal to.",
      "Regional labor mobility rules that would have given her residence <strong>exclude Venezuelans</strong>, because Venezuela was suspended from the bloc."
    ],
    states: {
      c51: "clash", nonref: "full", icrmw: "full", crc: "full", stateless: "full", idp: "void",
      gcr: "soft", gcm: "soft",
      unhcr: "soft", iom: "soft", ilo: "clash", unrwa: "void",
      eu: "void", cartagena: "clash", rcp: "soft",
      bilat: "clash", status: "full", work: "full"
    },
    notes: {
      c51: "Colombia is a party and the machinery works. Almost nobody used it: asylum is slow, and a ten-year permit was offered instead. Available in law, bypassed in practice.",
      nonref: "Fully binding and observed. Colombia kept its border open through the largest displacement in the hemisphere\u2019s modern history.",
      icrmw: "Colombia is one of very few destination countries to have ratified the 1990 Convention. Almost no major receiving state has \u2014 and this cell is empty for most migrant workers worldwide.",
      crc: "Binding, and acted on. Colombian schools enrolled Venezuelan children regardless of parental status.",
      stateless: "Colombia acceded to both Conventions and went further, granting nationality to children born in Colombia to Venezuelan parents who would otherwise have been stateless.",
      idp: "Colombia has one of the world\u2019s largest internally displaced populations and a dedicated national law \u2014 but she crossed a border, so the framework is not hers.",
      gcr: "Colombia is a showcase case for the Compact and has drawn financing and pledges through it. None of that is owed to her; it is offered.",
      gcm: "Colombia adopted it and cites it in policy. It binds no one.",
      unhcr: "Co-leads the regional response platform alongside IOM. Supports and finances; does not confer status. Colombia does that.",
      iom: "Co-leads the same platform. Here the UNHCR\u2013IOM relationship is cooperative \u2014 the same two mandates that collide elsewhere.",
      ilo: "Standards apply and Colombia has ratified the core conventions. Most Venezuelan workers are in the informal economy, beyond the reach of labor inspection, contracts, and social security.",
      unrwa: "Mandate does not extend here.",
      eu: "Instrument of another region.",
      cartagena: "The broader definition \u2014 covering people fleeing generalized violence and massive human rights violations \u2014 is in Colombian law. It was not applied to Venezuelans as a group. A recognized route left unused.",
      rcp: "The Quito Process coordinates regional positions and produces shared commitments. Consultative, unenforceable, and useful anyway.",
      bilat: "Consular relations with Venezuela were severed in 2019 and restored in 2022. Documents, pensions, and civil records depend on a relationship that is itself contingent.",
      status: "The Temporary Protection Statute grants a ten-year permit to millions. It is the single most consequential instrument in this entire map \u2014 and it is domestic, discretionary, and reversible.",
      work: "The permit carries the right to work, to move freely, and to access health and education. Delivered by national decree, not international obligation."
    }
  },
  {
    id: "ukraine",
    who: "A Ukrainian family",
    where: "Warsaw, Poland",
    tag: "Protected in days \u00b7 by a directive dormant for twenty years",
    blurb: "They arrived in March 2022 and had residence, work rights, healthcare, and school places within days. No asylum interview, no waiting, no destitution period. The instrument that did it had sat unused since it was written in 2001.",
    verdict: "This is what the architecture can do when states decide to switch it on. The same government running this regime was simultaneously conducting pushbacks at another border. Capacity was never the constraint.",
    gaps: [
      "Poland <strong>voted against the Global Compact for Migration</strong> in 2018 \u2014 and then delivered protection far beyond what the Compact asks.",
      "Poland, like every EU state, has <strong>not ratified the Migrant Workers Convention</strong>. Ukrainians are covered by a directive; other migrant workers are covered by nothing comparable.",
      "Temporary protection is <strong>temporary</strong>. It has been extended, not converted, and carries no automatic route to permanent status.",
      "The directive was <strong>available for two decades</strong> and never activated \u2014 not in 2015, not for Syrians. The gap was political, and it was visible."
    ],
    states: {
      c51: "clash", nonref: "full", icrmw: "void", crc: "full", stateless: "soft", idp: "void",
      gcr: "soft", gcm: "void",
      unhcr: "soft", iom: "soft", ilo: "full", unrwa: "void",
      eu: "full", cartagena: "void", rcp: "void",
      bilat: "clash", status: "full", work: "full"
    },
    notes: {
      c51: "Poland is a party and the family would very likely qualify. Almost none applied, because a faster and more generous route was opened alongside it. The Convention became the fallback, not the frame.",
      nonref: "Binding, and observed in this case. Observed far less scrupulously at Poland\u2019s eastern border with Belarus during the same period.",
      icrmw: "Poland has not ratified. Neither has any EU member state, nor any major migrant-receiving country. For labor migrants outside the directive, this cell is simply empty.",
      crc: "Binding. Ukrainian children entered Polish schools and healthcare on the same terms as nationals.",
      stateless: "Poland is party to the 1954 Convention but not the 1961 Convention on the reduction of statelessness, and has no dedicated statelessness determination procedure.",
      idp: "Millions were displaced inside Ukraine under exactly these Principles. This family crossed, so the Principles no longer apply to them \u2014 the same displacement, a different legal universe.",
      gcr: "Poland supported the Compact. Its solidarity here vastly exceeded anything the Compact could have required, which is the point: the Compact requires nothing.",
      gcm: "Poland was one of five states to vote against it at the General Assembly in December 2018. It is not part of this response in any form.",
      unhcr: "Present in a supporting role \u2014 advising, monitoring, funding. It is not the protection provider here. EU law is.",
      iom: "Provides transport, information, and assistance. Again supporting, not determining.",
      ilo: "Poland has ratified the fundamental conventions, and the directive gives immediate labor market access, so standards attach to real employment.",
      unrwa: "Mandate does not extend here.",
      eu: "The Temporary Protection Directive, written in 2001 and never used, was activated in March 2022 and has been extended into 2027. Immediate residence, work, housing, education, healthcare \u2014 binding on every member state, no individual procedure required.",
      cartagena: "Instrument of another region.",
      rcp: "Regional consultative processes are not the mechanism here; binding EU law is. A rare case where the hard instrument outranks the soft one.",
      bilat: "Poland\u2019s national law added registration and benefits on top of the directive. The same state legalized pushbacks at the Belarus border under a state of emergency. Two regimes, one government, one year.",
      status: "Registration produced a national identity number and lawful stay within days. What takes years elsewhere took an afternoon.",
      work: "Immediate and unconditional. No permit, no employer sponsorship, no waiting period."
    }
  },
  {
    id: "tuvalu",
    who: "A family in Tuvalu",
    where: "Funafuti \u00b7 rising seas",
    tag: "Displacement without a legal category",
    blurb: "Saltwater intrusion has ruined the pulaka pits. King tides now cross the atoll. The family is not fleeing persecution, has not crossed a border, and is not yet displaced. Every instrument on this map was written for someone else.",
    verdict: "This is the architecture at its emptiest. The only door that opens is a bilateral treaty with one country, capped at a few hundred people a year \u2014 and that door exists because a single government chose to build it.",
    gaps: [
      "There is <strong>no legal category</strong> for a person displaced by climate change. Not refugee, not stateless, not protected.",
      "The <strong>one flicker of protection</strong> came from a human rights committee decision that found no violation on the facts.",
      "A state losing its habitable territory has <strong>no answer in the statelessness conventions</strong>, which define statelessness by the operation of a state\u2019s law \u2014 not by a state ceasing to function.",
      "Where anything works, it is <strong>bilateral, small, and discretionary</strong>. Multilateral law contributes nothing enforceable."
    ],
    states: {
      c51: "void", nonref: "clash", icrmw: "void", crc: "soft", stateless: "clash", idp: "soft",
      gcr: "void", gcm: "soft",
      unhcr: "soft", iom: "soft", ilo: "void", unrwa: "void",
      eu: "void", cartagena: "void", rcp: "soft",
      bilat: "full", status: "void", work: "void"
    },
    notes: {
      c51: "Climate change is not a Convention ground. There is no persecutor, no protected characteristic, and therefore no refugee \u2014 however uninhabitable the island becomes.",
      nonref: "In 2020 the UN Human Rights Committee accepted that climate conditions could in principle make return a violation of the right to life. It found no violation on those facts. A door opened a crack and nobody has walked through it.",
      icrmw: "Requires a migrant worker and a receiving state that has ratified. Neither condition is met.",
      crc: "Tuvalu is a party, and the obligations are real. They do not create a place for the children to go.",
      stateless: "If the territory becomes uninhabitable, the population is not stateless in the treaty sense \u2014 the state still legally exists. The conventions cannot process a country that survives on paper and disappears in fact.",
      idp: "If the family moves within Tuvalu, the Guiding Principles cover them. They are soft law, and the island is 26 square kilometers. There is no inland.",
      gcr: "Applies to refugees. They are not refugees.",
      gcm: "Objective 2 addresses displacement driven by climate change and disasters \u2014 the first global agreement to name it. It is non-binding and creates no pathway.",
      unhcr: "Has issued guidance on climate displacement and advocates for legal development. It has no mandate to protect this family and does not claim one.",
      iom: "Runs climate mobility programming and data work across the Pacific. Assistance, not status.",
      ilo: "No labor migration channel exists here for standards to govern.",
      unrwa: "Mandate does not extend here.",
      eu: "Instrument of another region.",
      cartagena: "Instrument of another region \u2014 and even its broadened definition does not reach environmental displacement.",
      rcp: "The Pacific Islands Forum has produced strong regional declarations on climate mobility. Declarations.",
      bilat: "The 2023 Falepili Union treaty with Australia creates a permanent migration pathway for Tuvaluans \u2014 capped at roughly 280 people a year. It is the only instrument on this map that actually opens a door, and it is a deal between two governments.",
      status: "No receiving state grants status on climate grounds. The category does not exist to be granted.",
      work: "Existing Pacific labor mobility schemes are seasonal, employer-tied, and temporary. They move workers; they do not relocate families."
    }
  }
];

var SYNTHESIS_STARTERS = [
  "",
  "no legal category exists for the situation at all",
  "a category exists but the state is not party to it",
  "an obligation exists but there is no forum to enforce it",
  "the instrument doing the work is national or bilateral, not international",
  "protection was available and was switched on for some and not others"
];

var LIMITS = [
  ["The map is a simplification of a much larger field.", "Eighteen cells cannot hold every treaty, agency, court, regional body and domestic statute that bears on human movement. These were chosen because they carry the argument, not because they exhaust the architecture."],
  ["Four situations cannot represent global displacement.", "Each case is real and documented, but every one of them is also a composite of a much more varied population. Individual circumstances within any of these groups differ enormously."],
  ["The classifications are judgments, not legal advice.", "Whether an instrument binds, commits, is contested, or is absent reflects ratification status, formal mandate and documented practice as of mid-2026. Reasonable specialists would move some cells, and the exercise is more useful when learners argue about which."],
  ["\u201cContested\u201d is doing a lot of work.", "It covers two different things: two bodies pulling against each other, and a right that exists on paper but is withheld in practice. Ask which kind you are looking at in any given cell."],
  ["A map of instruments is not a map of outcomes.", "Coverage on this map does not predict how a person is actually treated. Well-covered people are failed, and people with almost no coverage survive well, through networks the architecture never records."]
];

var SOURCES = "Classifications reflect ratification status, formal mandate, and documented practice as of mid-2026. Where an instrument is technically available but systematically unused or withheld, it is marked contested rather than binding \u2014 the distinction between a right on paper and a right in reach is the analytical point of the exercise.";

/* ==========================================================
   STATE
   ========================================================== */

var S = {
  step: 0,
  activeCase: null,
  activeNode: null,
  seen: [],
  synth: { pattern: "", patternText: "", instrument: "", statement: "" }
};

/* ==========================================================
   HELPERS
   ========================================================== */

var stage = document.getElementById("stage");
var live = document.getElementById("live");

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
function byId(id) { return document.getElementById(id); }
function caseById(id) {
  for (var i = 0; i < CASES.length; i++) { if (CASES[i].id === id) { return CASES[i]; } }
  return null;
}
function nodeById(id) {
  for (var i = 0; i < NODES.length; i++) { if (NODES[i].id === id) { return NODES[i]; } }
  return null;
}
function shortWho(c) { return c.who.replace(/^An?\s+/i, ""); }
function reduced() {
  return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function isNarrow() {
  return window.matchMedia && window.matchMedia("(max-width: 960px)").matches;
}

function counts(c) {
  var out = { full: 0, soft: 0, clash: 0, void: 0 }, i;
  for (i = 0; i < NODES.length; i++) { out[c.states[NODES[i].id]]++; }
  return out;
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
  var order = ["explore", "synthesis"];
  var idx = order.indexOf(key);
  var i, li;
  for (i = 0; i < items.length; i++) {
    li = items[i];
    li.className = "";
    li.removeAttribute("aria-current");
    if (!li.getAttribute("data-base")) { li.setAttribute("data-base", li.textContent); }
    if (i < items.length - 1) {
      /* the four case pills mark themselves done as they are visited */
      if (S.seen.indexOf(li.getAttribute("data-case")) > -1) { li.className = "done"; }
      if (idx === 0 && S.activeCase && S.activeCase.id === li.getAttribute("data-case")) {
        li.setAttribute("aria-current", "step");
      }
      li.setAttribute("aria-label", li.getAttribute("data-base") +
        (S.seen.indexOf(li.getAttribute("data-case")) > -1 ? ", viewed" : ", not yet viewed"));
    } else {
      if (idx === 1) { li.setAttribute("aria-current", "step"); li.className = ""; }
      else if (S.seen.length === CASES.length) { li.className = "ready"; }
      li.setAttribute("aria-label", li.getAttribute("data-base") +
        (idx === 1 ? ", current step" : S.seen.length === CASES.length ? ", ready" : ", locked until all four are viewed"));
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

/* ==========================================================
   SCREENS
   ========================================================== */

var SCREENS = [];

/* ---------- 0. the map ---------- */
SCREENS.push(function () {
  var i, t, n, tiersHTML = "", casesHTML = "", keyHTML = "";

  for (i = 0; i < CASES.length; i++) {
    casesHTML += '<button type="button" class="case" data-case="' + CASES[i].id + '" aria-pressed="false">' +
      '<span class="who">' + esc(CASES[i].who) + '</span>' +
      '<span class="where">' + esc(CASES[i].where) + '</span></button>';
  }

  for (i = 0; i < STATE_ORDER.length; i++) {
    var m = STATE_META[STATE_ORDER[i]];
    keyHTML += '<div class="keyitem k-' + m.tone + '">' +
      '<p class="kcount"><span data-count="' + STATE_ORDER[i] + '">\u2014</span></p>' +
      '<p class="klabel">' + esc(m.label) + '</p>' +
      '<p class="kblurb">' + esc(m.blurb) + '</p></div>';
  }

  for (i = 0; i < TIERS.length; i++) {
    t = TIERS[i];
    var nodesHTML = "", j;
    for (j = 0; j < NODES.length; j++) {
      n = NODES[j];
      if (n.tier !== t.id) { continue; }
      nodesHTML += '<button type="button" class="node" id="node-' + n.id + '" data-node="' + n.id + '" ' +
        'aria-pressed="false" aria-expanded="false" aria-controls="cell-detail">' +
        '<span class="n-label">' + esc(n.label) + '</span>' +
        '<span class="n-foot"><span class="n-kind">' + esc(n.kind) + '</span>' +
        '<span class="n-state" id="state-' + n.id + '"></span></span></button>';
    }
    tiersHTML += '<section class="tier" data-tier="' + t.id + '">' +
      '<div class="tier-head"><span class="tier-num">' + (i < 9 ? "0" : "") + (i + 1) + '</span>' +
      '<span class="tier-name">' + esc(t.name) + '</span><span class="tier-rule"></span></div>' +
      '<div class="nodes">' + nodesHTML + '</div></section>';
  }

  render(
    '<p class="eyebrow">An explorable map \u00b7 what reaches a person, and what does not</p>' +
    '<h1 id="map-title">There is no system. There is an ecology.</h1>' +
    '<hr class="rule">' +
    '<p class="lede">No single body sets binding rules for human movement, enforces protection standards, or coordinates how states behave. What exists instead is a dense, partly coordinated, partly contradictory field of treaties, agencies, regional frameworks, bilateral deals, and national law.</p>' +

    '<div class="mapgrid">' +
      '<div class="mapmain">' +
        '<div class="step"><p class="stepnum">Step 1 \u00b7 Choose a situation</p>' +
        '<div class="cases" id="cases">' + casesHTML + '</div>' +
        '<div class="actions"><button class="btn ghost" type="button" id="reset">Clear and view the architecture unfiltered</button></div></div>' +

        '<div class="step"><p class="stepnum">Step 2 \u00b7 Coverage readout</p>' +
        '<div class="tally">' +
          '<p class="tallyBig" id="tallyBig">18 instruments and institutions</p>' +
          '<div class="bar" id="bar" role="img" aria-label="No situation selected">' +
            '<span class="seg s-full"></span><span class="seg s-soft"></span>' +
            '<span class="seg s-clash"></span><span class="seg s-void"></span>' +
          '</div>' +
          '<p class="tallyNote" id="tallyNote">Nothing is selected yet. Every element is drawn as it appears on paper \u2014 before anyone tries to use it.</p>' +
          '<div class="key" id="key">' + keyHTML + '</div>' +
          '<p class="whybind"><strong>Why the count is of things that bind.</strong> Most of the migration architecture is voluntary. States sign declarations, join processes, and host agencies without accepting anything a court, committee, or treaty body could make them do. Counting only what binds separates the commitments a state must honor from the ones it may abandon whenever politics shift \u2014 and that gap is the structural fact this whole map is built to show.</p>' +
        '</div></div>' +

        '<div class="step"><p class="stepnum">Step 3 \u00b7 Select any cell \u2014 its explanation opens right below that row</p></div>' +

        '<div id="map"><div id="tiers">' + tiersHTML + '</div>' +
        '<svg id="edges" aria-hidden="true" focusable="false"></svg></div>' +

        '<div class="card tone-gold" id="beforeyougo">' +
          '<p class="eyebrow gold">Before you move on</p>' +
          '<p class="small" id="startoverNote"><strong>Choose a family above</strong> to see which of the eighteen instruments reach them, and which leave them with nothing.</p>' +
          '<div class="actions">' +
            '<button class="btn ghost" type="button" id="startOver">Start over</button>' +
            '<button class="btn" type="button" id="toSynth">Go to the synthesis</button>' +
            '<span class="tiny" id="synthNote"></span>' +
          '</div>' +
        '</div>' +
        '<p class="sources">' + esc(SOURCES) + '</p>' +
      '</div>' +
      '<aside class="dossier" id="dossier" aria-label="Explanation panel"></aside>' +
    '</div>', "explore");

  byId("cases").onclick = function (e) {
    var b = e.target;
    while (b && b !== this && !(b.className && b.className.indexOf("case") > -1)) { b = b.parentNode; }
    if (!b || b === this) { return; }
    selectCase(b.getAttribute("data-case"));
  };

  byId("tiers").onclick = function (e) {
    var b = e.target;
    while (b && b !== this && !(b.className && b.className.indexOf("node") > -1)) { b = b.parentNode; }
    if (!b || b === this) { return; }
    selectNode(b.getAttribute("data-node"));
  };

  byId("reset").onclick = function () { selectCase(null); };
  byId("startOver").onclick = function () {
    closeDetail();
    S.activeCase = null;
    paintCases(); paintNodes(); paintTally(); renderDefaultDossier(); drawEdges();
    if (window.scrollTo) { try { window.scrollTo(0, 0); } catch (e) {} }
    focusEl(".case", true);
    say("Cleared. Choose a situation to begin again.");
  };
  byId("toSynth").onclick = function () { go(1); };

  /* restore whatever was on screen before a trip to the synthesis */
  paintCases();
  paintNodes();
  paintTally();
  if (S.activeCase) { renderCaseDossier(); } else { renderDefaultDossier(); }
  if (S.activeNode) { openDetail(S.activeNode); }
  drawEdges();
  bindResize();
});

function paintCases() {
  var bs = document.querySelectorAll(".case"), i;
  for (i = 0; i < bs.length; i++) {
    bs[i].setAttribute("aria-pressed",
      String(!!S.activeCase && bs[i].getAttribute("data-case") === S.activeCase.id));
  }
}

function selectCase(id) {
  var next = (S.activeCase && S.activeCase.id === id) ? null : caseById(id);
  S.activeCase = next;
  if (next && S.seen.indexOf(next.id) === -1) { S.seen.push(next.id); }
  paintCases();
  paintNodes();
  paintTally();
  if (next) { renderCaseDossier(); } else { renderDefaultDossier(); }
  if (S.activeNode) { renderDetail(S.activeNode); positionCaret(); }
  drawEdges();
  setProgress("explore");
  if (next) {
    var c = counts(next);
    say(next.who + " selected. " + c.full + " of 18 bind, " + c["void"] + " have no provision.");
  } else {
    say("Selection cleared.");
  }
}

function paintNodes() {
  var i, node, tag, st;
  for (i = 0; i < NODES.length; i++) {
    node = byId("node-" + NODES[i].id);
    tag = byId("state-" + NODES[i].id);
    if (!node) { continue; }
    st = S.activeCase ? S.activeCase.states[NODES[i].id] : "";
    if (st) { node.setAttribute("data-state", st); tag.textContent = STATE_META[st].label; }
    else { node.removeAttribute("data-state"); tag.textContent = ""; }
  }
}

function setCounts(c) {
  var els = document.querySelectorAll("[data-count]"), i;
  for (i = 0; i < els.length; i++) {
    els[i].textContent = c ? c[els[i].getAttribute("data-count")] : "\u2014";
  }
}

function paintTally() {
  var bar = byId("bar"), kids = bar.children, c;
  if (!S.activeCase) {
    kids[0].style.flexGrow = 0; kids[1].style.flexGrow = 0; kids[2].style.flexGrow = 0;
    kids[3].style.flexGrow = 1;
    byId("tallyBig").textContent = "18 instruments and institutions";
    byId("tallyNote").textContent = "Nothing is selected yet. Every element is drawn as it appears on paper \u2014 before anyone tries to use it.";
    setCounts(null);
    bar.setAttribute("aria-label", "No situation selected");
    setStartoverNote(false);
    setSynthNote();
    return;
  }
  c = counts(S.activeCase);
  kids[0].style.flexGrow = c.full; kids[1].style.flexGrow = c.soft;
  kids[2].style.flexGrow = c.clash; kids[3].style.flexGrow = c["void"];
  setCounts(c);
  byId("tallyBig").textContent = c.full + " of 18 bind";
  byId("tallyNote").innerHTML =
    "Of the eighteen instruments and institutions on this map, <strong>" + c.full +
    "</strong> place an enforceable obligation on this state toward this family. " +
    c.clash + " are contested, " + c.soft + " commit without compelling anything, and " +
    c["void"] + " do not reach them at all. <strong>" + esc(S.activeCase.tag) + "</strong>";
  bar.setAttribute("aria-label",
    "Coverage for " + S.activeCase.who + ": " + c.full + " bind, " + c.soft + " commit only, " +
    c.clash + " contested, " + c["void"] + " with no provision.");
  setStartoverNote(true, c["void"]);
  setSynthNote();
}

function setStartoverNote(hasCase, voidCount) {
  var e = byId("startoverNote");
  if (!e) { return; }
  e.innerHTML = hasCase
    ? "<strong>Note the " + voidCount + " hatched cells before you clear.</strong> Those are the gaps this " +
      esc(shortWho(S.activeCase)) + " falls through \u2014 the raw material for your problem statement. " +
      "Then start over with a different situation and see which of them fill in."
    : "<strong>Choose a family above</strong> to see which of the eighteen instruments reach them, and which leave them with nothing.";
}

function setSynthNote() {
  var e = byId("synthNote");
  if (!e) { return; }
  var left = CASES.length - S.seen.length;
  e.textContent = left === 0
    ? "All four viewed."
    : left + " of 4 situations still unviewed \u2014 the synthesis works best after all four.";
}

/* ---------- dossier + cell detail ---------- */

function renderDefaultDossier() {
  byId("dossier").innerHTML =
    '<p class="d-tag">Reading the map</p>' +
    '<h2 class="d-title">Start with a family, not a framework</h2>' +
    '<p class="d-body">Each cell is a real instrument or institution. Selecting a situation reclassifies all eighteen at once by what they actually do for <em>that</em> person in <em>that</em> country.</p>' +
    '<p class="d-body">Then select any single cell. Its explanation opens directly beneath that row \u2014 no scrolling to find it.</p>' +
    '<p class="d-sub">What to watch for</p>' +
    '<ul class="gaps">' +
      '<li>The same architecture produces <strong>near-total coverage</strong> for one family and <strong>near-total absence</strong> for another. The difference is political, not legal.</li>' +
      '<li>The instruments that do the most work are often the <strong>least international</strong> \u2014 a national permit, a bilateral treaty.</li>' +
      '<li>Two agencies can each be operating correctly and still <strong>pull against each other</strong>.</li>' +
    '</ul>';
}

function renderCaseDossier() {
  var c = S.activeCase, gaps = "", i;
  for (i = 0; i < c.gaps.length; i++) { gaps += "<li>" + c.gaps[i] + "</li>"; }
  byId("dossier").innerHTML =
    '<p class="d-tag">' + esc(c.where) + '</p>' +
    '<h2 class="d-title">' + esc(c.who) + '</h2>' +
    '<p class="d-body">' + esc(c.blurb) + '</p>' +
    '<p class="verdict">' + esc(c.verdict) + '</p>' +
    '<p class="d-sub">Where nothing sits</p>' +
    '<ul class="gaps">' + gaps + '</ul>' +
    '<p class="d-sub">Next</p>' +
    '<p class="d-body">Select any cell in the map. Its explanation opens directly beneath that row. Leave it open and switch to another family above \u2014 the same instrument will often move category.</p>';
}

function detailNode() {
  var d = byId("cell-detail");
  if (d) { return d; }
  d = document.createElement("div");
  d.className = "detail";
  d.id = "cell-detail";
  d.setAttribute("role", "region");
  d.setAttribute("aria-live", "polite");
  d.setAttribute("tabindex", "-1");
  return d;
}

function closeDetail() {
  var d = byId("cell-detail"), bs = document.querySelectorAll(".node"), i;
  S.activeNode = null;
  if (d && d.parentNode) { d.parentNode.removeChild(d); }
  for (i = 0; i < bs.length; i++) {
    bs[i].setAttribute("aria-pressed", "false");
    bs[i].setAttribute("aria-expanded", "false");
  }
}

function selectNode(id) {
  var btn;
  if (S.activeNode === id) {
    btn = byId("node-" + id);
    closeDetail();
    drawEdges();
    if (btn) { btn.focus(); }
    return;
  }
  openDetail(id);
}

function openDetail(id) {
  var btn = byId("node-" + id), tier, bs, i, d;
  if (!btn) { return; }
  tier = btn.parentNode.parentNode;
  S.activeNode = id;
  bs = document.querySelectorAll(".node");
  for (i = 0; i < bs.length; i++) {
    var on = bs[i].getAttribute("data-node") === id;
    bs[i].setAttribute("aria-pressed", String(on));
    bs[i].setAttribute("aria-expanded", String(on));
  }
  d = detailNode();
  if (d.parentNode) { d.parentNode.removeChild(d); }
  tier.appendChild(d);
  renderDetail(id);
  positionCaret();
  drawEdges();
  say(nodeById(id).label + " explanation opened.");
}

function renderDetail(id) {
  var n = nodeById(id), d = byId("cell-detail");
  if (!d) { return; }
  var st = S.activeCase ? S.activeCase.states[id] : null;
  var meta = st ? STATE_META[st] : null;
  var links = "", i, e, other;
  for (i = 0; i < EDGES.length; i++) {
    e = EDGES[i];
    if (e.a !== id && e.b !== id) { continue; }
    other = nodeById(e.a === id ? e.b : e.a);
    links += '<li><span class="rel ' + e.type + '">' + esc(e.type) + '</span><strong>' +
      esc(other.label) + "</strong> \u2014 " + esc(e.note) + "</li>";
  }

  d.innerHTML =
    '<div class="detail-top"><div>' +
      '<p class="d-tag">' + esc(n.kind) + '</p>' +
      '<h3 class="d-title">' + esc(n.label) + '</h3>' +
      (meta ? '<span class="status-chip chip-' + meta.tone + '"><span class="dot"></span>' + esc(meta.label) + '</span>' : "") +
    '</div><button type="button" class="detail-close" aria-label="Close this explanation">Close</button></div>' +
    '<p class="d-body">' +
      (S.activeCase ? esc(S.activeCase.notes[id])
                    : "No situation selected. Choose a family in Step 1 to see how this element behaves for a real person.") +
    '</p>' +
    (S.activeCase ? '<p class="tiny">Assessed for: ' + esc(shortWho(S.activeCase)) + ", " + esc(S.activeCase.where) + "</p>" : "") +
    (links ? '<p class="d-sub">Connects to</p><ul class="links">' + links + "</ul>" : "") +
    (S.activeCase ? '<p class="detail-hint">Keep this cell open and switch to another family in Step 1 \u2014 the explanation updates in place.</p>' : "");

  d.querySelector(".detail-close").onclick = function () {
    var btn = byId("node-" + id);
    closeDetail();
    drawEdges();
    if (btn) { btn.focus(); }
  };
}

function positionCaret() {
  var d = byId("cell-detail"), btn = byId("node-" + S.activeNode);
  if (!d || !btn || !d.getBoundingClientRect) { return; }
  var b = btn.getBoundingClientRect(), p = d.getBoundingClientRect();
  var x = Math.min(Math.max(b.left - p.left + b.width / 2, 18), p.width - 18);
  d.style.setProperty("--caret", x + "px");
}

/* ---------- connective tissue ---------- */

function drawEdges() {
  var svg = byId("edges"), map = byId("map");
  if (!svg || !map) { return; }
  if (isNarrow()) { svg.innerHTML = ""; return; }
  var base = map.getBoundingClientRect();
  svg.setAttribute("viewBox", "0 0 " + base.width + " " + base.height);
  svg.setAttribute("width", base.width);
  svg.setAttribute("height", base.height);

  var out = "", i, A, B, a, b, mx, d, lit;
  for (i = 0; i < EDGES.length; i++) {
    A = byId("node-" + EDGES[i].a);
    B = byId("node-" + EDGES[i].b);
    if (!A || !B) { continue; }
    a = centerOf(A, base);
    b = centerOf(B, base);
    mx = (a.x + b.x) / 2;
    d = "M" + a.x + "," + a.y + " C" + mx + "," + a.y + " " + mx + "," + b.y + " " + b.x + "," + b.y;
    lit = (S.activeNode && (EDGES[i].a === S.activeNode || EDGES[i].b === S.activeNode)) ? " lit" : "";
    out += '<path class="' + EDGES[i].type + lit + '" d="' + d + '"/>';
  }
  svg.innerHTML = out;
}

function centerOf(node, base) {
  var r = node.getBoundingClientRect();
  return { x: r.left - base.left + r.width / 2, y: r.top - base.top + r.height / 2 };
}

var resizeBound = false, rt;
function bindResize() {
  if (resizeBound) { return; }
  resizeBound = true;
  window.addEventListener("resize", function () {
    window.clearTimeout(rt);
    rt = window.setTimeout(function () { drawEdges(); positionCaret(); }, 120);
  }, false);
  window.addEventListener("orientationchange", function () {
    window.setTimeout(drawEdges, 250);
  }, false);
  if (document.fonts && document.fonts.ready && document.fonts.ready.then) {
    document.fonts.ready.then(drawEdges);
  }
}

/* ---------- 1. synthesis ---------- */
SCREENS.push(function () {
  var i, rows = "", starters = "", unseen = [];

  for (i = 0; i < CASES.length; i++) {
    var c = CASES[i], seen = S.seen.indexOf(c.id) > -1, n = counts(c);
    if (!seen) { unseen.push(c.who); }
    rows += '<tr class="' + (seen ? "seen" : "unseen") + '">' +
      "<th scope=\"row\">" + esc(c.who) + '<span class="rw">' + esc(c.where) + "</span></th>" +
      '<td><span class="num n-full">' + n.full + "</span></td>" +
      '<td><span class="num n-soft">' + n.soft + "</span></td>" +
      '<td><span class="num n-clash">' + n.clash + "</span></td>" +
      '<td><span class="num n-void">' + n["void"] + "</span></td>" +
      "<td>" + (seen ? esc(c.tag) : '<span class="tiny">Not viewed</span>') + "</td></tr>";
  }

  for (i = 0; i < SYNTHESIS_STARTERS.length; i++) {
    starters += '<option value="' + esc(SYNTHESIS_STARTERS[i]) + '"' +
      (S.synth.pattern === SYNTHESIS_STARTERS[i] ? " selected" : "") + ">" +
      (i === 0 ? "Choose a starter" : esc(SYNTHESIS_STARTERS[i])) + "</option>";
  }

  render(
    '<p class="eyebrow">Synthesis</p>' +
    '<h1 id="synth-title">Four families. One architecture.</h1>' +
    '<hr class="rule">' +
    '<div class="final"><p>Read the four rows together. The instruments did not change between them \u2014 the same eighteen cells were on the map every time. What changed is which ones a state had accepted, and which ones it chose to switch on.</p></div>' +

    '<div class="card"><p class="eyebrow">What the four cases produced</p>' +
    '<h2>Coverage side by side</h2>' +
    '<div class="tablewrap"><table class="cmp"><caption class="sr">Coverage counts across the four situations</caption>' +
    "<thead><tr><th scope=\"col\">Situation</th><th scope=\"col\" class=\"h-full\">Binds</th>" +
    "<th scope=\"col\" class=\"h-soft\">Commits</th><th scope=\"col\" class=\"h-clash\">Contested</th>" +
    "<th scope=\"col\" class=\"h-void\">No provision</th><th scope=\"col\">What decided it</th></tr></thead>" +
    "<tbody>" + rows + "</tbody></table></div>" +
    (unseen.length
      ? '<p class="tiny">You did not open ' + unseen.length + " of the four situations. The counts above are still shown so the comparison is complete, but the reasoning behind them is in the map.</p>"
      : '<p class="tiny">You opened all four situations.</p>') +
    "</div>" +

    '<div class="card tone-purple"><p class="eyebrow purple">Your reading of it</p>' +
    '<h2>Name the pattern</h2>' +
    '<p class="small">There is no answer key for this screen. It is the raw material for a problem statement.</p>' +
    '<div class="field"><label class="fl" for="pattern">The gap that recurred most across these four situations is\u2026</label>' +
    '<select id="pattern">' + starters + "</select></div>" +
    '<div class="field"><label class="fl" for="patternText">Where you saw it \u2014 name the situations and the cells</label>' +
    '<textarea id="patternText" placeholder="For example\u2026">' + esc(S.synth.patternText) + "</textarea></div>" +
    '<div class="field"><label class="fl" for="instrument">The instrument that did the most real work across the four was\u2026</label>' +
    '<input type="text" id="instrument" value="' + esc(S.synth.instrument) + '" placeholder="e.g. a national decree, a bilateral treaty, a regional directive"></div>' +
    '<div class="field"><label class="fl" for="statement">Your problem statement \u2014 a specific governance failure, who it affects, and what follows from it</label>' +
    '<textarea id="statement" placeholder="Name the failure, the population, and the consequence\u2026">' + esc(S.synth.statement) + "</textarea></div>" +
    '<div class="actions"><button class="btn" type="button" id="save">Save and finish</button>' +
    '<button class="btn ghost" type="button" id="print">Print my responses</button>' +
    '<button class="btn ghost" type="button" id="back">Back to the map</button></div>' +
    '<div id="savefb"></div></div>' +

    '<details class="limits"><summary>What this activity does not represent</summary><ul>' +
    limitsHTML() + "</ul></details>" +
    '<p class="sources">' + esc(SOURCES) + "</p>", "synthesis");

  byId("pattern").onchange = function () { S.synth.pattern = this.value; };
  byId("back").onclick = function () { captureSynth(); go(0); };
  byId("print").onclick = function () { captureSynth(); window.print(); };
  byId("save").onclick = function () {
    captureSynth();
    complete();
    byId("savefb").innerHTML =
      '<div class="fb"><p class="small" style="margin:0"><strong>Saved for this session.</strong> ' +
      "Your responses are held in the browser only. Print or copy them if you need them for the worksheet or the problem statement.</p></div>";
    say("Responses saved. Activity complete.");
  };
  focusEl("#synth-title", true);
});

function limitsHTML() {
  var out = "", i;
  for (i = 0; i < LIMITS.length; i++) {
    out += "<li><strong>" + esc(LIMITS[i][0]) + "</strong> " + esc(LIMITS[i][1]) + "</li>";
  }
  return out;
}

function captureSynth() {
  if (byId("pattern")) { S.synth.pattern = byId("pattern").value; }
  if (byId("patternText")) { S.synth.patternText = byId("patternText").value; }
  if (byId("instrument")) { S.synth.instrument = byId("instrument").value; }
  if (byId("statement")) { S.synth.statement = byId("statement").value; }
}

/* ==========================================================
   FLOW
   ========================================================== */

function go(i) {
  S.step = i;
  SCREENS[i]();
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

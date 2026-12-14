/* How a city changed a treaty — interactive case trace */
(function () {
  "use strict";

  /* ---------------- DATA ---------------- */

  var SCALES = {
    city:  { label: "City",              cls: "scale-city",  rank: 0 },
    net:   { label: "City networks",     cls: "scale-net",   rank: 1 },
    state: { label: "Inter-state",       cls: "scale-state", rank: 2 }
  };

  var LADDER = [
    { key: "state", text: "Inter-state negotiation" },
    { key: "net",   text: "Transnational city networks" },
    { key: "city",  text: "City administration" }
  ];

  var STATIONS = [
    {
      year: "Before 2015",
      nav: "Groundwork on the margins",
      title: "Cities work the margins of somebody else's process",
      scale: "city",
      mech: "Advocacy groundwork",
      body: [
        "Long before there was a compact to influence, the United Nations Institute for Training and Research and a handful of pioneering cities were building a case for municipal involvement — largely on the margins of the Global Forum on Migration and Development, an inter-state process where cities had no seat.",
        "The constraints were exactly what you would expect of an actor with no formal standing: limited resources, fragmented organisation, and no dedicated coordination platform. What existed was a relationship network and an argument nobody had yet been forced to answer."
      ],
      shift: "Cities are present at the venue but absent from the text.",
      src: "Thouez & Schweiger 2026, §4.2; Schweiger 2023, pp. 91–96."
    },
    {
      year: "2016–2017",
      nav: "Early drafts, no local language",
      title: "The drafts arrive without local government in them",
      scale: "state",
      mech: "Baseline",
      body: [
        "The New York Declaration set two compacts in motion, and the negotiating architecture that followed was conventional: member states negotiate, a secretariat drafts, and implementation is somebody else's problem later.",
        "Early drafts carried no substantive provision on the institutional role of local authorities. On the question that mattered most to city administrations — who is entitled to walk into a clinic or enrol a child in school — the text left the matter to national discretion. This is the baseline. Everything that follows is measured against it."
      ],
      shift: "The default model is in force: states decide, municipalities implement.",
      src: "Thouez & Schweiger 2026, §4.2.1."
    },
    {
      year: "2017",
      nav: "A withdrawal opens a gap",
      title: "A national withdrawal creates room",
      scale: "state",
      mech: "Opportunity structure",
      body: [
        "In December 2017 the United States withdrew from the compact process under the first Trump administration. The immediate reading was loss: the largest destination country in the world walked out of a negotiation about migration.",
        "The second-order effect was different. The withdrawal altered the diplomatic landscape and created what the literature calls opportunity structures — openings in which non-state and sub-state actors can consolidate advocacy. With no federal delegation speaking for them, American cities began asserting leadership in their own right, and the co-facilitation team, UN actors and philanthropic institutions had reason to help them do it."
      ],
      shift: "A vacancy at the national level becomes an entry point at the municipal one.",
      src: "Thouez & Schweiger 2026, §4.2.1 and §4.2.3; Allen 2017."
    },
    {
      year: "2017–2018",
      nav: "Mobilisation",
      title: "Roughly forty cities file as one",
      scale: "net",
      mech: "Coalition building",
      body: [
        "Through the consultations and intergovernmental negotiations, municipal actors expanded their visibility and coordination sharply. An informal coalition of approximately forty cities, led by New York City, coordinated inputs and submitted consensus-based proposals through the Global Forum process. Metropolis and United Cities and Local Governments played supporting roles; the Mayoral Forum and philanthropic funders worked to institutionalise municipal participation inside an inter-state process.",
        "In parallel, horizontal peer-learning structures were producing governance innovation with no national mandate behind them at all: Solidarity Cities in Europe, City of Sanctuary in the United Kingdom and Ireland. Marvin Rees, then Mayor of Bristol, intervened during formal negotiations to argue for a greater role for local authorities.",
        "The substantive inputs were specific: draft language clarifying the institutional role of local authorities, proposals on service delivery and local implementation, and practice-based evidence on labour-market integration, anti-discrimination measures and municipal identification systems."
      ],
      shift: "Influence is relational, not formal — coordinated submissions and agenda articulation, never a vote.",
      src: "Thouez & Schweiger 2026, §4.2.1 and §4.2.3; Morris, The Guardian, 15 May 2018."
    },
    {
      year: "2018",
      nav: "The contested clause",
      title: "The most contested question in the room",
      scale: "state",
      mech: "Norm entrepreneurship",
      body: [
        "One of the most contested issues in the whole negotiation concerned access to essential services for migrants in irregular status. Several member states — among them the European Union, China and Australia — argued for limiting such access. The underlying dispute was whether the needs of migrants in vulnerable situations could be handled separately from those of asylum seekers and refugees.",
        "Mayors pressed a different point, and pressed it as a matter of operational fact rather than principle: once a person is inside the jurisdiction of a city, the city cannot distinguish between residents on the basis of immigration status when providing basic services. Treating undocumented residents by a different standard produces what municipal officials described as disjunctive effects — a clinic that turns people away still has an epidemic; a school that refuses enrolment still has children out of school."
      ],
      quote: {
        text: "A growing number of mayors have insisted that they cannot distinguish between people in their cities based on their immigration status when providing essential or basic services.",
        cite: "Thouez & Schweiger, From Local Action to Global Influence, 2026"
      },
      shift: "The argument that wins is not a rights claim but an implementation claim.",
      src: "Thouez & Schweiger 2026, §4.2.2."
    },
    {
      year: "December 2018",
      nav: "The insertion",
      title: "The phrase enters the adopted text",
      scale: "state",
      mech: "Codification",
      body: [
        "The Global Compact for Safe, Orderly and Regular Migration was adopted at Marrakech in December 2018 and endorsed by the General Assembly. In the final text, language was included calling for the facilitation of non-discriminatory access — to health services under Objective 15(a), and to public education under Objective 15(f).",
        "The compact is explicitly non-binding, and that limit is real: states made political commitments, not legal obligations. What the formulation did accomplish is narrower and still significant. A service-delivery logic that originated in municipal practice was incorporated into an intergovernmental framework, where it can be cited, measured and invoked. The authors of the study describe cities here as de facto norm-setters inside a highly politicised inter-state negotiation."
      ],
      shift: "Local practice becomes codified international language. This is the moment the direction of influence reverses.",
      src: "GCM, A/RES/73/195, Objective 15(a) and 15(f); Thouez & Schweiger 2026, §4.2.2."
    },
    {
      year: "2019–2021",
      nav: "Institutional embedding",
      title: "The win is converted into machinery",
      scale: "net",
      mech: "Institutional embedding",
      body: [
        "A clause is fragile; a seat is durable. The momentum from the negotiations was channelled into permanent mechanisms: the Mayors Migration Council, the Mayors Mechanism inside the Global Forum on Migration and Development, the inclusion of cities in the Migration Multi-Partner Trust Fund, and — decisively — inclusion in the modalities for the compact's own review process.",
        "In 2021 the UN Secretary-General's report on compact implementation identified local governments as allies to promote and implement the compact. None of this displaced state authority over migration policy. It expanded the governance architecture around it, adding structured channels through which municipal actors participate."
      ],
      shift: "Cities stop needing an opportunity structure, because they now have standing.",
      src: "Thouez & Schweiger 2026, §4.2.3; UNGA 2021; GFMD Mayors Mechanism 2022."
    },
    {
      year: "2020–2021",
      nav: "The pandemic test",
      title: "The clause is tested by an epidemic",
      scale: "city",
      mech: "Downstream consequence",
      body: [
        "Three years after adoption, the provision stopped being a drafting question. During the COVID-19 pandemic it became evident that a vaccination policy reaching only those with legal status would constitute an outright failure at stopping transmission — quite apart from the humanitarian objection.",
        "A virus does not check documents. Excluding undocumented residents from vaccination campaigns would have defeated the public-health objective of the campaigns themselves, and cities were the level of government that had to run them. The norm cities had anchored in 2018 turned out to describe a condition of the policy working at all."
      ],
      quote: {
        text: "Policies that would only vaccinate those with legal status would constitute an utter failure in stopping its propagation, not to mention associated humanitarian imperatives.",
        cite: "Thouez 2022, cited in Thouez & Schweiger 2026"
      },
      shift: "What looked like municipal special pleading in 2018 reads as foresight in 2021.",
      src: "Matlin, Smith & Merone, IJERPH 19:9973, 2022; Thouez & Schweiger 2026, §4.2.2."
    },
    {
      year: "2022",
      nav: "First review forum",
      title: "Cities show up to the first review as a bloc",
      scale: "net",
      mech: "Institutional embedding",
      body: [
        "At the first International Migration Review Forum, the networks built after 2018 coordinated a substantial municipal presence and formalised city commitments to compact implementation. This is the payoff of the embedding work: participation no longer depended on a sympathetic co-facilitator or a national delegation's absence.",
        "The distinction worth holding onto is between visibility and authority. Cities had secured the first and a channel toward the second. They still had no vote."
      ],
      shift: "Participation becomes routine rather than negotiated each time.",
      src: "Mayors Migration Council, IMRF Summary Report 2022."
    },
    {
      year: "4–8 May 2026",
      nav: "Second review forum",
      title: "An organised local and regional delegation",
      scale: "net",
      mech: "Institutional embedding",
      body: [
        "The compact's second quadrennial review closed on 8 May 2026 with the adoption of a Progress Declaration reaffirming that all migrants are rights holders regardless of status — the same principle that entered the text through Objective 15 eight years earlier.",
        "Local and regional governments participated as an organised delegation, and United Cities and Local Governments ran the forum inside a wider campaign it framed as one hundred days of local multilateralism. Meanwhile the United States did not attend, and on 11 May the State Department confirmed it would not associate itself with the outcome, restating its 2017 rejection of the compact.",
        "Set those two facts beside each other. A state declined an obligation it never had, publicly, and the framework proceeded. A tier of government with no formal treaty standing arrived organised, credentialled and campaigning. Eight years on, the actor the model predicted would be absent is the one in the room."
      ],
      shift: "Influence in this system runs upward as well as downward — and by 2026 the upward channel is the more institutionalised of the two.",
      src: "Second International Migration Review Forum, UN General Assembly, New York, 4–8 May 2026; US State Department statement, 11 May 2026."
    }
  ];

  var DOCS = {
    draft: {
      label: "Negotiating draft, 2017",
      title: "What the process started with",
      quote: "<p>States commit to strengthen the capacity of national authorities to provide services to migrants, <strong>in accordance with applicable national legislation and policy</strong>, and to cooperate with relevant stakeholders in the implementation of this Compact.</p>",
      note: "Paraphrase of the drafting position, not a verbatim quotation of any single draft.",
      notes: [
        "No substantive provision on the institutional role of local authorities.",
        "Service access left to national discretion — which in practice means access follows immigration status.",
        "Cities appear, if at all, inside the undifferentiated category of &ldquo;relevant stakeholders&rdquo;.",
        "Several member states, including the European Union, China and Australia, were arguing to limit access for migrants in irregular status."
      ]
    },
    final: {
      label: "Adopted text, December 2018",
      title: "Objective 15 — Provide access to basic services for migrants",
      quote: "<p><strong>15(a)</strong> &mdash; Enact laws and take measures to ensure that service delivery does not amount to discrimination on the grounds of &hellip; migration status &hellip; by incorporating <span class=\"ins\">non-discriminatory access</span> to basic services in&nbsp;national and local legislation.</p><p><strong>15(f)</strong> &mdash; Provide inclusive and equitable quality education to <span class=\"ins\">migrant children and youth</span> &hellip; including by strengthening the capacity of education systems.</p>",
      note: "Abridged from the adopted compact, A/RES/73/195. Thouez and Schweiger identify 15(a) as the health limb and 15(f) as the public-education limb of the non-discriminatory access provision cities carried into the text.",
      notes: [
        "&ldquo;Non-discriminatory access&rdquo; is codified — the phrase mayors had been using about their own clinics and schools.",
        "The institutional role of local authorities is recognised, and cities are named in implementation and review modalities.",
        "Still non-binding: a state may implement, partially implement, or ignore it without legal consequence.",
        "Cities never held a vote. Influence ran through coordinated submissions, coalition-building and agenda articulation."
      ]
    }
  };

  var CHAINS = {
    actual: [
      { when: "2015–2018", title: "Municipal practice", text: "City administrations cannot sort the people at the counter by immigration status and still deliver a functioning clinic, school or shelter. This is not a value statement; it is a description of how service delivery works." },
      { when: "December 2018", title: "Codification", text: "That logic enters the adopted compact as non-discriminatory access to health services and public education, under Objective 15." },
      { when: "2019–2021", title: "Embedding", text: "The Mayors Migration Council, the Mayors Mechanism and inclusion in the review modalities give municipal actors a standing channel rather than a one-off opening." },
      { when: "2020–2021", title: "The pandemic", text: "Vaccination campaigns have to reach everyone present in a jurisdiction to suppress transmission. The compact language, and the municipal networks behind it, supply an established reference point for including undocumented residents." },
      { when: "Outcome", title: "The public-health objective survives contact with reality", text: "Reaching undocumented residents remained difficult and uneven. But the argument for excluding them had already been answered at the level where policy is written, three years before the emergency arrived." }
    ],
    counter: [
      { when: "2015–2018", title: "Municipal practice", text: "Unchanged. Cities still cannot run a clinic that turns residents away and call the result public health." },
      { when: "December 2018", title: "No codification", text: "Objective 15 leaves service access to national legislation and policy. The positions advanced by the European Union, China and Australia carry.", fail: true },
      { when: "2019–2021", title: "Weaker embedding", text: "Without a substantive win to point to, the case for permanent municipal mechanisms is thinner. Cities remain stakeholders, consulted at the discretion of others.", fail: true },
      { when: "2020–2021", title: "The pandemic", text: "The question of whether to vaccinate undocumented residents is opened from scratch, under emergency conditions, in dozens of national capitals at once — with no agreed international reference point and no organised municipal counterparty.", fail: true },
      { when: "Outcome", title: "The campaign defeats its own objective", text: "A vaccination programme that reaches only documented residents leaves reservoirs of transmission untouched. The epidemiological objective fails on its own terms — which is the point of the case: the clause was not a concession to cities, it was a condition of the policy working.", fail: true }
    ]
  };

  var QUIZ = [
    {
      stem: "The compact asks states to incorporate non-discriminatory access to basic services into national <em>and local</em> legislation, and a municipality amends its ordinances to comply.",
      answer: "down",
      fb: "Downward. This is the conventional model working as advertised: an intergovernmental commitment reaching local government, which implements it. Nothing unusual here — which is exactly why the rest of the case is unusual."
    },
    {
      stem: "Roughly forty cities, coordinated by New York City, submit consensus proposals on service delivery and municipal identification systems into the negotiations, and elements appear in the final text.",
      answer: "up",
      fb: "Upward. Municipal practice is translated into codified international language by actors with no vote — the authors call this norm entrepreneurship, or the jurisgenerative function of city networks: contributing to the production of new norms rather than merely applying them."
    },
    {
      stem: "The United States withdraws from the compact process in 2017, and American cities respond by asserting leadership in the negotiations themselves.",
      answer: "up",
      fb: "Upward, though it is the awkward one. The opening was created by a national decision cities did not make and would not have chosen. Influence still travelled upward — but it travelled through a gap in the state-centric system rather than through a door that system had built. Municipal agency here is real and conditional at once."
    },
    {
      stem: "Local and regional governments attend the 2026 review as an organised delegation, inside review modalities that cities helped negotiate in 2018.",
      answer: "up",
      fb: "Upward. And note what has changed since 2018: cities are no longer arguing their way in through someone else's absence. The channel itself is one they built. This is institutional embedding — the most durable of the three mechanisms in the case."
    }
  ];

  var LIMITS = [
    { h: "No formal authority", p: "Cities never voted, and still cannot. Influence was exercised through coordinated submissions, coalition-building and agenda articulation. The compact remains an agreement among states." },
    { h: "The opening was not theirs to make", p: "The decisive shift in the diplomatic landscape was a national withdrawal. Municipal agency was amplified by an opportunity structure cities did not create and could not rely on repeating." },
    { h: "Capacity is wildly uneven", p: "The study draws on cities with resources, autonomy and network access. It does not account for failed initiatives, resistant municipalities, or contexts where municipal capacity is severely constrained. The patterns hold under enabling conditions, not universally." },
    { h: "The trend can reverse", p: "Rising political polarisation and fiscal retrenchment narrow cities' room to manoeuvre, and municipal capacity stays embedded in national legal and fiscal frameworks. Cuts to development, climate and humanitarian funding constrain experimentation and scaling." }
  ];

  /* ---------------- helpers ---------------- */

  function el(tag, cls, html) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    return n;
  }

  /* ---------------- trace ---------------- */

  var railEl = document.getElementById("rail");
  var panelEl = document.getElementById("panel");
  var prevBtn = document.getElementById("prevBtn");
  var nextBtn = document.getElementById("nextBtn");
  var posLabel = document.getElementById("posLabel");
  var progressFill = document.getElementById("progressFill");
  var progressText = document.getElementById("progressText");

  var current = 0;
  var seen = [];

  /* Resume record from the LMS, when the activity is launched inside one.
     Null when it is opened as a plain web page. Reporting to an LMS must
     never be able to stop the activity running, so every call into the
     wrapper is isolated. */
  var resume = null;
  try { if (window.SCORM) resume = window.SCORM.init(); } catch (e) { resume = null; }

  /* Reports progress to the LMS. Safe to call at any time: it no-ops
     when there is no LMS, and when the quiz has not been built yet. */
  function scormSync() {
    try {
      if (!window.SCORM || !window.SCORM.available()) return;
      var done = typeof answered === "number" ? answered : 0;
      var got = typeof correct === "number" ? correct : 0;
      window.SCORM.save({ seen: seen, at: current, ans: picks || [] });
      if (done === QUIZ.length) window.SCORM.score((got / QUIZ.length) * 100);
      if (seen.length === STATIONS.length && done === QUIZ.length) window.SCORM.complete();
    } catch (e) { /* reporting is best-effort; the activity carries on */ }
  }

  STATIONS.forEach(function (s, i) {
    var li = el("li");
    var b = el("button", "station");
    b.type = "button";
    b.id = "st-" + i;
    b.setAttribute("role", "tab");
    b.setAttribute("aria-controls", "panel");
    b.setAttribute("aria-selected", i === 0 ? "true" : "false");
    b.tabIndex = i === 0 ? 0 : -1;
    b.innerHTML =
      '<span class="dot" aria-hidden="true"></span>' +
      '<span class="st-txt"><span class="st-yr">' + s.year + "</span>" +
      '<span class="st-t">' + s.nav + "</span></span>";
    b.addEventListener("click", function () { show(i, true); });
    b.addEventListener("keydown", railKeys);
    li.appendChild(b);
    railEl.appendChild(li);
  });

  function railKeys(e) {
    var keys = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };
    if (keys[e.key]) {
      e.preventDefault();
      var n = (current + keys[e.key] + STATIONS.length) % STATIONS.length;
      show(n, true);
    } else if (e.key === "Home") {
      e.preventDefault(); show(0, true);
    } else if (e.key === "End") {
      e.preventDefault(); show(STATIONS.length - 1, true);
    }
  }

  function ladderHTML(activeKey) {
    var rows = LADDER.map(function (r) {
      var on = r.key === activeKey ? " on" : "";
      return '<li class="' + on.trim() + '"><span class="bar" aria-hidden="true"></span><span>' + r.text + "</span></li>";
    }).join("");
    return '<div class="ladder"><p class="ladder-cap">Scale of action</p><ul>' + rows + "</ul></div>";
  }

  function show(i, focusTab) {
    current = i;
    var s = STATIONS[i];
    var sc = SCALES[s.scale];

    if (seen.indexOf(i) === -1) seen.push(i);

    Array.prototype.forEach.call(railEl.querySelectorAll(".station"), function (b, n) {
      var sel = n === i;
      b.setAttribute("aria-selected", sel ? "true" : "false");
      b.tabIndex = sel ? 0 : -1;
      if (seen.indexOf(n) !== -1) b.classList.add("seen");
    });

    var html =
      '<div class="panel-top">' +
        '<span class="tag tag--date">' + s.year + "</span>" +
        '<span class="tag tag--scale ' + sc.cls + '"><span class="sw-dot" aria-hidden="true"></span>' + sc.label + "</span>" +
        '<span class="tag tag--mech">' + s.mech + "</span>" +
      "</div>" +
      "<h3>" + s.title + "</h3>" +
      ladderHTML(s.scale) +
      '<div class="body">' + s.body.map(function (p) { return "<p>" + p + "</p>"; }).join("") + "</div>";

    if (s.quote) {
      html += '<blockquote class="quote"><p>&ldquo;' + s.quote.text + '&rdquo;</p><cite>' + s.quote.cite + "</cite></blockquote>";
    }
    html +=
      '<div class="shift"><p class="shift-cap">What this moment establishes</p><p>' + s.shift + "</p></div>" +
      '<p class="src-line">' + s.src + "</p>";

    panelEl.innerHTML = html;
    panelEl.setAttribute("aria-labelledby", "st-" + i);

    posLabel.textContent = "Moment " + (i + 1) + " of " + STATIONS.length;
    prevBtn.disabled = i === 0;
    nextBtn.disabled = i === STATIONS.length - 1;

    var pct = Math.round((seen.length / STATIONS.length) * 100);
    progressFill.style.width = pct + "%";
    progressText.textContent = seen.length + " of " + STATIONS.length + " moments opened";

    scormSync();

    if (focusTab) {
      var btn = document.getElementById("st-" + i);
      btn.focus();
      if (window.innerWidth <= 1000 && btn.scrollIntoView) {
        btn.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
      }
    }
  }

  prevBtn.addEventListener("click", function () { if (current > 0) show(current - 1, true); });
  nextBtn.addEventListener("click", function () { if (current < STATIONS.length - 1) show(current + 1, true); });

  show(0, false);

  /* ---------------- clause tracer ---------------- */

  var docEl = document.getElementById("doc");

  function renderDoc(key) {
    var d = DOCS[key];
    docEl.innerHTML =
      '<p class="doc-label">' + d.label + "</p>" +
      "<h3>" + d.title + "</h3>" +
      '<div class="doc-quote">' + d.quote + "</div>" +
      '<ul class="doc-notes">' +
        d.notes.map(function (n) {
          return '<li><span class="bullet" aria-hidden="true">&bull;</span><span>' + n + "</span></li>";
        }).join("") +
      "</ul>" +
      '<p class="src-line">' + d.note + "</p>";
  }

  Array.prototype.forEach.call(document.querySelectorAll("[data-doc]"), function (b) {
    b.addEventListener("click", function () {
      Array.prototype.forEach.call(document.querySelectorAll("[data-doc]"), function (o) {
        var on = o === b;
        o.classList.toggle("is-on", on);
        o.setAttribute("aria-pressed", on ? "true" : "false");
      });
      renderDoc(b.dataset.doc);
    });
  });
  renderDoc("draft");

  /* ---------------- consequence chain ---------------- */

  var chainEl = document.getElementById("chain");

  function renderChain(key) {
    chainEl.innerHTML = CHAINS[key].map(function (s, i) {
      return '<li class="' + (s.fail ? "is-fail" : "") + '">' +
        '<span class="step-n" aria-hidden="true">' + (i + 1) + "</span>" +
        "<div><h3><span class=\"when\">" + s.when + "</span>" + s.title + "</h3><p>" + s.text + "</p></div>" +
      "</li>";
    }).join("");
  }

  Array.prototype.forEach.call(document.querySelectorAll("[data-chain]"), function (b) {
    b.addEventListener("click", function () {
      Array.prototype.forEach.call(document.querySelectorAll("[data-chain]"), function (o) {
        var on = o === b;
        o.classList.toggle("is-on", on);
        o.setAttribute("aria-pressed", on ? "true" : "false");
      });
      renderChain(b.dataset.chain);
    });
  });
  renderChain("actual");

  /* ---------------- direction check ---------------- */

  var quizEl = document.getElementById("quiz");
  var scoreEl = document.getElementById("quizScore");
  var answered = 0, correct = 0;
  var picks = [];
  var cards = [];

  var LABELS = {
    down: "Downward &mdash; global to local",
    up: "Upward &mdash; local to global"
  };

  QUIZ.forEach(function (q, i) {
    var card = el("div", "q");
    var stem = el("p", "q-stem", q.stem);
    var fs = el("fieldset");
    fs.style.border = "0"; fs.style.margin = "0"; fs.style.padding = "0";
    var lg = el("legend", "sr-only", "Direction of influence for statement " + (i + 1));
    lg.style.position = "absolute"; lg.style.left = "-9999px";
    var opts = el("div", "q-opts");

    ["down", "up"].forEach(function (k) {
      var b = el("button", "opt", LABELS[k]);
      b.type = "button";
      b.dataset.k = k;
      b.addEventListener("click", function () { pick(card, q, k, opts, i); });
      opts.appendChild(b);
    });

    fs.appendChild(lg); fs.appendChild(opts);
    card.appendChild(stem); card.appendChild(fs);
    quizEl.appendChild(card);
    cards[i] = { card: card, opts: opts, q: q };
  });

  function pick(card, q, k, opts, i, quiet) {
    if (card.dataset.done) return;
    card.dataset.done = "1";
    var right = k === q.answer;
    answered++; if (right) correct++;
    picks[i] = k;

    Array.prototype.forEach.call(opts.querySelectorAll(".opt"), function (b) {
      b.disabled = true;
      if (b.dataset.k === k) b.classList.add(right ? "picked-right" : "picked-wrong");
      if (!right && b.dataset.k === q.answer) b.classList.add("is-answer");
    });

    var fb = el("div", "fb " + (right ? "ok" : "no"),
      '<span class="verdict">' + (right ? "Correct" : "Not quite") + "</span>" + q.fb);
    fb.setAttribute("role", "status");
    card.appendChild(fb);

    if (answered === QUIZ.length) {
      scoreEl.textContent = correct + " of " + QUIZ.length +
        " correct. Three of the four run upward — which is the whole reason this case is taught: a state-centric model of international governance does not predict any of them.";
    } else {
      scoreEl.textContent = answered + " of " + QUIZ.length + " answered.";
    }

    if (!quiet) scormSync();
  }

  /* Replay a prior attempt handed back by the LMS. */
  try {
  if (resume) {
    if (resume.ans && resume.ans.length) {
      resume.ans.forEach(function (k, i) {
        if (k && cards[i]) pick(cards[i].card, cards[i].q, k, cards[i].opts, i, true);
      });
    }
    if (resume.seen && resume.seen.length) {
      resume.seen.forEach(function (n) {
        if (typeof n === "number" && n >= 0 && n < STATIONS.length && seen.indexOf(n) === -1) seen.push(n);
      });
      show(typeof resume.at === "number" ? resume.at : 0, false);
    }
  }
  } catch (e) { /* a malformed resume record must not block a fresh attempt */ }

  /* ---------------- limits ---------------- */

  document.getElementById("limitList").innerHTML = LIMITS.map(function (l) {
    return "<li><h3>" + l.h + "</h3><p>" + l.p + "</p></li>";
  }).join("");

  /* ---------------- takeaway ---------------- */

  var q1 = document.getElementById("q1");
  var q2 = document.getElementById("q2");
  var copyBtn = document.getElementById("copyBtn");
  var clearBtn = document.getElementById("clearBtn");
  var copyMsg = document.getElementById("copyMsg");

  function flash(msg) {
    copyMsg.textContent = msg;
    window.setTimeout(function () { copyMsg.textContent = ""; }, 3200);
  }

  copyBtn.addEventListener("click", function () {
    var text =
      "HOW A CITY CHANGED A TREATY — my position\n\n" +
      "1. Are cities genuine actors in global migration governance, or effective lobbyists inside a state-run process?\n" +
      (q1.value.trim() || "(not answered)") + "\n\n" +
      "2. When a city guarantees services to residents its national government is trying to remove, whom is it accountable to?\n" +
      (q2.value.trim() || "(not answered)") + "\n";

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        function () { flash("Copied to your clipboard."); },
        function () { fallbackCopy(text); }
      );
    } else {
      fallbackCopy(text);
    }
  });

  function fallbackCopy(text) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.top = "-1000px";
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
    document.body.removeChild(ta);
    flash(ok ? "Copied to your clipboard." : "Copy unavailable — select the text and copy manually.");
  }

  clearBtn.addEventListener("click", function () {
    q1.value = ""; q2.value = ""; flash("Cleared.");
    q1.focus();
  });
})();

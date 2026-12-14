#!/usr/bin/env python3
"""Companion PDF kit for 'Who Is Covered' — facilitator guide, fillable worksheet,
fillable discussion questions, poster. Brand: vivid accents on rules and fills,
charcoal/ink on all type."""

import os, sys
from reportlab.lib.pagesizes import letter, landscape
from reportlab.lib.units import inch
from reportlab.lib import colors
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.enums import TA_LEFT
from reportlab.platypus import (BaseDocTemplate, PageTemplate, Frame, Paragraph,
                                Spacer, Table, TableStyle, PageBreak, KeepTogether,
                                HRFlowable)
from reportlab.pdfgen import canvas as pdfcanvas

OUT = sys.argv[1] if len(sys.argv) > 1 else "."

BLUE      = colors.HexColor("#328CBE")
LIGHTBLUE = colors.HexColor("#64B4E6")
GREEN     = colors.HexColor("#8CC350")
GOLD      = colors.HexColor("#F5AA00")
ORANGE    = colors.HexColor("#F06E05")
PURPLE    = colors.HexColor("#B478B4")
CHARCOAL  = colors.HexColor("#4B4B46")
INK       = colors.HexColor("#1C1C1A")
BLUEINK   = colors.HexColor("#1F6E99")
BODY      = colors.HexColor("#5E5E57")
MUTED     = colors.HexColor("#66665F")
LINE      = colors.HexColor("#E3E3DE")
WASH      = colors.HexColor("#F7F9FB")
ACCENTS   = [BLUE, LIGHTBLUE, GREEN, GOLD, ORANGE, PURPLE]

TITLE = "Who Is Covered"
SUB   = "The Architecture of Global Migration Governance"
ORG   = "Refugees & Migrants in Our Common Home"


def S(name, **kw):
    base = dict(name=name, fontName="Helvetica", fontSize=9.5, leading=14,
                textColor=BODY, spaceAfter=7, alignment=TA_LEFT)
    base.update(kw)
    return ParagraphStyle(**base)

ST = {
    "h1":      S("h1", fontName="Helvetica-Bold", fontSize=23, leading=26, textColor=INK, spaceAfter=6),
    "h2":      S("h2", fontName="Helvetica-Bold", fontSize=13, leading=16, textColor=INK, spaceBefore=14, spaceAfter=6),
    "h3":      S("h3", fontName="Helvetica-Bold", fontSize=10.5, leading=13, textColor=CHARCOAL, spaceBefore=8, spaceAfter=3),
    "eyebrow": S("eyebrow", fontName="Helvetica-Bold", fontSize=7.2, leading=10, textColor=BLUEINK, spaceAfter=6),
    "body":    S("body"),
    "small":   S("small", fontSize=8.6, leading=12.4),
    "tiny":    S("tiny", fontSize=7.6, leading=10.5, textColor=MUTED),
    "li":      S("li", leftIndent=13, bulletIndent=2, spaceAfter=5),
    "cell":    S("cell", fontSize=8.4, leading=11.6),
    "cellb":   S("cellb", fontSize=8.4, leading=11.6, fontName="Helvetica-Bold", textColor=CHARCOAL),
    "cellh":   S("cellh", fontSize=7.2, leading=9.5, fontName="Helvetica-Bold", textColor=colors.white),
    "note":    S("note", fontSize=8.6, leading=12.4, textColor=CHARCOAL),
}


def rainbow(c, x, y, w, h=4.5):
    seg = w / 5.0
    for i, col in enumerate([BLUE, GREEN, GOLD, ORANGE, PURPLE]):
        c.setFillColor(col)
        c.rect(x + i * seg, y, seg, h, stroke=0, fill=1)


def mark(c, x, y, s=22):
    """Compact shield-and-figures mark."""
    c.saveState()
    c.setStrokeColor(BLUE); c.setLineWidth(s * 0.065); c.setFillColor(colors.white)
    p = c.beginPath()
    p.moveTo(x + s / 2, y + s)
    p.lineTo(x + s, y + s * 0.82); p.lineTo(x + s, y + s * 0.42)
    p.curveTo(x + s, y + s * 0.16, x + s * 0.76, y + s * 0.02, x + s / 2, y)
    p.curveTo(x + s * 0.24, y + s * 0.02, x, y + s * 0.16, x, y + s * 0.42)
    p.lineTo(x, y + s * 0.82); p.close()
    c.drawPath(p, stroke=1, fill=1)
    for (fx, fy, col) in [(0.28, 0.56, LIGHTBLUE), (0.5, 0.66, GREEN), (0.72, 0.56, GOLD),
                          (0.37, 0.34, ORANGE), (0.63, 0.34, PURPLE)]:
        c.setFillColor(col)
        c.circle(x + s * fx, y + s * fy, s * 0.062, stroke=0, fill=1)
        c.rect(x + s * fx - s * 0.075, y + s * fy - s * 0.16, s * 0.15, s * 0.10, stroke=0, fill=1)
    c.restoreState()


def make_header_footer(doc_title):
    def draw(c, doc):
        w, h = c._pagesize
        c.saveState()
        mark(c, 0.75 * inch, h - 0.86 * inch, 22)
        c.setFont("Helvetica-Bold", 7.4); c.setFillColor(CHARCOAL)
        c.drawString(0.75 * inch + 30, h - 0.72 * inch, doc_title.upper())
        c.setFont("Helvetica", 6.6); c.setFillColor(MUTED)
        c.drawString(0.75 * inch + 30, h - 0.84 * inch, ORG.upper())
        rainbow(c, 0.75 * inch, h - 0.98 * inch, w - 1.5 * inch, 3)
        c.setStrokeColor(LINE); c.setLineWidth(0.6)
        c.line(0.75 * inch, 0.72 * inch, w - 0.75 * inch, 0.72 * inch)
        c.setFont("Helvetica", 7); c.setFillColor(MUTED)
        c.drawString(0.75 * inch, 0.58 * inch, "%s — %s · Free to reproduce for classroom use" % (TITLE, SUB))
        c.drawRightString(w - 0.75 * inch, 0.58 * inch, "Page %d" % doc.page)
        c.restoreState()
    return draw


def doc_for(path, title, pagesize=letter, top=1.2 * inch):
    d = BaseDocTemplate(path, pagesize=pagesize,
                        leftMargin=0.75 * inch, rightMargin=0.75 * inch,
                        topMargin=top, bottomMargin=0.9 * inch,
                        title="%s — %s" % (TITLE, title), author=ORG, subject=SUB)
    frame = Frame(d.leftMargin, d.bottomMargin, d.width, d.height, id="f")
    d.addPageTemplates([PageTemplate(id="p", frames=[frame], onPage=make_header_footer(title))])
    return d


def rule(color=BLUE, w="100%", th=2.5, space=8):
    return HRFlowable(width=w, thickness=th, color=color, spaceBefore=space, spaceAfter=space,
                      hAlign="LEFT")


def bullets(items, style="li", bullet="•"):
    return [Paragraph(t, ST[style], bulletText=bullet) for t in items]


def table(rows, widths, head=True, headcolor=CHARCOAL, zebra=True):
    data = []
    for i, r in enumerate(rows):
        if i == 0 and head:
            data.append([Paragraph(c, ST["cellh"]) for c in r])
        else:
            data.append([Paragraph(c, ST["cell"]) for c in r])
    t = Table(data, colWidths=widths, repeatRows=1 if head else 0)
    cmds = [("VALIGN", (0, 0), (-1, -1), "TOP"),
            ("LEFTPADDING", (0, 0), (-1, -1), 7), ("RIGHTPADDING", (0, 0), (-1, -1), 7),
            ("TOPPADDING", (0, 0), (-1, -1), 6), ("BOTTOMPADDING", (0, 0), (-1, -1), 6),
            ("LINEBELOW", (0, 0), (-1, -1), 0.5, LINE)]
    if head:
        cmds.append(("BACKGROUND", (0, 0), (-1, 0), headcolor))
    if zebra:
        for i in range(1 if head else 0, len(rows)):
            if i % 2 == (1 if head else 0):
                cmds.append(("BACKGROUND", (0, i), (-1, i), WASH))
    t.setStyle(TableStyle(cmds))
    return t



def chrome(c, title, page_num):
    """Header/footer/rainbow drawn directly on a raw canvas page. Returns the
    y-coordinate content should start at (matches doc_for's top margin)."""
    w, h = letter
    mark(c, 0.75 * inch, h - 0.86 * inch, 22)
    c.setFont("Helvetica-Bold", 7.4); c.setFillColor(CHARCOAL)
    c.drawString(0.75 * inch + 30, h - 0.72 * inch, title.upper())
    c.setFont("Helvetica", 6.6); c.setFillColor(MUTED)
    c.drawString(0.75 * inch + 30, h - 0.84 * inch, ORG.upper())
    rainbow(c, 0.75 * inch, h - 0.98 * inch, w - 1.5 * inch, 3)
    c.setStrokeColor(LINE); c.setLineWidth(0.6)
    c.line(0.75 * inch, 0.72 * inch, w - 0.75 * inch, 0.72 * inch)
    c.setFont("Helvetica", 7); c.setFillColor(MUTED)
    c.drawString(0.75 * inch, 0.58 * inch, "%s — %s · Free to reproduce for classroom use" % (TITLE, SUB))
    c.drawRightString(w - 0.75 * inch, 0.58 * inch, "Page %d" % page_num)
    return h - 1.2 * inch


def field(c, name, x, y, w, h, multiline=False, fontsize=9, tooltip=None, maxlen=None):
    """One fillable text box, styled to match the print rules on the page.
    maxlen=None omits /MaxLen so long reflection answers are never truncated."""
    c.setStrokeColor(colors.HexColor("#9AAAB2")); c.setLineWidth(1)
    c.roundRect(x, y, w, h, 4, stroke=1, fill=0)
    c.acroForm.textfield(
        name=name, value="", x=x + 2, y=y + 2, width=w - 4, height=h - 4,
        borderStyle="solid", borderWidth=0, forceBorder=False, fillColor=colors.white, textColor=INK,
        fontName="Helvetica", fontSize=fontsize, maxlen=maxlen,
        fieldFlags="multiline" if multiline else "",
        tooltip=tooltip or name, annotationFlags="print")


def label_at(c, x, y, text, size=7.2, color=None):
    c.setFont("Helvetica-Bold", size); c.setFillColor(color or MUTED)
    c.drawString(x, y, text)


def para_at(c, x, y, w, text, size=9, leading=None, color=None):
    ls = wrap_text(text, "Helvetica", size, w)
    leading = leading or size * 1.4
    c.setFont("Helvetica", size); c.setFillColor(color or BODY)
    for ln in ls:
        c.drawString(x, y, ln); y -= leading
    return y



def wrap_text(text, font, size, maxw):
    from reportlab.pdfbase.pdfmetrics import stringWidth
    words, out, cur = text.split(), [], ""
    for w in words:
        trial = (cur + " " + w).strip()
        if stringWidth(trial, font, size) <= maxw:
            cur = trial
        else:
            if cur:
                out.append(cur)
            cur = w
    if cur:
        out.append(cur)
    return out


# ============================================================
# Content builders — appended to _base.py to form make_pdfs.py
# ============================================================

TIERS_PDF = [
    ("Global legal instruments", BLUE, [
        ("1951 Refugee Convention & 1967 Protocol", "Treaty"),
        ("Non-refoulement", "Customary + treaty"),
        ("Migrant Workers Convention (1990)", "Treaty"),
        ("Convention on the Rights of the Child", "Treaty"),
        ("Statelessness Conventions (1954 / 1961)", "Treaty"),
        ("Guiding Principles on Internal Displacement", "Soft law"),
    ], "Binding where ratified — and ratification is optional. The gaps are patterned, not random."),
    ("The Global Compacts", LIGHTBLUE, [
        ("Global Compact on Refugees (2018)", "Non-binding"),
        ("Global Compact for Migration (2018)", "Non-binding"),
    ], "Named new problems, including climate displacement. Compel nothing, and can be voted against and then exceeded."),
    ("International organizations", GREEN, [
        ("UNHCR", "Protection mandate"),
        ("IOM", "Migration management"),
        ("ILO", "Labor standards"),
        ("UNRWA", "Palestine refugees only"),
    ], "Presence is not protection. Mandates overlap, and two agencies can pull against each other."),
    ("Regional frameworks", GOLD, [
        ("EU asylum law & Temporary Protection Directive", "Binding regional"),
        ("Cartagena Declaration (1984)", "Regional declaration"),
        ("Regional consultative processes", "Bali / Quito / PIF"),
    ], "Decisive where they exist and binding. Whole regions have no refugee instrument at all."),
    ("Bilateral and national", ORANGE, [
        ("Bilateral agreements", "State to state"),
        ("National status and legal stay", "Domestic law"),
        ("Right to work and movement", "Domestic law"),
    ], "Closest to the person and usually the most binding — and what a decree grants, a decree can withdraw."),
]

POSTER_VERDICTS = {
    "Global legal instruments": "Binding only where ratified.",
    "The Global Compacts": "Name problems. Compel nothing.",
    "International organizations": "Presence is not protection.",
    "Regional frameworks": "Decisive — where they exist.",
    "Bilateral and national": "Closest, most binding, revocable.",
}

POSTER_BLURBS = {
    "Binds": "Legally accepted and usable. Refusal would be a breach of law.",
    "Commits only": "A pledge or presence. Nothing compels the state to follow it.",
    "Contested": "Two bodies pull apart, or the right is withheld in practice.",
    "No provision": "Nothing here. The instrument does not reach this family at all.",
}

CATEGORIES = [
    ("Binds", GREEN, "The state has legally accepted the obligation and the family can use it. Refusal would be a breach of law, not a policy choice."),
    ("Commits only", GOLD, "A pledge, framework or agency presence exists, but nothing compels the state to follow it and no one can be held to account for ignoring it."),
    ("Contested", ORANGE, "Either two bodies claim the same ground and pull against each other, or the obligation exists on paper and is withheld in practice."),
    ("No provision", CHARCOAL, "Nothing here. Not underfunded, not weakly enforced, not slow — the instrument does not reach this family in any form."),
]

CASES_PDF = [
    ("A Rohingya family", "Cox's Bazar, Bangladesh", BLUE, (0, 3, 5, 10),
     "Stateless, eight years in camp, no legal status",
     "\"The refugee regime covers refugees.\" The largest protection crisis in the region sits almost entirely outside protection law, because the host state never joined it.",
     "Bangladesh is not a party to the Convention, so there is no status to apply for. No regional refugee instrument exists in South or Southeast Asia. Statelessness is the defining condition and neither state is party to either statelessness convention. Non-refoulement binds in principle but has no forum."),
    ("A Venezuelan worker", "Cúcuta, Colombia", GREEN, (7, 4, 4, 3),
     "Regularized by national decree, not by asylum",
     "\"Where international law exists, it is used.\" The Convention and Cartagena were both available and both routed around in favor of a domestic decree.",
     "Fewer than one in a hundred Venezuelans went through asylum. Cartagena's broader definition sits in Colombian law and was never applied at scale. The permit that does the work is revocable, and there is no international body to appeal to."),
    ("A Ukrainian family", "Warsaw, Poland", GOLD, (7, 3, 2, 6),
     "Protected in days, by a directive dormant for twenty years",
     "\"States cannot absorb people quickly.\" A directive written in 2001 and never used delivered residence, work, healthcare and schooling within days.",
     "Poland voted against the Global Compact for Migration and then delivered protection far beyond what it asks. The same government conducted pushbacks at the Belarus border in the same year. Capacity was never the constraint."),
    ("A family in Tuvalu", "Funafuti, rising seas", ORANGE, (1, 6, 2, 9),
     "Displacement without a legal category",
     "\"There is a category for everyone.\" Climate displacement has none, and the only door that opens is a bilateral treaty capped at roughly 280 people a year.",
     "No legal category exists for a person displaced by climate change. The statelessness conventions cannot process a state that survives on paper and disappears in fact. Where anything works it is bilateral, small and discretionary."),
]

MISCONCEPTIONS_PDF = [
    ("\"There is no international law on migration.\"",
     "There is a great deal. The point is that it binds unevenly, was written for particular populations at particular moments, and leaves whole categories outside it."),
    ("\"The empty cells mean the system is underfunded.\"",
     "No provision is not weak provision. An empty cell means the instrument does not reach the family in any form — a different problem with a different remedy."),
    ("\"Soft law is useless.\"",
     "The Compacts move money, convene states and name new problems — Objective 2 of the GCM was the first global text to name climate displacement. They still compel nothing, and both facts matter."),
    ("\"Poland's response shows the system works.\"",
     "It shows what the system can do when states switch it on. The same directive was available in 2015 and was not used. The variable is political will, not legal capacity."),
    ("\"Contested just means complicated.\"",
     "It means one of two specific things: two mandates pulling against each other, or a right that exists on paper and is withheld in practice. Ask learners which they are looking at."),
    ("\"The classifications are facts.\"",
     "They are defensible judgments as of mid-2026. A learner who wants to move a cell should be asked for the ratification, the forum and the remedy — which is the real lesson."),
]

QUESTION_THEMES = [
    ("Binding and voluntary", BLUE, [
        "The readout counts only what binds. Why does that distinction matter more than the total number of instruments that mention a population?",
        "Most of the architecture is voluntary. What does a state gain by signing something that compels it to do nothing?",
        "Non-refoulement binds every state as customary law. For the Rohingya family it is marked contested. What is missing that would make it real?",
    ]),
    ("Mandates in conflict", GREEN, [
        "UNHCR and IOM are marked as conflicting in one case and cooperating in another. What determines which relationship a person meets?",
        "In Cox's Bazar the government chose an agency without a protection mandate to lead a protection crisis. What follows from that choice?",
        "Where two bodies claim the same ground, who decides between them — and what happens to the person while they argue?",
    ]),
    ("The politics of activation", GOLD, [
        "The EU Temporary Protection Directive existed for twenty years before it was used. What does its activation in 2022 and non-activation in 2015 tell you?",
        "Colombia had the Refugee Convention and Cartagena available and used a decree instead. What did the state gain, and what did the population lose?",
        "The instrument doing the most work in two of the four cases is domestic or bilateral. What does that suggest about where advocacy effort should go?",
    ]),
    ("Displacement without a category", PURPLE, [
        "There is no legal category for climate displacement. Is the right response a new treaty, a widened definition, or something else entirely?",
        "The statelessness conventions define statelessness by the operation of a state's law. Why can they not reach a state losing its territory?",
        "The Falepili Union opens a door for roughly 280 people a year. Is a small bilateral pathway a solution, a precedent, or a distraction?",
    ]),
]


def build_guide():
    d = doc_for(os.path.join(OUT, "who-is-covered-facilitator-guide.pdf"), "Facilitator guide")
    s = []
    F = s.append
    F(Paragraph("FACILITATOR GUIDE", ST["eyebrow"]))
    F(Paragraph("Who Is Covered", ST["h1"]))
    F(Paragraph("The architecture of global migration governance", S("x", fontSize=11.5, leading=15, textColor=CHARCOAL, spaceAfter=4)))
    F(rule(BLUE, "100%", 4))
    F(Paragraph("Ten to fifteen minutes in the browser. Eighteen instruments across five tiers, reclassified around "
                "four real situations, then a synthesis that asks for a problem statement. Nothing is scored.", ST["note"]))

    F(Paragraph("What the activity does", ST["h2"]))
    F(Paragraph("Learners meet the migration architecture not as an organizational chart but as a question: what does "
                "any of this actually do for a particular person in a particular country? Choosing one of four "
                "situations reclassifies all eighteen cells at once into <b>binds</b>, <b>commits only</b>, "
                "<b>contested</b>, or <b>no provision</b>. A coverage readout counts how many create an obligation the "
                "state must honor.", ST["body"]))
    F(Paragraph("Selecting any cell opens its explanation in place, beneath that row, with the instruments it "
                "implements, overlaps or conflicts with. The argument lands when a learner leaves one cell open and "
                "switches families: the same instrument moves category, and the reason is political rather than legal.", ST["body"]))
    F(Paragraph("The closing synthesis puts the four coverage counts side by side and asks the learner to name the "
                "recurring gap and draft a problem statement from it. That statement is the assessable artifact.", ST["body"]))

    F(Paragraph("The four categories", ST["h2"]))
    F(table([["Category", "What it means"]] + [[c[0], c[2]] for c in CATEGORIES],
            [1.25 * inch, 5.25 * inch]))

    F(PageBreak())
    F(Paragraph("The five tiers", ST["h2"]))
    F(Paragraph("Eighteen cells were chosen because they carry the argument, not because they exhaust the field. "
                "Each tier is a different kind of authority, and they are stacked deliberately: the further down the "
                "map, the closer to the person and — usually — the more binding.", ST["body"]))
    for name, col, items, _verdict in TIERS_PDF:
        block = [Paragraph(name.upper(), ST["h3"]),
                 HRFlowable(width="100%", thickness=3, color=col, spaceBefore=1, spaceAfter=6, hAlign="LEFT")]
        block.append(table([["Instrument", "Kind"]] + [[i[0], i[1]] for i in items],
                           [4.35 * inch, 2.15 * inch], headcolor=CHARCOAL))
        block.append(Spacer(1, 10))
        F(KeepTogether(block))

    F(PageBreak())
    F(Paragraph("The four situations", ST["h2"]))
    F(Paragraph("Each was chosen to break a different assumption. Counts below are the coverage the map produces: "
                "binds / commits / contested / no provision, out of eighteen.", ST["body"]))
    for who, where, col, n, tag, breaks, detail in CASES_PDF:
        block = [Paragraph("%s &nbsp;·&nbsp; %s" % (who.upper(), where.upper()), ST["h3"]),
                 HRFlowable(width="100%", thickness=3, color=col, spaceBefore=1, spaceAfter=6, hAlign="LEFT"),
                 Paragraph("<b>Coverage.</b> %d bind &nbsp;·&nbsp; %d commit only &nbsp;·&nbsp; %d contested "
                           "&nbsp;·&nbsp; %d no provision. &nbsp;<i>%s</i>" % (n[0], n[1], n[2], n[3], tag), ST["small"]),
                 Paragraph("<b>The assumption it breaks.</b> " + breaks, ST["small"]),
                 Paragraph("<b>Where to take it.</b> " + detail, ST["small"]),
                 Spacer(1, 9)]
        F(KeepTogether(block))

    F(PageBreak())
    F(Paragraph("Three session plans", ST["h2"]))
    F(table([["Time", "Shape", "Assessment"],
             ["30 min", "Frame the commitments (3) · assign each quarter of the room one situation and work the map (10) · report counts back and build the comparison on the board (10) · close on the recurring gap and the limits (7).", "Worksheet p.1"],
             ["45 min", "As above, plus the one-cell exercise: everyone opens the same instrument and switches all four families, watching it change category (8), and a small-group question set (7).", "Worksheet p.1–2"],
             ["60 min", "As above, plus drafting: each group writes a problem statement from its gap analysis and defends which cell it would reclassify and why (15).", "Problem statement"]],
            [0.75 * inch, 4.75 * inch, 1.0 * inch]))

    F(Paragraph("The one-cell exercise", ST["h2"]))
    F(Paragraph("The single highest-value five minutes in the module. Have everyone open the same instrument — the "
                "Refugee Convention works well, so does non-refoulement — and then switch between all four families "
                "without closing it. The explanation rewrites in place and the category changes underneath a fixed "
                "instrument. Ask what changed. Nothing about the treaty changed; what changed is which state, which "
                "population, and which political moment.", ST["body"]))

    F(Paragraph("Misconceptions and responses", ST["h2"]))
    for q, a in MISCONCEPTIONS_PDF:
        F(Paragraph("<b>%s</b> %s" % (q, a), ST["small"]))

    F(PageBreak())
    F(Paragraph("Four commitments to state first", ST["h2"]))
    for t in ["<b>Do not let \u201cno system\u201d become \u201cno law.\u201d</b> A great deal of binding law exists. It binds unevenly, and that is the finding.",
              "<b>Treat the classifications as arguable.</b> Ask for the ratification, the forum, and the remedy before agreeing to move a cell.",
              "<b>Resist reading absence as neutrality.</b> Every empty cell is the product of a decision not to ratify, not to activate, or not to extend a category.",
              "<b>Do not let the Ukraine case become a scolding.</b> The response was good and worth defending. The question is why it was available to one population and not others."]:
        F(Paragraph(t, ST["li"], bulletText="\u2022"))

    F(Paragraph("Assessment options", ST["h2"]))
    F(table([["Option", "What it asks for", "Fit"],
             ["Problem statement (300 words)", "A named governance failure, the population it affects, and what follows from it — drawn from the learner's own gap analysis.", "Individual"],
             ["Reclassification defense", "Pick one cell, argue it belongs in a different category, and supply the ratification, forum and remedy.", "Pairs"],
             ["Cross-case memo", "One page identifying the pattern across all four situations and what it implies for where advocacy effort should go.", "Small group"],
             ["New case build", "Apply the eighteen cells to a fifth situation the learner researches, and justify every classification.", "Essay"]],
            [1.6 * inch, 3.85 * inch, 1.05 * inch]))

    F(Paragraph("What this activity does not represent", ST["h2"]))
    for t in ["<b>The map is a simplification.</b> Eighteen cells cannot hold every treaty, agency, court and statute bearing on human movement.",
              "<b>Four situations cannot represent global displacement.</b> Each case is real and also a composite; circumstances within any of these groups differ enormously.",
              "<b>The classifications are judgments, not legal advice.</b> They reflect ratification status, formal mandate and documented practice as of mid-2026.",
              "<b>\u201cContested\u201d is doing a lot of work.</b> It covers mandates in conflict and rights withheld in practice — two different problems.",
              "<b>A map of instruments is not a map of outcomes.</b> Coverage does not predict how a person is actually treated."]:
        F(Paragraph(t, ST["li"], bulletText="\u2022"))
    d.build(s)


def build_worksheet():
    """Fillable AcroForm: coverage log, cross-case gap analysis,
    problem-statement builder. Everything here is completed from the map."""
    path = os.path.join(OUT, "who-is-covered-student-worksheet.pdf")
    W, H = letter
    c = pdfcanvas.Canvas(path, pagesize=letter)
    c.setTitle("%s — Student worksheet" % TITLE); c.setAuthor(ORG); c.setSubject(SUB)
    m = 0.75 * inch
    cw = W - 2 * m

    # ---------------------------------------------------------- page 1
    y = chrome(c, "Student worksheet", 1)
    c.setFillColor(BLUEINK); c.setFont("Helvetica-Bold", 7.2)
    c.drawString(m, y, "STUDENT WORKSHEET · FILLABLE")
    y -= 20
    c.setFillColor(INK); c.setFont("Helvetica-Bold", 23)
    c.drawString(m, y, "Who Is Covered")
    y -= 18
    c.setStrokeColor(GREEN); c.setLineWidth(4); c.line(m, y, m + cw, y)
    y -= 22
    c.setFillColor(CHARCOAL); c.setFont("Helvetica", 9)
    c.drawString(m, y, "This PDF has fillable fields — click any box below and type. Works in Adobe Reader, Preview,")
    y -= 13
    c.drawString(m, y, "and most browsers. Work through it alongside the map.")
    y -= 26

    label_at(c, m, y, "NAME / GROUP"); label_at(c, m + 3.0 * inch, y, "DATE")
    y -= 4
    field(c, "student_name", m, y - 22, 2.85 * inch, 22)
    field(c, "student_date", m + 3.0 * inch, y - 22, cw - 3.0 * inch, 22)
    y -= 46

    c.setFillColor(INK); c.setFont("Helvetica-Bold", 12.5)
    c.drawString(m, y, "Part 1 \u00b7 Coverage log"); y -= 16
    y = para_at(c, m, y, cw, "Work each situation in the map and record the four counts from the readout. Then note "
                "the single instrument that did the most for that family.", size=9.2)
    y -= 8

    lab_w = 1.75 * inch
    num_w = 0.62 * inch
    inst_w = cw - lab_w - num_w * 4
    heads = ["BIND", "COMMIT", "CONTEST", "NONE"]
    c.setFillColor(BLUE); c.rect(m, y - 20, cw, 20, stroke=0, fill=1)
    c.setFillColor(colors.white); c.setFont("Helvetica-Bold", 7.0)
    c.drawString(m + 8, y - 14, "SITUATION")
    c.setFont("Helvetica-Bold", 6.2)
    for j, h in enumerate(heads):
        c.drawCentredString(m + lab_w + j * num_w + num_w / 2, y - 13.5, h)
    c.setFont("Helvetica-Bold", 7.0)
    c.drawString(m + lab_w + 4 * num_w + 8, y - 14, "THE INSTRUMENT THAT DID THE MOST")
    y -= 20
    row_h = 34
    for i, (who, where, col, n, tag, _b, _d) in enumerate(CASES_PDF):
        c.setFillColor(colors.HexColor("#F7F9FB") if i % 2 else colors.white)
        c.rect(m, y - row_h, cw, row_h, stroke=0, fill=1)
        c.setStrokeColor(LINE); c.rect(m, y - row_h, cw, row_h, stroke=1, fill=0)
        c.setFillColor(col); c.rect(m, y - row_h, 5, row_h, stroke=0, fill=1)
        c.setFillColor(CHARCOAL); c.setFont("Helvetica-Bold", 8.2)
        for k, ln in enumerate(wrap_text(who, "Helvetica-Bold", 8.2, lab_w - 18)):
            c.drawString(m + 12, y - 14 - k * 10, ln)
        for j in range(4):
            field(c, "log%d_n%d" % (i + 1, j + 1), m + lab_w + j * num_w + 3, y - row_h + 6, num_w - 6, row_h - 12,
                  fontsize=8.5)
        field(c, "log%d_inst" % (i + 1), m + lab_w + 4 * num_w + 5, y - row_h + 6, inst_w - 10, row_h - 12,
              multiline=True, fontsize=8.2)
        y -= row_h
    y -= 18

    label_at(c, m, y, "WHICH SITUATION'S COVERAGE WAS MOST UNEXPECTED, AND WHY?")
    field(c, "surprise", m, y - 52, cw, 46, multiline=True, fontsize=9)
    y -= 74
    label_at(c, m, y, "WHICH TIER DID THE MOST WORK ACROSS THE FOUR — GLOBAL LAW, COMPACTS, AGENCIES, REGIONAL, OR NATIONAL?")
    field(c, "tier_actual", m, y - 52, cw, 46, multiline=True, fontsize=9)

    # ---------------------------------------------------------- page 2
    c.showPage()
    y = chrome(c, "Student worksheet", 2)
    c.setFillColor(INK); c.setFont("Helvetica-Bold", 12.5)
    c.drawString(m, y, "Part 2 \u00b7 Gap analysis"); y -= 16
    y = para_at(c, m, y, cw, "The hatched cells are the finding. List the instruments marked no provision for each "
                "situation, then look across the columns: which gaps repeat, and which are unique to one case?", size=9.2)
    y -= 8

    col4 = cw / 4.0
    for i, (who, where, col, n, tag, _b, _d) in enumerate(CASES_PDF):
        c.setFillColor(col); c.rect(m + i * col4, y - 18, col4 - (4 if i < 3 else 0), 18, stroke=0, fill=1)
        c.setFillColor(colors.white); c.setFont("Helvetica-Bold", 6.8)
        c.drawString(m + i * col4 + 6, y - 12, who.upper()[:26])
    y -= 18
    box_h = 118
    for i in range(4):
        field(c, "gap_col%d" % (i + 1), m + i * col4, y - box_h, col4 - (4 if i < 3 else 0), box_h,
              multiline=True, fontsize=8.0)
    y -= box_h + 18

    label_at(c, m, y, "GAPS THAT REPEAT ACROSS TWO OR MORE SITUATIONS")
    field(c, "gap_repeat", m, y - 54, cw, 48, multiline=True, fontsize=9)
    y -= 76
    label_at(c, m, y, "A GAP UNIQUE TO ONE SITUATION — AND WHY IT SITS THERE AND NOWHERE ELSE")
    field(c, "gap_unique", m, y - 54, cw, 48, multiline=True, fontsize=9)

    # ---------------------------------------------------------- page 3
    c.showPage()
    y = chrome(c, "Student worksheet", 3)
    c.setFillColor(INK); c.setFont("Helvetica-Bold", 12.5)
    c.drawString(m, y, "Part 3 \u00b7 Build a problem statement"); y -= 16
    y = para_at(c, m, y, cw, "A usable problem statement names a specific governance failure, the population it "
                "affects, and what follows from it. Build it in three parts, then write it out.", size=9.2)
    y -= 12

    prompts = [
        ("The failure — name the instrument or the absence, precisely", 48),
        ("The population — who it affects, and where", 48),
        ("What follows — the concrete consequence for that population", 48),
    ]
    for i, (prompt, ph) in enumerate(prompts):
        label_at(c, m, y, prompt.upper(), size=7.6)
        field(c, "ps_part%d" % (i + 1), m, y - ph - 4, cw, ph, multiline=True, fontsize=9)
        y -= ph + 22

    c.setStrokeColor(LINE); c.setLineWidth(1); c.line(m, y, m + cw, y); y -= 22
    label_at(c, m, y, "YOUR PROBLEM STATEMENT — ONE PARAGRAPH, THE THREE PARTS JOINED UP", size=7.6)
    field(c, "ps_full", m, y - 90, cw, 84, multiline=True, fontsize=9.5)
    y -= 112

    label_at(c, m, y, "ONE CELL YOU WOULD RECLASSIFY — AND THE RATIFICATION, FORUM AND REMEDY THAT WOULD JUSTIFY IT", size=7.6)
    field(c, "reclassify", m, y - 62, cw, 56, multiline=True, fontsize=9)

    try:
        from reportlab.pdfbase.pdfdoc import PDFtrue
        c.acroForm.extras["NeedAppearances"] = PDFtrue
    except Exception:
        pass
    c.showPage(); c.save()


def build_questions():
    """Fillable AcroForm: twelve prompts, each with a response field."""
    path = os.path.join(OUT, "who-is-covered-discussion-questions.pdf")
    W, H = letter
    c = pdfcanvas.Canvas(path, pagesize=letter)
    c.setTitle("%s — Discussion questions" % TITLE); c.setAuthor(ORG); c.setSubject(SUB)
    m = 0.75 * inch
    cw = W - 2 * m
    page = 1

    y = chrome(c, "Discussion questions", page)
    c.setFillColor(BLUEINK); c.setFont("Helvetica-Bold", 7.2)
    c.drawString(m, y, "DISCUSSION QUESTIONS · FILLABLE")
    y -= 20
    c.setFillColor(INK); c.setFont("Helvetica-Bold", 23)
    c.drawString(m, y, "Who Is Covered")
    y -= 18
    c.setStrokeColor(GOLD); c.setLineWidth(4); c.line(m, y, m + cw, y)
    y -= 22
    c.setFillColor(CHARCOAL); c.setFont("Helvetica", 9)
    c.drawString(m, y, "Twelve prompts across four themes, each with a response field you can type into. Have your")
    y -= 13
    c.drawString(m, y, "coverage counts and gap analysis from the map in front of you.")
    y -= 24

    n = 1
    for theme, col, qs in QUESTION_THEMES:
        if y < 3.2 * inch:
            c.showPage(); page += 1
            y = chrome(c, "Discussion questions", page)
        c.setFillColor(CHARCOAL); c.setFont("Helvetica-Bold", 10.5)
        c.drawString(m, y, theme.upper())
        y -= 8
        c.setStrokeColor(col); c.setLineWidth(3); c.line(m, y, m + cw, y)
        y -= 16
        for q in qs:
            lines = wrap_text("%02d.  %s" % (n, q), "Helvetica", 9.2, cw - 4)
            need = len(lines) * 12 + 52
            if y - need < 1.0 * inch:
                c.showPage(); page += 1
                y = chrome(c, "Discussion questions", page)
            c.setFillColor(BODY); c.setFont("Helvetica", 9.2)
            for ln in lines:
                c.drawString(m, y, ln); y -= 12
            y -= 4
            field(c, "q%02d" % n, m, y - 40, cw, 38, multiline=True, fontsize=9)
            y -= 56
            n += 1
        y -= 6

    if y < 2.6 * inch:
        c.showPage(); page += 1
        y = chrome(c, "Discussion questions", page)
    c.setFillColor(CHARCOAL); c.setFont("Helvetica-Bold", 10.5)
    c.drawString(m, y, "CLOSING QUESTION")
    y -= 8
    c.setStrokeColor(CHARCOAL); c.setLineWidth(3); c.line(m, y, m + cw, y)
    y -= 18
    y = para_at(c, m, y, cw, "Every empty cell on the map was left empty by a decision somebody made, or declined to "
                "make. The architecture reaches whom it was built to reach. Who was that — and what would it take to "
                "widen it?", size=9.5, color=CHARCOAL)
    y -= 8
    field(c, "closing", m, y - 74, cw, 68, multiline=True, fontsize=9.5)
    y -= 92
    c.setFillColor(MUTED); c.setFont("Helvetica", 7.6)
    c.drawString(m, y, "No question here has a settled answer. Compare counts before generalizing, and state which conclusions depend on these four cases specifically.")

    try:
        from reportlab.pdfbase.pdfdoc import PDFtrue
        c.acroForm.extras["NeedAppearances"] = PDFtrue
    except Exception:
        pass
    c.showPage(); c.save()


def build_poster():
    """17x11 landscape. Laid out as five full-width tier rows rather than five
    narrow columns, which is what allows the type to be read from a distance."""
    path = os.path.join(OUT, "who-is-covered-poster.pdf")
    W, H = landscape((11 * inch, 17 * inch))
    c = pdfcanvas.Canvas(path, pagesize=(W, H))
    c.setTitle("%s \u2014 Architecture poster" % TITLE)
    c.setAuthor(ORG)
    m = 0.62 * inch
    cw = W - 2 * m

    # ---------------------------------------------------------- header
    mark(c, m, H - m - 54, 54)
    c.setFillColor(INK); c.setFont("Helvetica-Bold", 42)
    c.drawString(m + 70, H - m - 26, "WHO IS COVERED")
    c.setFillColor(CHARCOAL); c.setFont("Helvetica", 16)
    c.drawString(m + 72, H - m - 48, "Eighteen instruments, five tiers \u2014 and what each one actually does for a real family")
    c.setFillColor(MUTED); c.setFont("Helvetica-Bold", 10)
    c.drawRightString(W - m, H - m - 24, ORG.upper())
    c.drawRightString(W - m, H - m - 38, "THE ARCHITECTURE OF GLOBAL MIGRATION GOVERNANCE")
    rainbow(c, m, H - m - 68, cw, 6)

    # ---------------------------------------------------------- geometry
    band_h = 1.72 * inch
    top = H - m - 78
    bottom = m + band_h + 16
    total = top - bottom
    gap = 7
    row_h = (total - gap * 4) / 5.0

    label_w = 3.25 * inch
    grid_x = m + label_w
    grid_w = cw - label_w
    cols = 6
    cell_w = grid_w / cols

    for i, (name, col, items, verdict) in enumerate(TIERS_PDF):
        y = top - i * (row_h + gap) - row_h

        c.setFillColor(colors.white); c.setStrokeColor(LINE); c.setLineWidth(1.2)
        c.rect(m, y, cw, row_h, stroke=1, fill=1)
        c.setFillColor(col); c.rect(m, y, 11, row_h, stroke=0, fill=1)
        c.setStrokeColor(colors.HexColor("#E8EDF0")); c.setLineWidth(1)
        c.line(grid_x - 10, y + 8, grid_x - 10, y + row_h - 8)

        # tier label column — spacing measured against row height so nothing overflows
        c.setFillColor(MUTED); c.setFont("Helvetica-Bold", 10.5)
        c.drawString(m + 26, y + row_h - 20, "TIER %02d" % (i + 1))
        name_lines = wrap_text(name, "Helvetica-Bold", 18, label_w - 44)
        c.setFillColor(INK); c.setFont("Helvetica-Bold", 18)
        ty = y + row_h - 40
        for ln in name_lines:
            c.drawString(m + 26, ty, ln); ty -= 20
        c.setFillColor(CHARCOAL); c.setFont("Helvetica-Oblique", 11.5)
        c.drawString(m + 26, y + 13, POSTER_VERDICTS.get(name, verdict))

        # instruments
        for j, (label, kind) in enumerate(items):
            cx = grid_x + j * cell_w
            c.setFillColor(col); c.circle(cx + 8, y + row_h - 26, 4.5, stroke=0, fill=1)
            c.setFillColor(CHARCOAL); c.setFont("Helvetica-Bold", 13.5)
            ly = y + row_h - 30
            for ln in wrap_text(label, "Helvetica-Bold", 13.5, cell_w - 30):
                c.drawString(cx + 20, ly, ln); ly -= 15
            c.setFillColor(MUTED); c.setFont("Helvetica", 11)
            c.drawString(cx + 20, ly - 3, kind)

    # ---------------------------------------------------------- category band
    by = m
    c.setFillColor(WASH); c.setStrokeColor(LINE); c.setLineWidth(1.2)
    c.rect(m, by, cw, band_h, stroke=1, fill=1)
    c.setFillColor(BLUE); c.rect(m, by + band_h - 9, cw, 9, stroke=0, fill=1)
    c.setFillColor(INK); c.setFont("Helvetica-Bold", 20)
    c.drawString(m + 24, by + band_h - 38, "FOUR CATEGORIES \u2014 AND WHY ONLY THE FIRST ONE COUNTS")
    colw = (cw - 48) / 4.0
    for i, (label, col, blurb) in enumerate(CATEGORIES):
        cx = m + 24 + i * colw
        c.setFillColor(col); c.setStrokeColor(CHARCOAL); c.setLineWidth(1.4)
        c.rect(cx, by + band_h - 64, 32, 14, stroke=1, fill=1)
        c.setFillColor(INK); c.setFont("Helvetica-Bold", 13)
        c.drawString(cx + 41, by + band_h - 61, label.upper())
        c.setFillColor(BODY); c.setFont("Helvetica", 11.5)
        for k, ln in enumerate(wrap_text(POSTER_BLURBS.get(label, blurb), "Helvetica", 11.5, colw - 26)):
            c.drawString(cx, by + band_h - 84 - k * 13.5, ln)
    c.setFillColor(MUTED); c.setFont("Helvetica", 9)
    c.drawString(m + 24, by + 11, "Classifications reflect ratification status, formal mandate and documented practice as of mid-2026. "
                                  "Where an instrument is available but systematically unused or withheld, it is marked contested rather than binding. "
                                  "Free to reproduce for classroom use.")
    c.showPage(); c.save()


if __name__ == "__main__":
    build_guide()
    build_worksheet()
    build_questions()
    build_poster()
    print("PDFs written to", OUT)

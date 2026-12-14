#!/usr/bin/env python3
"""Companion PDF kit for 'Supporting Andres' — facilitator guide, worksheet,
discussion questions, poster. Brand: vivid accents on rules and fills,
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

TITLE = "Supporting Andrés"
SUB   = "A Service-Provider Simulation in Bogotá"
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


DECISIONS = [
    ("Week 1", "A place to land",
     "Transit-accessible apartment · lower-rent walk-up with transport support · temporary host while searching",
     "Accessible, well-connected housing costs more; low-cost housing often excludes people with limited mobility; newcomers lack guarantors and reliable listings.",
     "Ask who absorbs the cost of accessibility when it is not subsidised. Every option here is defensible; each transfers the burden somewhere else — to the budget, to Andrés's body, or to the family's privacy."),
    ("Month 1", "Priorities without a checklist",
     "Immediate informal work · legal guidance and documentation · coordinated family intake",
     "Urgent income can delay regularization; regularization needs time, records and accessible travel; fragmented services make families repeat their story.",
     "This is the speed-versus-durability decision. Note that the coordinated intake still leaves Andrés's own care waiting — coordination redistributes attention, it does not create capacity."),
    ("Month 3", "Livelihood and dignity",
     "Quickest cash-work referral · repair-skills and accessibility plan · mentor-led search for fair employment",
     "Employers can exploit urgent need; training costs and inaccessible workplaces narrow formal options; newcomers lack trusted local work networks.",
     "The program is measured on rapid placements. Ask what the metric rewards, who carries the risk of an informal placement, and whether a recorded placement counts as a livelihood."),
    ("Month 6", "School and care together",
     "Concentrate on the children's enrollment · coordinate school and clinic referrals · partner with a disability-led organization",
     "Caregiving and income pressures push disability care aside; strained services create long, costly access routes; disability supports and migration services are poorly connected.",
     "The third option documents an accommodation request with Andrés rather than for him. Use it to separate service delivery from advocacy, and to ask who holds expertise about his access needs."),
    ("Month 10", "From services to civic space",
     "Venezuelan-led mutual-support circle · co-designed school accessibility project · migrant-local service forum",
     "Trusted social bonds are overlooked as infrastructure; few spaces create sustained contact; participation can be invited without sharing decision power.",
     "Bonding, bridging and power-sharing, in that order. All three are legitimate; the forum option is the only one that risks the organization's own authority, and it is also the only one whose results depend on officials."),
]

DEVELOPMENTS = (
    "Developments are keyed to both the round and the choice, so no two routes are identical. Some help "
    "(a neighbor who connects the family to a parent group, an accessible apprenticeship, a legal clinic "
    "confirming a pathway) and some do not (a landlord demanding a second deposit, a portal that moves online, "
    "an employer lowering the offer after learning Andrés is Venezuelan, a rumor blaming migrants for crime). "
    "None of them is earned by good practice, and that is the pedagogical point: outcomes are not a verdict "
    "on the coordinator."
)

MISCONCEPTIONS = [
    ("“The markers are my score.”",
     "They describe the family's situation, not the quality of the work. A route ending with lower markers may reflect better practice under worse conditions."),
    ("“There must be an optimal path.”",
     "There is not. Every option carries a stated trade-off, and developments are partly independent of the choice."),
    ("“Colombia is unusually generous, so this is a success story.”",
     "Temporary protection at this scale and duration is genuinely unusual. It is also temporary, and status alone does not deliver housing, accessible transport or care."),
    ("“Disability is the health round.”",
     "Mobility shapes housing, transit, work and clinic access simultaneously. If discussion isolates it, name that."),
    ("“The provider is the main character.”",
     "The simulation is built from the coordinator's desk because that is where the decisions sit. Keep asking what the family would say about each one."),
    ("“Informal work is simply bad.”",
     "It pays this week's food. The question is who carries the risk, and what the referral forecloses."),
]


def build_guide():
    d = doc_for(os.path.join(OUT, "supporting-andres-facilitator-guide.pdf"), "Facilitator guide")
    s = []
    F = s.append
    F(Paragraph("FACILITATOR GUIDE", ST["eyebrow"]))
    F(Paragraph("Supporting Andrés", ST["h1"]))
    F(Paragraph("A service-provider simulation in Bogotá", S("x", fontSize=11.5, leading=15, textColor=CHARCOAL, spaceAfter=4)))
    F(rule(BLUE, "100%", 4))
    F(Paragraph("Four to six minutes in the browser. Five service decisions across a family's first year. "
                "Nothing is scored, no route is correct, and the closing screen is the debrief hook.", ST["note"]))

    F(Paragraph("What the activity does", ST["h2"]))
    F(Paragraph("Learners take the role of a family support coordinator at a community-based refugee and newcomer "
                "organization in Bogotá. Andrés has arrived from Venezuela with his wife, Lucía, and two children "
                "aged 8 and 12. A lower-limb injury makes stairs, long walks and extended standing difficult; he uses "
                "a forearm crutch.", ST["body"]))
    F(Paragraph("Each round presents one decision with three defensible options and an explicit trade-off. Choosing "
                "reveals what the decision produced, the barrier it exposed, and an unexpected development driven by "
                "an employer, an institution, a neighbor or a public system. Five family markers — housing, access, "
                "future, health, belonging — move in response.", ST["body"]))
    F(Paragraph(DEVELOPMENTS, ST["body"]))

    F(Paragraph("The five markers", ST["h2"]))
    F(table([["Marker", "Tracks", "Starts at"],
             ["Housing", "Housing and physical mobility — rent against accessibility, stairs, routes, guarantors.", "Unstable"],
             ["Access", "Documentation and service access — status, appointments, records, repeated intake.", "Unstable"],
             ["Future", "Learning and livelihood — informal against formal work, recognition of skills, adapted workstations.", "Unstable"],
             ["Health", "Health and disability support — rehabilitation, coverage, reachable clinics, pain and fatigue.", "Unstable"],
             ["Belonging", "Belonging and positive contact — mutual aid, sustained contact, civic voice, hostile narratives.", "Urgent gap"]],
            [0.9 * inch, 4.5 * inch, 1.1 * inch]))
    F(Paragraph("Markers run in four steps from urgent gap to strong for now. They can fall as well as rise, and they "
                "are labelled in the interface as “not a provider score”.", ST["tiny"]))

    F(PageBreak())
    F(Paragraph("Colombia context you need", ST["h2"]))
    F(Paragraph("Colombia hosts nearly three million Venezuelans. A ten-year temporary protection policy enabled "
                "nearly two million to obtain legal status by early 2025 — an unusually large and unusually long "
                "regularization by international standards. Public unease about jobs, crime and scarce services "
                "coexists with substantial support for migrants' access to schools and health care, and sustained "
                "positive contact is associated with reduced support for exclusion.", ST["body"]))
    F(Paragraph("Three points to hold onto: status is not the same as access; the policy is durable but still "
                "temporary; and attitudes are not fixed, which is why the final round is about civic space rather "
                "than casework.", ST["body"]))
    F(Paragraph("Source: Banulescu-Bogdan, Mora &amp; Tropp, “Why Colombians' Unease about Venezuelan Immigration Has "
                "Not Led to New Restrictions”, Migration Policy Institute, 2025.", ST["tiny"]))

    F(Paragraph("Decision-by-decision debrief map", ST["h2"]))
    for i, (time, name, opts, barriers, debrief) in enumerate(DECISIONS):
        block = [Paragraph("%s &nbsp;·&nbsp; %s" % (time.upper(), name.upper()), ST["h3"]),
                 HRFlowable(width="100%", thickness=3, color=ACCENTS[i], spaceBefore=1, spaceAfter=6),
                 Paragraph("<b>Options.</b> " + opts, ST["small"]),
                 Paragraph("<b>Barriers it exposes.</b> " + barriers, ST["small"]),
                 Paragraph("<b>Where to take it.</b> " + debrief, ST["small"]),
                 Spacer(1, 8)]
        F(KeepTogether(block))

    F(PageBreak())
    F(Paragraph("Three session plans", ST["h2"]))
    F(table([["Time", "Shape", "Assessment"],
             ["30 min", "Frame the commitments (3) · run individually (6) · pair comparison of decision paths and barrier trails (8) · whole group on structural versus individual barriers (10) · close on the limits (3).", "Worksheet p.2"],
             ["45 min", "As above, plus a second run with a deliberately different strategy (6) and small-group work from the discussion sheet (12).", "Worksheet p.2–3"],
             ["60 min", "As above, plus role-mapping: assign groups the employer, the landlord, the clinic, the school and the neighborhood, and have each argue what would have to change on their side (15).", "Carry-forward page"]],
            [0.75 * inch, 4.75 * inch, 1.0 * inch]))

    F(Paragraph("Misconceptions and responses", ST["h2"]))
    for q, a in MISCONCEPTIONS:
        F(Paragraph("<b>%s</b> %s" % (q, a), ST["small"]))

    F(Paragraph("Four commitments to state first", ST["h2"]))
    for t in ["<b>Do not let the provider become the protagonist.</b> The activity sits at the coordinator's desk "
              "because that is where the decisions are, not because that is where the story is.",
              "<b>Do not treat the markers as a score.</b> They describe the family's situation; developments are not earned.",
              "<b>Keep disability in every round.</b> Mobility shapes housing, transit, work and clinic access at once.",
              "<b>Name the policy specifics as Colombian.</b> Resist generalizing temporary protection into “how regularization works”."]:
        F(Paragraph(t, ST["li"], bulletText="•"))

    F(PageBreak())
    F(Paragraph("Assessment options", ST["h2"]))
    F(table([["Option", "What it asks for", "Fit"],
             ["Practice reflection (500 words)", "One decision the learner would make differently, and what structural condition would have to change for the alternative to work.", "Individual"],
             ["Barrier sort", "Sort the learner's own barrier trail into individual, organizational and structural, and justify the boundary cases.", "Pairs"],
             ["Systems memo", "A one-page memo to a fictional funder arguing for one change in how the program is measured.", "Small group"],
             ["Comparative case", "Apply the same five decision points to another context the learner is studying, naming what does not transfer.", "Essay"]],
            [1.6 * inch, 3.85 * inch, 1.05 * inch]))
    F(Paragraph("None of these requires the simulation to be completed in a particular way. Ask learners to bring "
                "their decision path and barrier trail — printed from the closing screen — rather than a result.", ST["small"]))

    F(Paragraph("What this activity does not represent", ST["h2"]))
    for t in ["<b>The family and the organization are composites.</b> Bogotá is real; the policy, labor-market, "
              "service-access and public-attitude dynamics are grounded in the cited research.",
              "<b>One family cannot represent Venezuelan displacement.</b> Age, gender, race, Indigenous identity, "
              "sexuality, prior status and point of entry would each change this journey.",
              "<b>The view is the provider's, which is a limit in itself.</b> The family's own reasoning and "
              "disagreements are mostly off-screen — the distortion person-centered practice works against.",
              "<b>Five decisions cannot model a service system.</b> Real casework runs on caseload maths, funding "
              "cycles, staff turnover and partner politics.",
              "<b>This is not legal, medical or case-management advice.</b> Verify current Colombian requirements "
              "with qualified local practitioners."]:
        F(Paragraph(t, ST["li"], bulletText="•"))

    F(Paragraph("Sources", ST["h2"]))
    F(Paragraph("Global Migration 101 course dossier and student guide; RCUSA, Refugee Congress &amp; ECDC, "
                "<i>Integration Outcomes for Forcibly Displaced Persons</i> (2022); Strang &amp; Ager, “Refugee "
                "Integration: Emerging Trends and Remaining Agendas” (2010); Klarenbeek, “Reconceptualising "
                "Integration as a Two-Way Process” (2021); Ross, McBrien &amp; Byers, “Expanding Educational Access "
                "to Create Self-Sufficiency” (2019); Banulescu-Bogdan, Mora &amp; Tropp (MPI, 2025).", ST["tiny"]))
    d.build(s)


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


def build_worksheet():
    """A genuinely fillable AcroForm: every blank on the printed sheet is a
    typeable text field. Works in Adobe Reader, Preview, and most browsers;
    fields print blank in viewers with no form support."""
    path = os.path.join(OUT, "supporting-andres-student-worksheet.pdf")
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
    c.drawString(m, y, "Supporting Andrés")
    y -= 20
    c.setStrokeColor(GREEN); c.setLineWidth(4); c.line(m, y, m + cw, y)
    y -= 22
    c.setFillColor(CHARCOAL); c.setFont("Helvetica", 9)
    c.drawString(m, y, "This PDF has fillable fields — click any box below and type. Works in Adobe Reader, Preview,")
    y -= 13
    c.drawString(m, y, "and most browsers. Complete part 1 before the simulation; parts 2–4 run alongside it.")
    y -= 26

    label_at(c, m, y, "NAME / GROUP"); label_at(c, m + 3.0 * inch, y, "DATE")
    y -= 4
    field(c, "student_name", m, y - 22, 2.85 * inch, 22)
    field(c, "student_date", m + 3.0 * inch, y - 22, cw - 3.0 * inch, 22)
    y -= 46

    c.setFillColor(INK); c.setFont("Helvetica-Bold", 12.5)
    c.drawString(m, y, "Part 1 · Before you begin"); y -= 16
    y = para_at(c, m, y, cw, "A family arrives in a new city with limited savings, one adult with a mobility "
                "impairment, two school-age children, and no local documents yet. Which three things would "
                "most improve their first year? Rank them 1–3 and say why.", size=9.2)
    y -= 8

    col_rank, col_what = 0.5 * inch, 2.05 * inch
    col_why = cw - col_rank - col_what
    x_what, x_why = m + col_rank, m + col_rank + col_what
    c.setFillColor(GREEN); c.rect(m, y - 20, cw, 20, stroke=0, fill=1)
    c.setFillColor(colors.white); c.setFont("Helvetica-Bold", 7.6)
    c.drawString(m + 8, y - 14, "RANK"); c.drawString(x_what + 8, y - 14, "WHAT YOU WOULD PRIORITIZE")
    c.drawString(x_why + 8, y - 14, "WHY")
    y -= 20
    row_h = 34
    for i in range(3):
        c.setFillColor(colors.HexColor("#F7F9FB") if i % 2 else colors.white)
        c.rect(m, y - row_h, cw, row_h, stroke=0, fill=1)
        c.setStrokeColor(LINE); c.rect(m, y - row_h, cw, row_h, stroke=1, fill=0)
        c.setFillColor(CHARCOAL); c.setFont("Helvetica-Bold", 11)
        c.drawCentredString(m + col_rank / 2, y - row_h / 2 - 4, str(i + 1))
        field(c, "rank%d_what" % (i + 1), x_what + 4, y - row_h + 5, col_what - 8, row_h - 10)
        field(c, "rank%d_why" % (i + 1), x_why + 4, y - row_h + 5, col_why - 8, row_h - 10)
        y -= row_h
    y -= 20

    label_at(c, m, y, "ONE THING YOU ASSUME A SERVICE PROVIDER CAN FIX")
    field(c, "assume_can_fix", m, y - 30, cw, 24)
    y -= 46
    label_at(c, m, y, "ONE THING YOU ASSUME THEY CANNOT")
    field(c, "assume_cannot_fix", m, y - 30, cw, 24)

    # ---------------------------------------------------------- page 2
    c.showPage()
    y = chrome(c, "Student worksheet", 2)
    c.setFillColor(INK); c.setFont("Helvetica-Bold", 12.5)
    c.drawString(m, y, "Part 2 · Decision log"); y -= 16
    y = para_at(c, m, y, cw, "Fill one row per decision as you go. Record your choice, the barrier the "
                "simulation named, and the development that followed.", size=9.2)
    y -= 8

    col_round = 1.05 * inch
    col_choice = (cw - col_round) / 2.0
    col_dev = cw - col_round - col_choice
    x_choice = m + col_round; x_dev = x_choice + col_choice
    c.setFillColor(BLUE); c.rect(m, y - 20, cw, 20, stroke=0, fill=1)
    c.setFillColor(colors.white); c.setFont("Helvetica-Bold", 7.6)
    c.drawString(m + 8, y - 14, "ROUND"); c.drawString(x_choice + 8, y - 14, "YOUR CHOICE & BARRIER")
    c.drawString(x_dev + 8, y - 14, "DEVELOPMENT (SUPPORT / PRESSURE)")
    y -= 20
    row_h = 66
    for i, (time, name, _o, _b, _d) in enumerate(DECISIONS):
        c.setFillColor(colors.HexColor("#F7F9FB") if i % 2 else colors.white)
        c.rect(m, y - row_h, cw, row_h, stroke=0, fill=1)
        c.setStrokeColor(LINE); c.rect(m, y - row_h, cw, row_h, stroke=1, fill=0)
        c.setFillColor(ACCENTS[i]); c.rect(m, y - row_h, 5, row_h, stroke=0, fill=1)
        c.setFillColor(CHARCOAL); c.setFont("Helvetica-Bold", 8.4)
        c.drawString(m + 11, y - 16, time.upper())
        c.setFont("Helvetica", 7.6); c.setFillColor(MUTED)
        for j, ln in enumerate(wrap_text(name, "Helvetica", 7.6, col_round - 18)):
            c.drawString(m + 11, y - 28 - j * 10, ln)
        field(c, "dlog_r%d_choice" % (i + 1), x_choice + 4, y - row_h + 5, col_choice - 8, row_h - 10, multiline=True, fontsize=8.4)
        field(c, "dlog_r%d_dev" % (i + 1), x_dev + 4, y - row_h + 5, col_dev - 8, row_h - 10, multiline=True, fontsize=8.4)
        y -= row_h

    # ---------------------------------------------------------- page 3
    c.showPage()
    y = chrome(c, "Student worksheet", 3)
    c.setFillColor(INK); c.setFont("Helvetica-Bold", 12.5)
    c.drawString(m, y, "Part 3 · Marker movement"); y -= 16
    y = para_at(c, m, y, cw, "At the closing screen, record where each marker finished and note one "
                "decision or development that moved it.", size=9.2)
    y -= 8

    col_mk, col_fin = 1.15 * inch, 1.5 * inch
    col_what2 = cw - col_mk - col_fin
    x_fin = m + col_mk; x_what2 = x_fin + col_fin
    c.setFillColor(PURPLE); c.rect(m, y - 20, cw, 20, stroke=0, fill=1)
    c.setFillColor(colors.white); c.setFont("Helvetica-Bold", 7.6)
    c.drawString(m + 8, y - 14, "MARKER"); c.drawString(x_fin + 8, y - 14, "FINISHED AT")
    c.drawString(x_what2 + 8, y - 14, "WHAT MOVED IT")
    y -= 20
    MK = {"Housing": BLUE, "Access": PURPLE, "Future": GREEN, "Health": ORANGE, "Belonging": GOLD}
    row_h = 30
    for i, mkname in enumerate(["Housing", "Access", "Future", "Health", "Belonging"]):
        c.setFillColor(colors.HexColor("#F7F9FB") if i % 2 else colors.white)
        c.rect(m, y - row_h, cw, row_h, stroke=0, fill=1)
        c.setStrokeColor(LINE); c.rect(m, y - row_h, cw, row_h, stroke=1, fill=0)
        c.setFillColor(MK[mkname]); c.circle(m + 10, y - row_h / 2, 3.6, stroke=0, fill=1)
        c.setFillColor(CHARCOAL); c.setFont("Helvetica-Bold", 9)
        c.drawString(m + 18, y - row_h / 2 - 3, mkname)
        field(c, "mk_%s_finish" % mkname.lower(), x_fin + 4, y - row_h + 5, col_fin - 8, row_h - 10)
        field(c, "mk_%s_what" % mkname.lower(), x_what2 + 4, y - row_h + 5, col_what2 - 8, row_h - 10)
        y -= row_h
    y -= 22

    c.setFillColor(INK); c.setFont("Helvetica-Bold", 12.5)
    c.drawString(m, y, "Part 3b · Sorting the barrier trail"); y -= 16
    y = para_at(c, m, y, cw, "Copy each barrier from your closing screen into one column below. Some belong "
                "in two — mark those with an asterisk and be ready to defend the placement.", size=9.2)
    y -= 8
    col3 = cw / 3.0
    heads = [("Individual / case-level", BLUE), ("Organizational", GREEN), ("Structural", ORANGE)]
    for i, (hd, col) in enumerate(heads):
        c.setFillColor(col); c.rect(m + i * col3, y - 18, col3 - (4 if i < 2 else 0), 18, stroke=0, fill=1)
        c.setFillColor(colors.white); c.setFont("Helvetica-Bold", 7.4)
        c.drawString(m + i * col3 + 7, y - 13, hd.upper())
    y -= 18
    box_h = 76
    for i in range(3):
        field(c, "sort_col%d" % (i + 1), m + i * col3, y - box_h, col3 - (4 if i < 2 else 0), box_h, multiline=True, fontsize=8.6)
    y -= box_h + 16

    label_at(c, m, y, "WHICH COLUMN HOLDS THE MOST ITEMS? WHAT DOES THAT SUGGEST ABOUT WHERE A COORDINATOR'S EFFORT ACTUALLY LANDS?")
    field(c, "sort_q1", m, y - 46, cw, 40, multiline=True, fontsize=9)

    # ---------------------------------------------------------- page 4
    c.showPage()
    y = chrome(c, "Student worksheet", 4)
    c.setFillColor(INK); c.setFont("Helvetica-Bold", 12.5)
    c.drawString(m, y, "Part 3b, continued"); y -= 20
    label_at(c, m, y, "NAME ONE BARRIER YOU FIRST PLACED AS INDIVIDUAL AND THEN MOVED. WHAT CHANGED YOUR MIND?")
    field(c, "sort_q2", m, y - 56, cw, 50, multiline=True, fontsize=9)
    y -= 82

    c.setStrokeColor(LINE); c.setLineWidth(1); c.line(m, y, m + cw, y); y -= 26
    c.setFillColor(INK); c.setFont("Helvetica-Bold", 12.5)
    c.drawString(m, y, "Part 4 · Carry this forward"); y -= 22

    prompts = [
        ("One decision you would make differently, and what would have to be true for the alternative to work", 62),
        ("Where your route and a classmate's route diverged, and whether the difference was the choice or the development", 62),
        ("What the family might say about your five decisions that the simulation never showed you", 62),
        ("One change to how this program is measured that would change practice", 50),
    ]
    for i, (prompt, ph) in enumerate(prompts):
        label_at(c, m, y, prompt.upper(), size=7.6)
        field(c, "carry_q%d" % (i + 1), m, y - ph - 4, cw, ph, multiline=True, fontsize=9)
        y -= ph + 26

    try:
        from reportlab.pdfbase.pdfdoc import PDFtrue
        c.acroForm.extras["NeedAppearances"] = PDFtrue
    except Exception:
        pass
    c.showPage(); c.save()


THEMES = [
    ("Provider power and family choice", BLUE, [
        "The family asks what your organization recommends first. Whose priorities does a service plan encode when income, status and care all compete?",
        "Every option in round one is defensible. Who absorbs the cost of accessibility when it is not subsidised — the budget, Andrés's body, or the family's privacy?",
        "When does asking a family to choose become passing them a decision the organization should have resourced?"]),
    ("Disability and access", ORANGE, [
        "Andrés's mobility shapes housing, transit, work and clinic access at once. What changes if disability access is treated as a condition of every service rather than a referral?",
        "The listed accessible entrance is locked and a transport voucher cannot help with stairs. What is the difference between a service that exists and one that is reachable?",
        "The disability-led partner documents an accommodation request <i>with</i> Andrés rather than <i>for</i> him. Why does that distinction matter to the outcome?"]),
    ("Coordination and fragmentation", GREEN, [
        "A coordinated intake prevents duplicate trips but still leaves Andrés's care waiting. What does coordination redistribute, and what does it fail to create?",
        "A missing record delays a right the family already holds. Where should the burden of proof sit, and who currently carries it?",
        "Your program is measured partly on rapid placements. What does that metric reward, and who carries the risk of an informal one?"]),
    ("Contact, civic space and change", PURPLE, [
        "Sustained positive contact is associated with reduced support for exclusion. What conditions make contact sustained rather than incidental?",
        "Bonding, bridging and power-sharing are all legitimate strategies. Which one risks the organization's own authority, and why might that be the point?",
        "A rumor blames migrants for crime, and neighbors who know the family push back from within. What does that suggest about where anti-migrant narratives are most effectively contested?"]),
]


def build_questions():
    d = doc_for(os.path.join(OUT, "supporting-andres-discussion-questions.pdf"), "Discussion questions")
    s = []
    F = s.append
    F(Paragraph("DISCUSSION QUESTIONS", ST["eyebrow"]))
    F(Paragraph("Supporting Andrés", ST["h1"]))
    F(rule(GOLD, "100%", 4))
    F(Paragraph("Twelve prompts across four themes, plus a closing question. Learners should have their decision "
                "path and barrier trail from the closing screen in front of them.", ST["note"]))
    n = 1
    for i, (theme, col, qs) in enumerate(THEMES):
        if i == 2:
            F(PageBreak())
        F(Paragraph(theme.upper(), ST["h3"]))
        F(HRFlowable(width="100%", thickness=3, color=col, spaceBefore=1, spaceAfter=7))
        for q in qs:
            F(Paragraph("<b>%02d.</b> &nbsp;%s" % (n, q), ST["small"]))
            n += 1
        F(Spacer(1, 8))
    F(Spacer(1, 6))
    F(Paragraph("Closing question", ST["h2"]))
    F(HRFlowable(width="100%", thickness=3, color=CHARCOAL, spaceBefore=1, spaceAfter=7))
    F(Paragraph("A coordinator can resolve a deposit, a referral or an appointment. They cannot resolve a housing "
                "market, an employer's wage discrimination, a locked accessible entrance or a neighborhood rumor. "
                "Given that, what does a service organization owe beyond its caseload — and what would it have to "
                "stop doing to afford it?", ST["note"]))
    F(Spacer(1, 10))
    F(Paragraph("Facilitation note: no question here has a settled answer, and the simulation deliberately produces "
                "different routes. Ask learners to compare paths before generalizing, and to state which of their "
                "conclusions depend on Colombia specifically.", ST["tiny"]))
    d.build(s)


def build_poster():
    path = os.path.join(OUT, "supporting-andres-poster.pdf")
    W, H = landscape((11 * inch, 17 * inch))
    c = pdfcanvas.Canvas(path, pagesize=(W, H))
    c.setTitle("%s — Barriers and responses poster" % TITLE)
    c.setAuthor(ORG)
    m = 0.7 * inch

    mark(c, m, H - m - 46, 46)
    c.setFillColor(INK); c.setFont("Helvetica-Bold", 34)
    c.drawString(m + 60, H - m - 20, "SUPPORTING ANDRÉS")
    c.setFillColor(CHARCOAL); c.setFont("Helvetica", 13)
    c.drawString(m + 62, H - m - 40, "Five service decisions in Bogotá — and the barriers each one exposes")
    c.setFillColor(MUTED); c.setFont("Helvetica-Bold", 8)
    c.drawRightString(W - m, H - m - 20, ORG.upper())
    c.drawRightString(W - m, H - m - 32, "GLOBAL MIGRATION 101 · CITIES, COMMUNITIES, AND INTEGRATION")
    rainbow(c, m, H - m - 60, W - 2 * m, 5)

    panel_top = H - m - 90
    band_h = 2.15 * inch
    panel_h = panel_top - (m + band_h + 26)
    gap = 14
    pw = (W - 2 * m - gap * 4) / 5.0
    MK = {"Housing": BLUE, "Access": PURPLE, "Future": GREEN, "Health": ORANGE, "Belonging": GOLD}

    items = [
        ("WEEK 1", "A place to land",
         "Accessible, well-connected housing costs more. Low-cost housing excludes people with limited mobility. Newcomers lack local guarantors and reliable listings.",
         "Fund the deposit gap, work around the stairs, or wait with a host — each option moves the cost somewhere else.",
         ["Housing", "Health", "Belonging"],
         "The building elevator fails. Repairs are delayed, and a transport voucher cannot help Andrés get down the stairs."),
        ("MONTH 1", "Priorities, not a checklist",
         "Urgent income delays regularization. Records, appointments and accessible travel take time. Fragmented services make families repeat their story.",
         "Income first, status first, or coordination first. Coordination redistributes attention; it does not create capacity.",
         ["Access", "Future", "Health"],
         "A required step moves online. The office can provide Wi-Fi, but the site is still not accessible and staff cannot bypass it."),
        ("MONTH 3", "Livelihood and dignity",
         "Employers can exploit urgent need. Training costs and inaccessible workplaces narrow formal options. Newcomers lack trusted local work networks.",
         "A recorded placement is not a livelihood. Ask what the metric rewards, and who carries the risk of an informal referral.",
         ["Future", "Access", "Belonging"],
         "After learning Andrés is Venezuelan, an employer offers less than advertised and calls it a favor."),
        ("MONTH 6", "School and care together",
         "Caregiving and income pressures push disability care aside. Nominally available services stay physically unreachable. Records interrupt care.",
         "Coordinate, specialize, or share the work with a disability-led partner who documents the request with him rather than for him.",
         ["Health", "Access", "Belonging"],
         "The listed accessible entrance is locked. An advance call does not prevent the delay, and the appointment slot is missed."),
        ("MONTH 10", "From services to civic space",
         "Trusted bonds are overlooked as infrastructure. Few spaces create sustained contact. Participation can be invited without sharing power.",
         "Bonding, bridging, power-sharing. Only one of the three risks the organization's own authority.",
         ["Belonging", "Access", "Future"],
         "A rumor blames migrants for crime. Parents who know the family push back from within the community."),
    ]

    for i, (time, name, barrier, response, mks, devex) in enumerate(items):
        x = m + i * (pw + gap)
        y = panel_top - panel_h
        c.setFillColor(colors.white); c.setStrokeColor(LINE); c.setLineWidth(1.2)
        c.rect(x, y, pw, panel_h, stroke=1, fill=1)
        c.setFillColor(ACCENTS[i]); c.rect(x, panel_top - 9, pw, 9, stroke=0, fill=1)
        c.setFillColor(CHARCOAL); c.setFont("Helvetica-Bold", 9)
        c.drawString(x + 14, panel_top - 30, time)
        c.setFillColor(INK); c.setFont("Helvetica-Bold", 15)
        ty = panel_top - 52
        for word_line in wrap_text(name, "Helvetica-Bold", 15, pw - 28):
            c.drawString(x + 14, ty, word_line); ty -= 17
        c.setStrokeColor(ACCENTS[i]); c.setLineWidth(3)
        c.line(x + 14, ty - 6, x + 14 + 46, ty - 6)
        ty -= 30
        c.setFillColor(MUTED); c.setFont("Helvetica-Bold", 7.4)
        c.drawString(x + 14, ty, "WHAT THE PERIOD EXPOSES"); ty -= 14
        c.setFillColor(BODY); c.setFont("Helvetica", 9)
        for word_line in wrap_text(barrier, "Helvetica", 9, pw - 28):
            c.drawString(x + 14, ty, word_line); ty -= 12
        ty -= 12
        c.setFillColor(MUTED); c.setFont("Helvetica-Bold", 7.4)
        c.drawString(x + 14, ty, "WHAT A COORDINATOR CAN DO"); ty -= 14
        c.setFillColor(BODY); c.setFont("Helvetica", 9)
        for word_line in wrap_text(response, "Helvetica", 9, pw - 28):
            c.drawString(x + 14, ty, word_line); ty -= 12

        ty -= 14
        c.setFillColor(MUTED); c.setFont("Helvetica-Bold", 7.4)
        c.drawString(x + 14, ty, "AN UNEXPECTED DEVELOPMENT"); ty -= 14
        c.setFillColor(CHARCOAL); c.setFont("Helvetica-Oblique", 8.6)
        for word_line in wrap_text(devex, "Helvetica-Oblique", 8.6, pw - 28):
            c.drawString(x + 14, ty, word_line); ty -= 11.5

        c.setStrokeColor(LINE); c.setLineWidth(0.8)
        c.line(x + 14, y + 46, x + pw - 14, y + 46)
        c.setFillColor(MUTED); c.setFont("Helvetica-Bold", 7.4)
        c.drawString(x + 14, y + 30, "MARKERS IN PLAY")
        cx = x + 14
        for mk_name in mks:
            c.setFillColor(MK[mk_name]); c.circle(cx + 3.5, y + 15, 3.5, stroke=0, fill=1)
            c.setFillColor(CHARCOAL); c.setFont("Helvetica-Bold", 8)
            c.drawString(cx + 11, y + 12, mk_name)
            cx += 11 + c.stringWidth(mk_name, "Helvetica-Bold", 8) + 13

    by = m
    c.setFillColor(WASH); c.setStrokeColor(LINE); c.setLineWidth(1.2)
    c.rect(m, by, W - 2 * m, band_h, stroke=1, fill=1)
    c.setFillColor(BLUE); c.rect(m, by + band_h - 7, W - 2 * m, 7, stroke=0, fill=1)
    c.setFillColor(INK); c.setFont("Helvetica-Bold", 15)
    c.drawString(m + 20, by + band_h - 32, "WHAT AN INDIVIDUAL SERVICE RESPONSE REACHES — AND WHAT IT DOES NOT")
    left = ["Deposits, transport and appointment logistics",
            "Referrals, interpretation and coordination between partners",
            "Recognition of prior skills and adapted workstations",
            "Relationships that outlast a funding cycle"]
    right = ["Housing markets and the price of accessibility",
             "Employer wage discrimination and informal contracts",
             "Waitlists, portals and locked accessible entrances",
             "Neighborhood narratives about who belongs"]
    c.setFont("Helvetica-Bold", 9); c.setFillColor(GREEN)
    c.drawString(m + 20, by + band_h - 56, "WITHIN REACH")
    c.setFillColor(ORANGE)
    c.drawString(W / 2 + 10, by + band_h - 56, "BEYOND IT — AND STILL THE PRACTICE")
    c.setFont("Helvetica", 9.5); c.setFillColor(BODY)
    for i, t in enumerate(left):
        c.drawString(m + 20, by + band_h - 78 - i * 16, "•  " + t)
    for i, t in enumerate(right):
        c.drawString(W / 2 + 10, by + band_h - 78 - i * 16, "•  " + t)
    c.setFont("Helvetica", 7.5); c.setFillColor(MUTED)
    c.drawString(m + 20, by + 14, "Andrés, Lucía and the service organization are fictional composites. Bogotá, the policy and the "
                                  "public-attitude dynamics are grounded in Banulescu-Bogdan, Mora & Tropp (MPI, 2025). Free to reproduce for classroom use.")
    c.showPage(); c.save()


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


if __name__ == "__main__":
    build_guide()
    build_worksheet()
    build_questions()
    build_poster()
    print("PDFs written to", OUT)

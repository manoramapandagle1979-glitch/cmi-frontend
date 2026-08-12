/**
 * Full detail pages for the six service lines in the client's Home Page
 * Workflow brief. Each key is a single path segment, so app/[...legacy] can
 * resolve them without dedicated route files.
 *
 * TODO(client): this copy was drafted from CMI's existing site voice and the
 * one-line descriptions in the brief. It needs sign-off from the service
 * owners before launch — particularly deliverables and engagement lengths.
 */

export type SolutionDetail = {
  eyebrow: string;
  title: string;
  intro: string;
  /** Short proof points rendered under the hero. */
  facts: { label: string; value: string }[];
  overview: string;
  /** "What you get" — concrete outputs. */
  deliverables: { title: string; body: string }[];
  /** "Who this is for" — buyer signals. */
  audience: string[];
  /** Ordered engagement steps. */
  process: { title: string; body: string }[];
  cta: { title: string; body: string };
};

export const solutions: Record<string, SolutionDetail> = {
  "strategic-advisory": {
    eyebrow: "Strategic advisory & retainers",
    title: "Continuous analyst access, not a one-off deliverable",
    intro:
      "A retained relationship with the CMI research desk, for teams whose market questions arrive faster than a single commissioned study can answer them.",
    facts: [
      { label: "Engagement", value: "6 or 12 months" },
      { label: "Format", value: "Named analyst team" },
      { label: "Cadence", value: "Monthly working sessions" },
    ],
    overview:
      "Most strategy teams do not have one market question — they have a rolling set of them, and each is urgent when it lands. A retainer puts a named analyst team alongside yours for the year: they hold the context, maintain the models, and answer the next question without a fresh scoping cycle every time. Between scheduled updates you can raise ad-hoc queries, request a data cut, or ask for a read on a competitor announcement.",
    deliverables: [
      { title: "Quarterly market updates", body: "Re-based sizing and forecast for your core markets, with the assumptions that changed since the last cycle called out explicitly." },
      { title: "Ad-hoc analyst queries", body: "A defined allowance of short-turnaround questions — a competitor move, a pricing signal, a regulatory change — answered in days, not weeks." },
      { title: "Monthly working sessions", body: "A standing call with the analysts who built the models, to test your assumptions rather than just receive theirs." },
      { title: "Annual deep dive", body: "One full-scope study per year on the question that matters most, included within the retainer." },
    ],
    audience: [
      "Corporate strategy teams with a rolling planning cycle",
      "Investor relations and corporate development functions",
      "Product organisations tracking several adjacent markets at once",
      "Teams that have outgrown buying syndicated reports one at a time",
    ],
    process: [
      { title: "Scope the coverage", body: "We agree which markets, geographies, and competitors sit inside the retainer, and what an ad-hoc query means in practice." },
      { title: "Build the baseline", body: "The first six weeks establish the models and source library your team will work from for the rest of the engagement." },
      { title: "Run the cadence", body: "Quarterly updates, monthly sessions, and ad-hoc queries operate against that baseline." },
      { title: "Review and re-scope", body: "At the midpoint we revisit coverage, because the questions you started with are rarely the questions you end with." },
    ],
    cta: {
      title: "Discuss a retained arrangement",
      body: "Tell us which markets you need held under continuous coverage and how your planning cycle runs. We will propose a scope and cadence.",
    },
  },

  "mergers-acquisitions": {
    eyebrow: "Mergers & acquisitions",
    title: "Commercial due diligence that survives the investment committee",
    intro:
      "Independent market and customer evidence for private equity firms, venture investors, and corporate M&A teams working to a deal timetable.",
    facts: [
      { label: "Turnaround", value: "2–6 weeks" },
      { label: "Evidence base", value: "Primary + bottom-up modelling" },
      { label: "Output", value: "IC-ready pack" },
    ],
    overview:
      "Diligence fails on the assumptions nobody stress-tested. CMI builds an independent view of the target's market: how large it actually is on a bottom-up basis, how fast it is really growing, how concentrated the customer base is, what the replacement cycle looks like, and which competitive dynamics could break the plan. We work to the deal calendar and flag the findings that move valuation first, rather than saving them for the final report.",
    deliverables: [
      { title: "Bottom-up market model", body: "Size and growth built from units, pricing, and installed base rather than accepted from the target's own materials." },
      { title: "Customer and channel interviews", body: "Direct conversations with buyers, distributors, and specifiers to test demand durability and switching behaviour." },
      { title: "Competitive positioning read", body: "Where the target genuinely wins, where it is exposed, and which competitor moves would hurt most." },
      { title: "Downside scenarios", body: "The assumptions with the greatest valuation sensitivity, modelled explicitly rather than described in prose." },
    ],
    audience: [
      "Private equity and growth equity funds in exclusivity",
      "Venture investors assessing a later-stage round",
      "Corporate development teams evaluating a bolt-on",
      "Lenders and advisers needing an independent market view",
    ],
    process: [
      { title: "Deal-timetable scoping", body: "We start from your IC date and work backwards, agreeing what must be answered versus what is nice to have." },
      { title: "Rapid baseline", body: "Secondary research and desk modelling establish the shape of the market inside the first week." },
      { title: "Primary programme", body: "Targeted interviews test the specific assumptions the thesis depends on." },
      { title: "Interim and final read-outs", body: "You hear material findings as they emerge, not at the end. The final pack is built for the committee." },
    ],
    cta: {
      title: "Brief us on a live deal",
      body: "Share the sector, the timetable, and the thesis you need tested. We will confirm feasibility and scope within one working day.",
    },
  },

  "market-entry-gtm": {
    eyebrow: "Market entry & GTM expansion",
    title: "Feasibility and regional strategy before the budget is committed",
    intro:
      "Structured evidence on whether a market is worth entering, and if so, through which channel, at which price, and against which incumbents.",
    facts: [
      { label: "Typical scope", value: "3–10 countries" },
      { label: "Duration", value: "6–12 weeks" },
      { label: "Output", value: "Scored entry model" },
    ],
    overview:
      "Entry decisions usually stall on comparability: each country is researched differently, so the options cannot be ranked against one another. CMI builds a single scoring model applied consistently across every market in scope — demand, channel access, regulatory burden, competitive intensity, and cost to serve — then supports it with a country evidence pack that explains the score rather than just asserting it.",
    deliverables: [
      { title: "Comparative scoring model", body: "One framework applied identically across all candidate markets, with the weightings visible and adjustable." },
      { title: "Country evidence packs", body: "Demand drivers, regulation, route-to-market structure, and competitive field for each market assessed." },
      { title: "Channel and partner mapping", body: "Who actually controls access in each geography, and what partnering with them requires." },
      { title: "Entry-mode recommendation", body: "Direct, partner, distributor, or acquisition — with the trade-offs stated and the cost implications modelled." },
    ],
    audience: [
      "Companies taking an established product into new geographies",
      "Teams choosing between several expansion candidates",
      "Businesses testing a new customer segment in a familiar market",
      "Boards asking for evidence before releasing expansion budget",
    ],
    process: [
      { title: "Define the screen", body: "We agree the criteria that actually matter for your product and the weighting each should carry." },
      { title: "Long-list assessment", body: "A broad, shallow pass narrows the candidate set on consistent criteria." },
      { title: "Short-list deep dive", body: "The surviving markets get primary research, channel interviews, and competitive detail." },
      { title: "Entry recommendation", body: "A ranked view with the entry mode, sequencing, and the conditions that would change the answer." },
    ],
    cta: {
      title: "Scope a market-entry study",
      body: "Tell us the product, the candidate geographies, and the decision date. We will propose a screening framework.",
    },
  },

  "competitor-intelligence": {
    eyebrow: "Competitor intelligence & dashboards",
    title: "Competitive tracking that stays current between studies",
    intro:
      "Continuous monitoring of the competitors that matter, delivered into Power BI or Tableau so the intelligence lives where your team already works.",
    facts: [
      { label: "Refresh", value: "Monthly or quarterly" },
      { label: "Integration", value: "Power BI · Tableau" },
      { label: "Coverage", value: "Named competitor set" },
    ],
    overview:
      "A competitive landscape chapter is accurate on the day it ships and decaying by the next quarter. CMI maintains a live competitor set for you instead: product launches, pricing moves, capacity changes, partnership announcements, hiring signals, and financial disclosures, normalised into a structured feed. It arrives as a dashboard your team can filter, not a PDF someone has to read.",
    deliverables: [
      { title: "Structured competitor database", body: "A consistent record per competitor — products, pricing, footprint, positioning — maintained rather than snapshotted." },
      { title: "Power BI / Tableau integration", body: "The dataset delivered into your existing BI environment, so it sits alongside your own commercial data." },
      { title: "Movement alerts", body: "Notification when a tracked competitor makes a move that crosses a threshold you have defined." },
      { title: "Periodic analyst commentary", body: "What the movements mean, written by the analyst maintaining the set — the interpretation the raw feed cannot supply." },
    ],
    audience: [
      "Product and pricing teams operating in fast-moving categories",
      "Commercial leaders who need a defensible view of competitive position",
      "Strategy functions preparing board or investor updates",
      "Organisations already invested in Power BI or Tableau",
    ],
    process: [
      { title: "Define the competitor set", body: "Which companies, which product lines, which geographies — and which signals count as material." },
      { title: "Build the schema", body: "We structure the data model against how your team will actually query it." },
      { title: "Backfill and baseline", body: "Historic movements are loaded so trends are visible from day one, not twelve months in." },
      { title: "Operate and review", body: "Scheduled refreshes, alerting, and a periodic review of whether the tracked set is still the right one." },
    ],
    cta: {
      title: "See a dashboard walkthrough",
      body: "Tell us who you compete with and which BI tool you use. We will demonstrate the tracking model against your category.",
    },
  },

  "primary-research-surveys": {
    eyebrow: "Primary research & B2B expert surveys",
    title: "Talk to the people who actually decide",
    intro:
      "Qualitative KOL interviews and structured B2B surveys, recruited against a specification you approve before fieldwork begins.",
    facts: [
      { label: "Formats", value: "Depth interviews · surveys" },
      { label: "Recruitment", value: "Screened to spec" },
      { label: "Fieldwork", value: "3–8 weeks" },
    ],
    overview:
      "Secondary research tells you what a market has done. Primary research tells you what the people inside it are about to do. CMI recruits key opinion leaders, specifiers, procurement decision-makers, channel partners, and end users against a screening specification you sign off, then runs the fieldwork and delivers both the analysis and the underlying transcripts or response data.",
    deliverables: [
      { title: "Approved screening specification", body: "Role, seniority, company profile, and category involvement agreed in writing before anyone is recruited." },
      { title: "Depth interview programme", body: "Semi-structured KOL and decision-maker conversations, run by analysts who understand the category." },
      { title: "Structured survey instrument", body: "Quantified buyer surveys where sample size matters more than depth, with the instrument tested before launch." },
      { title: "Analysis plus raw evidence", body: "Findings and implications, delivered with the transcripts or response dataset so you can interrogate them yourself." },
    ],
    audience: [
      "Teams whose question cannot be answered from published sources",
      "Product groups validating demand before a build decision",
      "Investors seeking independent customer references",
      "Marketing functions testing positioning with real buyers",
    ],
    process: [
      { title: "Agree the question", body: "We define what a useful answer looks like before designing the instrument to produce it." },
      { title: "Specify and recruit", body: "You approve the screener; we recruit and verify every participant against it." },
      { title: "Run fieldwork", body: "Interviews and surveys are executed with progress visible throughout, not reported at the end." },
      { title: "Analyse and deliver", body: "Findings, implications, and the underlying evidence, presented in a working session." },
    ],
    cta: {
      title: "Design a primary programme",
      body: "Describe who you need to hear from and what you need to learn. We will propose a sample specification and method.",
    },
  },

  "financial-research-support": {
    eyebrow: "Financial research support services",
    title: "Analyst capacity that extends your finance team",
    intro:
      "Modelling, benchmarking, company profiling, and recurring reporting support for investment, corporate finance, and equity research functions.",
    facts: [
      { label: "Model", value: "Project or dedicated" },
      { label: "Coverage", value: "Public + private" },
      { label: "Delivery", value: "Your templates" },
    ],
    overview:
      "Finance teams rarely lack analytical judgement — they lack the hours to assemble the inputs that judgement operates on. CMI supplies that capacity: comparable company sets, financial models built to your conventions, industry benchmarking, company profiles, and the recurring packs that consume a disproportionate share of an analyst's week. Work is delivered in your templates and to your house standards.",
    deliverables: [
      { title: "Comparable company analysis", body: "Peer sets constructed, screened, and maintained with the selection logic documented." },
      { title: "Financial models", body: "Operating and valuation models built to your conventions, with assumptions traceable to sources." },
      { title: "Company and sector profiles", body: "Standardised profiles covering strategy, financials, footprint, and recent developments." },
      { title: "Recurring reporting packs", body: "Weekly, monthly, or quarterly packs produced to a fixed template and calendar." },
    ],
    audience: [
      "Investment and equity research teams with coverage backlogs",
      "Corporate finance functions running lean during peak cycles",
      "Family offices and smaller funds without in-house research capacity",
      "Firms seeking a flexible alternative to permanent headcount",
    ],
    process: [
      { title: "Understand your conventions", body: "We start from your existing templates and standards rather than imposing ours." },
      { title: "Pilot a workstream", body: "A defined first deliverable establishes quality expectations before scaling." },
      { title: "Scale the arrangement", body: "Project-based work or a dedicated analyst, depending on how predictable the volume is." },
      { title: "Quality review", body: "Every deliverable passes senior review before it reaches you, as with all CMI work." },
    ],
    cta: {
      title: "Discuss research support",
      body: "Tell us which workstreams are consuming your team's time. We will propose a delivery model and a pilot.",
    },
  },
};

export const solutionSlugs = Object.keys(solutions);

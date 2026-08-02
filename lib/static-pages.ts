export type StaticPageSection = {
  title: string;
  body: string;
  points?: string[];
};

export type StaticPage = {
  title: string;
  intro: string;
  summary: string;
  sections: StaticPageSection[];
  cta?: { title: string; body: string; href: string; label: string };
};

export const staticPages: Record<string, StaticPage> = {
  "about-us": {
    title: "Market intelligence with a clear line of sight",
    intro: "Custom Market Insights is an independent research and advisory company serving teams that need a defensible view of markets, competitors, customers, and growth.",
    summary: "Our published reports and custom assignments combine disciplined secondary research, direct industry conversations, and transparent market models.",
    sections: [
      { title: "What we study", body: "CMI covers established and emerging markets across healthcare, technology, energy, materials, consumer industries, manufacturing, mobility, and the built environment." },
      { title: "How clients use our work", body: "Teams use our research to evaluate market entry, set product priorities, prepare investment cases, benchmark competitors, and test commercial assumptions." },
      { title: "A practical working relationship", body: "We define the question before the scope, keep assumptions visible, and give clients direct access to the people responsible for the analysis." },
    ],
    cta: { title: "Bring us the question behind the brief.", body: "We will help you identify the most useful report, data cut, or custom research approach.", href: "/contact-us", label: "Talk with an analyst" },
  },
  "why-us": {
    title: "Research built around the decision",
    intro: "CMI combines structured market evidence with direct industry conversations, giving decision-makers a view they can examine, challenge, and use.",
    summary: "Our work is designed for teams evaluating market entry, product investment, competitive positioning, and long-range planning.",
    sections: [
      { title: "Evidence before assertion", body: "We document the study period, market boundaries, assumptions, and source logic behind every forecast.", points: ["80+ paid and public data sources", "Primary interviews with market participants", "Cross-checked estimates and scenario review"] },
      { title: "Useful depth", body: "Reports connect market size to the forces behind it, including regulation, technology adoption, supply constraints, and competitive activity.", points: ["Regional and country-level views", "Company profiles and strategic developments", "Segment-level growth analysis"] },
      { title: "Analyst access", body: "Clients can discuss scope, assumptions, and customization requirements directly with the research team before and after purchase." },
    ],
    cta: { title: "Put a market question on our desk.", body: "Tell us the decision, geography, and timeline. We will recommend the right report or a custom research scope.", href: "/contact-us", label: "Discuss your research need" },
  },
  "company-overview": {
    title: "An independent market research and advisory company",
    intro: "Custom Market Insights supports strategy teams, investors, consultants, and operators with market forecasts, competitive intelligence, and tailored research.",
    summary: "CMI Consulting LLC serves clients across major industries and international markets from its research and client-support operations.",
    sections: [
      { title: "What we do", body: "We publish syndicated market studies and complete custom assignments for questions that need a narrower product, region, customer, or competitor focus.", points: ["Market sizing and forecasting", "Competitive and channel intelligence", "Opportunity assessment", "Commercial due diligence"] },
      { title: "Who we work with", body: "Our clients range from growing specialist companies to multinational enterprises, advisory firms, financial sponsors, and public institutions." },
      { title: "How we work", body: "Each engagement starts with a clear decision context. Analysts then define the market, assemble secondary evidence, conduct primary research, model the findings, and submit the work to quality review." },
    ],
  },
  "our-team": {
    title: "A multidisciplinary research team",
    intro: "CMI assignments bring together industry analysts, research associates, data specialists, editors, and client-service professionals.",
    summary: "The team is organized around sector knowledge and a shared research method, with senior review at the key stages of every study.",
    sections: [
      { title: "Sector analysts", body: "Analysts track market structure, technology, regulation, demand patterns, and company activity within their assigned industries." },
      { title: "Research and data", body: "Research associates build source libraries, conduct interviews, normalize data, and support forecasting and triangulation." },
      { title: "Review and client service", body: "Editors test clarity and consistency while client-service teams manage scope, delivery, and post-purchase questions." },
    ],
    cta: { title: "Interested in working with CMI?", body: "We welcome researchers and client-focused professionals who value careful evidence and clear communication.", href: "/careers", label: "View careers" },
  },
  "our-clients": {
    title: "Research for teams making consequential choices",
    intro: "Our clients use CMI research to validate assumptions, prioritize markets, compare competitors, and prepare investment or operating plans.",
    summary: "Engagements are structured around the business question, with delivery formats and analyst support matched to the way each team works.",
    sections: [
      { title: "Corporate strategy", body: "Market-entry, portfolio, product, partnership, and capacity decisions supported by consistent market evidence." },
      { title: "Investors and advisors", body: "Commercial due diligence, market attractiveness, growth-risk analysis, and portfolio monitoring for investment teams and consultants." },
      { title: "Sales and product teams", body: "Customer segmentation, channel assessment, competitive benchmarking, and demand analysis for go-to-market planning." },
    ],
  },
  locations: {
    title: "Global coverage, direct client support",
    intro: "CMI researches markets across North America, Europe, Asia Pacific, Latin America, and the Middle East and Africa.",
    summary: "Regional work combines local market sources with a consistent global methodology, making cross-market comparisons easier to use.",
    sections: [
      { title: "North America", body: "Client support and market coverage across the United States, Canada, and Mexico." },
      { title: "Europe and Asia Pacific", body: "Country-level research across major developed and emerging markets, supported by regional source and interview networks." },
      { title: "Growth markets", body: "Coverage across Latin America, the Middle East, and Africa for teams evaluating expansion, partnerships, and demand." },
    ],
    cta: { title: "Need a country-specific view?", body: "Share the markets and segments you need to compare, and our team will confirm available coverage.", href: "/contact-us", label: "Request regional coverage" },
  },
  "business-consulting": {
    title: "Business consulting grounded in market evidence",
    intro: "Our consulting work connects external market intelligence to a specific commercial decision, operating question, or investment thesis.",
    summary: "Assignments are scoped around the decision and delivered with the evidence, model, and recommendations needed by the working team.",
    sections: [
      { title: "Growth strategy", body: "Assess adjacent markets, customer needs, route-to-market options, and the conditions required for expansion.", points: ["Market prioritization", "Product and portfolio assessment", "Go-to-market planning"] },
      { title: "Competitive strategy", body: "Compare business models, product positions, capabilities, pricing signals, and recent strategic activity." },
      { title: "Investment support", body: "Test the size, durability, and risk profile of a market through commercial due diligence and scenario analysis." },
    ],
    cta: { title: "Start with the decision you need to make.", body: "We will translate it into a focused research and advisory scope.", href: "/contact-us", label: "Request consulting support" },
  },
  "consultancy-services": {
    title: "Advisory support for a specific market decision",
    intro: "CMI consulting assignments turn a broad business question into a focused evidence plan, market model, and decision-ready recommendation.",
    summary: "The scope can extend an existing report or begin with a market, customer, competitor, channel, or investment question unique to your team.",
    sections: [
      { title: "Opportunity assessment", body: "Prioritize markets, customer groups, applications, and routes to market using comparable demand, competition, and risk signals." },
      { title: "Competitive intelligence", body: "Build a structured view of competitor positions, capabilities, product portfolios, partnerships, pricing signals, and recent activity." },
      { title: "Commercial due diligence", body: "Test market size, growth durability, adoption drivers, constraints, and scenarios against an investment thesis." },
    ],
    cta: { title: "Define the decision, then define the research.", body: "Share your objective, geography, and timing. We will propose a focused scope.", href: "/contact-us", label: "Request a consulting scope" },
  },
  "research-methodology": {
    title: "A research method built for scrutiny",
    intro: "Every CMI study moves through market definition, source collection, primary research, modeling, triangulation, and senior review.",
    summary: "The exact source mix changes by market, but the standard does not: boundaries, assumptions, and forecast logic must remain clear.",
    sections: [
      { title: "Define the market", body: "Analysts establish the product or service boundary, applications, customer groups, geography, units, base year, and forecast period before estimation begins." },
      { title: "Build and test the evidence", body: "Public records, company disclosures, trade data, paid databases, and expert interviews are compared for consistency and gaps.", points: ["Top-down and bottom-up estimation", "Demand-side and supply-side checks", "Company and channel validation"] },
      { title: "Model, review, and update", body: "Forecasts connect historical evidence to adoption, pricing, capacity, regulation, and macroeconomic conditions. Senior reviewers challenge the model before publication." },
    ],
    cta: { title: "Need to examine the assumptions?", body: "Ask for a sample or discuss the methodology for a specific report with our research team.", href: "/contact-us", label: "Discuss a study" },
  },
  "case-studies": {
    title: "Research applied to real commercial questions",
    intro: "Selected engagement patterns show how CMI structures evidence for strategy, investment, product, and market-entry teams.",
    summary: "Client identities and sensitive figures remain confidential. These examples describe the question, research approach, and decision supported.",
    sections: [
      { title: "Prioritizing expansion markets", body: "A manufacturer needed to compare demand, channel access, regulation, and competitive intensity across eight countries. CMI built a common scoring model and country evidence packs." },
      { title: "Testing an investment thesis", body: "An investor needed an independent view of market size, customer concentration, replacement cycles, and downside scenarios. Interviews and bottom-up modeling identified the assumptions with the greatest valuation impact." },
      { title: "Reframing a product portfolio", body: "A product team needed to distinguish high-growth applications from large but mature segments. Segment forecasts and buyer interviews informed the roadmap and sales priorities." },
    ],
    cta: { title: "Have a question that does not fit a standard report?", body: "Describe the decision and the evidence you already have. We will identify the remaining research gap.", href: "/contact-us", label: "Plan custom research" },
  },
  "how-to-order": {
    title: "Order the report and license your team needs",
    intro: "Choose a report, confirm the license and delivery format, then complete payment or request an invoice from our client-service team.",
    summary: "If the published scope is close but not exact, ask about customization before ordering.",
    sections: [
      { title: "Choose a report", body: "Review the report description, table of contents, study period, segments, and geography. Request a sample if you need to inspect the structure first." },
      { title: "Confirm access", body: "Tell us whether the report is for one user, a department, or a wider organization. We will confirm the appropriate license and any customization." },
      { title: "Pay and receive delivery", body: "Complete secure online payment or request an invoice. Digital files are released after payment confirmation and any required license details are complete." },
    ],
    cta: { title: "Need help before ordering?", body: "Our client-service team can confirm scope, format, license, and delivery timing.", href: "/contact-us", label: "Ask an order question" },
  },
  "delivery-formats": {
    title: "Research formatted for the way your team works",
    intro: "Standard report delivery includes a publication file, with data tables or presentation support available according to the selected product and license.",
    summary: "Available formats are confirmed on the report page or by the client-service team before purchase.",
    sections: [
      { title: "PDF report", body: "A structured publication containing the study scope, methodology, market estimates, forecast analysis, segment views, regional coverage, and company analysis." },
      { title: "Data workbook", body: "Selected reports can include spreadsheet tables for approved market estimates and forecasts, making internal analysis and charting easier." },
      { title: "Presentation and analyst support", body: "Custom engagements may include presentation-ready findings, working sessions, and analyst walkthroughs based on the agreed scope." },
    ],
  },
  "privacy-policy": {
    title: "Privacy policy",
    intro: "CMI collects and uses personal information to answer enquiries, provide research services, process transactions, operate this website, and meet legal obligations.",
    summary: "We limit collection to information relevant to these purposes and apply reasonable administrative and technical safeguards.",
    sections: [
      { title: "Information we collect", body: "This can include contact and company details, enquiry content, order and billing records, site interactions, communication preferences, and information submitted during recruitment." },
      { title: "How information is used", body: "We use information to respond to requests, deliver and support purchases, improve our services, prevent misuse, maintain records, and send permitted business communications." },
      { title: "Choices and requests", body: "You may ask about access, correction, deletion, or communication preferences by emailing support@custommarketinsights.com. Some records may be retained where required by law or contract." },
    ],
  },
  "terms-conditions": {
    title: "Terms and conditions",
    intro: "These terms govern access to the CMI website and the use of research, data, and services supplied by CMI Consulting LLC.",
    summary: "A report order or consulting agreement may include additional scope, license, payment, and delivery terms.",
    sections: [
      { title: "Permitted use", body: "Content may be used only within the license purchased or the written agreement signed with CMI. Reproduction, resale, redistribution, or publication requires prior written permission." },
      { title: "Orders and delivery", body: "Prices, taxes, currency, license type, delivery timing, and customization are confirmed at checkout, on an invoice, or in a statement of work." },
      { title: "Research limitations", body: "Market estimates and forecasts are based on available evidence and stated assumptions. They are provided for business planning and do not guarantee future results." },
    ],
  },
  "return-policy": {
    title: "Return and refund policy",
    intro: "Market research publications are information products delivered digitally. Once access or files have been supplied, orders are generally final.",
    summary: "We encourage buyers to review the scope, table of contents, sample, license, and delivery format before purchase.",
    sections: [
      { title: "Before delivery", body: "Contact client service immediately if an order was placed in error. We will review cancellation requests that arrive before the report or access credentials are released." },
      { title: "After delivery", body: "Refunds are not normally available after digital delivery because the licensed research has already been made accessible." },
      { title: "Delivery issues", body: "If files are incomplete, damaged, or materially different from the confirmed order, notify us promptly. We will investigate and provide a correction or replacement where appropriate." },
    ],
  },
  "channel-analytics": {
    title: "See how demand moves through the channel",
    intro: "Channel analytics helps teams understand where products are discovered, specified, purchased, and supported across complex routes to market.",
    summary: "The work combines market evidence, channel interviews, competitor signals, and customer behavior to expose gaps and opportunities.",
    sections: [
      { title: "Channel mapping", body: "Identify the distributors, marketplaces, integrators, specifiers, and direct routes that shape market access." },
      { title: "Partner assessment", body: "Compare partner reach, specialization, customer mix, service capability, and strategic fit." },
      { title: "Performance signals", body: "Build a practical view of channel contribution, coverage gaps, conflict, and investment priorities." },
    ],
  },
  careers: {
    title: "Build careful research that people can use",
    intro: "CMI is interested in analysts, researchers, editors, and client-service professionals who are curious about markets and exacting about evidence.",
    summary: "We value structured thinking, clear writing, source discipline, and the ability to turn complex findings into useful conclusions.",
    sections: [
      { title: "Research and analysis", body: "Work across secondary research, expert interviews, market models, forecasting, and competitive analysis." },
      { title: "Editorial and data", body: "Improve the consistency, clarity, structure, and visual communication of research deliverables." },
      { title: "Client service", body: "Help clients define requirements, navigate the research catalog, and coordinate custom assignments." },
    ],
    cta: { title: "Introduce yourself.", body: "Send your résumé and a short note describing the markets or research methods you know best.", href: "mailto:support@custommarketinsights.com", label: "Email the CMI team" },
  },
  disclaimer: {
    title: "Disclaimer",
    intro: "CMI research is prepared for informational and business-planning purposes. It does not constitute legal, financial, investment, or medical advice.",
    summary: "Forecasts and estimates reflect the sources, assumptions, and conditions available at the time of publication.",
    sections: [
      { title: "Use of information", body: "Clients remain responsible for decisions made using CMI publications or advisory work. Market conditions can change and actual results may differ from forecasts." },
      { title: "Sources and third parties", body: "CMI uses sources believed to be reliable, including public records, paid databases, company materials, and interviews. Third-party names and marks remain the property of their owners." },
      { title: "Availability", body: "CMI may revise, correct, update, or withdraw content when new information becomes available." },
    ],
  },
  "gdpr-policy": {
    title: "GDPR and data protection",
    intro: "CMI processes personal data for legitimate business purposes, client service, research operations, recruitment, and legal compliance.",
    summary: "We aim to collect only the information needed for a stated purpose and to retain it only as long as necessary.",
    sections: [
      { title: "Information we process", body: "This may include business contact details, enquiry content, transaction records, communication preferences, and recruitment information submitted by an applicant." },
      { title: "Your choices", body: "Where applicable, individuals may request access, correction, deletion, restriction, portability, or withdrawal of consent." },
      { title: "Contact", body: "Questions or requests about personal data can be sent to support@custommarketinsights.com. We may need to verify identity before completing a request." },
    ],
  },
};

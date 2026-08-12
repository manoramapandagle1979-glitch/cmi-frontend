export const contact = {
  email: "support@custommarketinsights.com",
  phoneDisplay: "+1 737 734 2707",
  phoneHref: "+17377342707",
  // TODO(client): confirm the registered office address shown in the footer.
  address: ["Custom Market Insights", "1968 S. Coast Hwy #3556", "Laguna Beach, CA 92651, United States"],
  linkedin: "https://www.linkedin.com/company/custom-market-insights/",
};

/**
 * The seven "Solutions" entries from the client's Home Page Workflow brief.
 * Each slug is a single path segment so the existing [...legacy] catch-all
 * resolves it straight out of lib/static-pages.ts — no new route files.
 */
export const solutionLinks = [
  {
    href: "/strategic-advisory",
    label: "Strategic Advisory & Retainers",
    detail: "Recurring growth support and continuous analyst access",
  },
  {
    href: "/mergers-acquisitions",
    label: "Mergers & Acquisitions",
    detail: "Commercial due diligence for PE/VC firms and corporate M&A teams",
  },
  {
    href: "/market-entry-gtm",
    label: "Market Entry & GTM Expansion",
    detail: "Feasibility assessment and regional go-to-market strategy",
  },
  {
    href: "/competitor-intelligence",
    label: "Competitor Intelligence & Dashboards",
    detail: "Dynamic tracking with Power BI and Tableau integration",
  },
  {
    href: "/primary-research-surveys",
    label: "Primary Research & B2B Expert Surveys",
    detail: "Qualitative KOL interviews and structured buyer surveys",
  },
  {
    href: "/financial-research-support",
    label: "Financial Research Support Services",
    detail: "Modelling, benchmarking and investor-grade research support",
  },
  {
    href: "/our-team",
    label: "Meet the Analysts",
    detail: "The research team behind every CMI study",
  },
];

export const industries = [
  { name: "Aerospace & Defense", slug: "aerospace-defense", detail: "Aircraft, defense systems, space and security" },
  { name: "Agriculture", slug: "agriculture", detail: "Inputs, equipment, crops and agricultural technology" },
  { name: "Automotive", slug: "automotive", detail: "Mobility, components, EVs and transportation" },
  { name: "Chemicals and Materials", slug: "chemicals-materials", detail: "Chemicals, polymers and advanced materials" },
  { name: "Consumer Goods", slug: "consumer-goods", detail: "Retail, beauty, household and lifestyle markets" },
  { name: "Energy & Power", slug: "energy-power", detail: "Renewables, storage, utilities and fuels" },
  { name: "Food & Beverages", slug: "food-beverages", detail: "Ingredients, processing, packaging and consumer demand" },
  { name: "Healthcare", slug: "healthcare", detail: "Biotechnology, diagnostics, devices and care delivery" },
  { name: "Industrial Automation & Equipment", slug: "industrial-automation-equipment", detail: "Machinery, robotics, controls and manufacturing" },
  { name: "Packaging & Transport", slug: "packaging-transport", detail: "Packaging systems, logistics and freight" },
  { name: "Semiconductors & Electronics", slug: "semiconductors-electronics", detail: "Chips, components, devices and electronic systems" },
  { name: "Specialty & Fine Chemicals", slug: "specialty-fine-chemicals", detail: "High-value formulations and specialty applications" },
  { name: "Technology", slug: "technology", detail: "AI, cloud, software and digital infrastructure" },
  { name: "Water & Sludge Treatment", slug: "water-sludge-treatment", detail: "Water systems, treatment technology and infrastructure" },
];

export const companyLinks = [
  { href: "/about-us", label: "About CMI" },
  { href: "/why-us", label: "Why CMI" },
  { href: "/research-methodology", label: "Research methodology" },
  { href: "/consultancy-services", label: "Consultancy services" },
  { href: "/case-studies", label: "Case studies" },
];

export const policyLinks = [
  { href: "/how-to-order", label: "How to order" },
  { href: "/delivery-formats", label: "Delivery formats" },
  { href: "/disclaimer", label: "Disclaimer" },
  { href: "/gdpr-policy", label: "GDPR policy" },
  { href: "/privacy-policy", label: "Privacy policy" },
  { href: "/terms-conditions", label: "Terms & conditions" },
  { href: "/return-policy", label: "Return policy" },
];

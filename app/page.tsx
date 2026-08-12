import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, Database, ShieldCheck, Sparkles, Target } from "lucide-react";
import { ReportCard } from "@/components/ReportCard";
import { TrendingReports, type TrendingTab } from "@/components/TrendingReports";
import { Faq, type FaqItem } from "@/components/Faq";
import { listContent, listContentCategories, listContentPage } from "@/lib/api/content";
import { industries } from "@/lib/site-data";

const featuredIndustries = ["Healthcare", "Technology", "Energy & Power", "Consumer Goods", "Automotive"]
  .map((name) => industries.find((industry) => industry.name === name))
  .filter((industry): industry is (typeof industries)[number] => Boolean(industry));

const clientVoices = [
  { quote: "The report gave our team a clear view of market history, forecast assumptions, and the forces changing competitive position.", name: "Senior VP, strategic business development", sector: "Industrial technology" },
  { quote: "CMI made the regional differences easy to examine and gave us the detail needed to challenge our own planning assumptions.", name: "Commercial strategy director", sector: "Renewable energy" },
  { quote: "The analyst discussion after delivery helped us connect the market model to the specific product decision in front of us.", name: "Portfolio lead", sector: "Healthcare" },
];

const marketBriefs = [
  { date: "Jul 2026", category: "Healthcare", title: "Hospital capital equipment decisions shift toward long-term accountability", href: "/blog" },
  { date: "Jun 2026", category: "Case study", title: "A clearer quarterly portfolio tracking and valuation process for private equity", href: "/case-studies" },
  { date: "Jun 2026", category: "Case study", title: "Building a reliable India VC deal-flow and startup screening system", href: "/case-studies" },
];

const faqs: FaqItem[] = [
  { q: "What does a CMI report include?", a: "Every report covers revenue estimation and forecast, company profiles, the competitive landscape, growth factors and recent trends, segmented by product, application and region." },
  { q: "Can I request a sample before buying?", a: "Yes. Request a free sample for any report and review the scope and table of contents before committing." },
  { q: "What licence types are available?", a: "Reports are available as single-user, team, or enterprise licences. Final payment is handled securely after your order request is reviewed." },
  { q: "Do you take on custom research mandates?", a: "Our consultancy practice builds bespoke studies, competitive benchmarking, and market-entry work on top of the syndicated catalog." },
  { q: "How current is the data?", a: "Reports are re-based with the latest published year as the base year and a multi-year forecast window, with interim updates when market conditions shift materially." },
];

export default async function Home() {
  const [reports, categories] = await Promise.all([
    listContent("reports", 6),
    listContentCategories("reports"),
  ]);

  const topCategories = [...categories].sort((a, b) => b.count - a.count).slice(0, 5);
  const tabReportLists = await Promise.all(topCategories.map((category) => listContentPage("reports", 4, 0, { category: category.slug })));
  const trendingTabs: TrendingTab[] = topCategories.map((category, index) => ({
    slug: category.slug,
    label: category.name,
    reports: tabReportLists[index].items,
  }));

  return (
    <main className="flex flex-col gap-5">
      {/* Hero */}
      <section className="grid gap-10 rounded-panel bg-primary p-8 sm:p-11 lg:grid-cols-2 lg:items-center">
        <div className="flex flex-col gap-6">
          <span className="inline-flex w-fit items-center gap-2 rounded-full bg-primary-raised px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-on-primary-muted">
            Independent market intelligence
          </span>
          <h1 className="text-balance font-display text-4xl font-bold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-[54px]">
            Know where the market is moving next.
          </h1>
          <p className="max-w-md text-[15px] leading-relaxed text-on-primary">
            Evidence-led forecasts, competitive analysis, and regional intelligence for decisions that cannot rely on instinct alone.
          </p>
          <form className="flex max-w-lg items-center gap-2 rounded-full bg-white p-1.5 pl-4" action="/search">
            <label className="sr-only" htmlFor="home-search">Search market research</label>
            <input
              id="home-search"
              name="q"
              placeholder="Search markets, companies, or technologies"
              minLength={2}
              required
              className="min-w-0 flex-1 bg-transparent py-2 text-sm text-ink placeholder:text-muted-light focus:outline-none"
            />
            <input type="hidden" name="type" value="report" />
            <button type="submit" className="flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-pressed">
              Search <ArrowRight size={16} aria-hidden="true" />
            </button>
          </form>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-on-primary-muted">
            <span className="font-semibold text-white">Popular:</span>
            <Link className="hover:text-white" href="/search?q=artificial+intelligence&type=report">Artificial intelligence</Link>
            <Link className="hover:text-white" href="/search?q=renewable+energy&type=report">Renewable energy</Link>
            <Link className="hover:text-white" href="/search?q=medical+devices&type=report">Medical devices</Link>
          </div>
          <div className="grid grid-cols-3 gap-6 border-t border-primary-raised pt-5">
            <div className="flex flex-col gap-1">
              <span className="font-display text-2xl font-bold text-white">80+</span>
              <span className="text-xs font-semibold text-on-primary-muted">Paid data sources</span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="font-display text-2xl font-bold text-white">17+</span>
              <span className="text-xs font-semibold text-on-primary-muted">Markets covered</span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="font-display text-2xl font-bold text-white">4-step</span>
              <span className="text-xs font-semibold text-on-primary-muted">Validation method</span>
            </div>
          </div>
        </div>

        <aside className="rounded-card bg-sky p-4" aria-label="Latest research">
          <div className="flex flex-col gap-3 rounded-card bg-white p-2">
            <div className="flex items-center justify-between gap-3 px-3 pt-2">
              <span className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-muted">
                <Sparkles size={13} aria-hidden="true" /> Fresh intelligence
              </span>
              <span className="text-xs text-muted-light">Updated weekly</span>
            </div>
            <div className="flex flex-col">
              {reports.slice(0, 3).map((report, index) => (
                <Link href={`/reports/${report.slug}`} key={report.id} className="group flex items-start gap-3 rounded-tile p-3 transition-colors hover:bg-surface">
                  <span className="pt-0.5 text-xs font-bold text-primary">{String(index + 1).padStart(2, "0")}</span>
                  <span className="min-w-0 flex-1">
                    <span className="line-clamp-2 text-sm font-semibold text-ink">{report.title}</span>
                    <span className="mt-1 block text-xs text-muted-light">
                      {report.published_at ? new Date(report.published_at).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) : "Market research report"}
                      {report.cagr ? ` · CAGR ${report.cagr}` : ""}
                    </span>
                  </span>
                  <ArrowUpRight size={16} className="mt-0.5 shrink-0 text-muted-light transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                </Link>
              ))}
              {!reports.length && <p className="p-3 text-sm text-muted">Browse current market forecasts and sector analysis.</p>}
            </div>
            <Link href="/reports" className="flex items-center justify-between rounded-tile bg-surface px-4 py-3 text-sm font-semibold text-ink hover:bg-primary hover:text-white">
              View all research <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </aside>
      </section>

      {/* Industry quick rail */}
      <nav className="flex flex-wrap items-center gap-x-6 gap-y-3 overflow-x-auto rounded-panel bg-white p-6" aria-label="Popular industries">
        <span className="text-sm font-semibold text-muted">Browse industries</span>
        {featuredIndustries.map((industry) => (
          <Link className="whitespace-nowrap text-sm font-semibold text-ink hover:text-primary" href={`/search?q=${encodeURIComponent(industry.name)}&type=report`} key={industry.name}>
            {industry.name}
          </Link>
        ))}
        <Link className="ml-auto flex items-center gap-1.5 whitespace-nowrap text-sm font-semibold text-primary" href="/reports">
          All reports <ArrowRight size={15} aria-hidden="true" />
        </Link>
      </nav>

      {/* Trending reports */}
      <section className="rounded-panel bg-white p-8 sm:p-11">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-xl">
            <span className="text-xs font-bold uppercase tracking-wider text-primary">Trending reports by industry</span>
            <h2 className="mt-2 text-balance font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">Latest market insights</h2>
            <p className="mt-3 text-[15px] leading-relaxed text-muted">Recently published intelligence across high-change markets.</p>
          </div>
          <Link className="flex items-center gap-1.5 text-sm font-semibold text-primary" href="/reports">
            Explore all research <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
        {trendingTabs.length > 0 ? (
          <TrendingReports tabs={trendingTabs} />
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {reports.map((report) => <ReportCard key={report.id} report={report} />)}
          </div>
        )}
      </section>

      {/* Industries grid */}
      <section className="rounded-panel bg-primary p-8 sm:p-11">
        <div className="mb-8 flex flex-col items-center gap-2 text-center">
          <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">{industries.length} industries, one research desk</h2>
          <p className="max-w-xl text-[15px] text-on-primary">Every report is backed by primary interviews, validated secondary data, and CMI&apos;s own modelling.</p>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {industries.map((industry) => (
            <Link
              key={industry.slug}
              href={`/search?q=${encodeURIComponent(industry.name)}&type=report`}
              className="flex items-center justify-between gap-2 rounded-tile bg-primary-raised px-4 py-4 text-sm font-semibold text-white transition-colors hover:bg-white hover:text-primary"
            >
              <span>{industry.name}</span>
              <ArrowRight size={14} className="opacity-70" aria-hidden="true" />
            </Link>
          ))}
        </div>
      </section>

      {/* Methodology */}
      <section className="rounded-panel bg-white p-8 sm:p-11">
        <div className="grid gap-10 lg:grid-cols-[minmax(260px,.8fr)_minmax(300px,.8fr)_minmax(190px,.35fr)] lg:items-start">
          <div>
            <ShieldCheck size={28} className="mb-5 text-primary" aria-hidden="true" />
            <h2 className="text-balance font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">Built for scrutiny, not just speed.</h2>
          </div>
          <div>
            <p className="text-[15px] leading-relaxed text-muted">Every study follows CMI&apos;s four-step method: secondary research, primary research, market-size estimation, and data triangulation.</p>
            <ul className="mt-5 flex flex-col gap-2.5">
              {["Transparent study periods and segmentation", "Regional and company-level analysis", "Two levels of quality review before publication"].map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm text-ink">
                  <Check size={15} className="mt-0.5 shrink-0 text-primary" aria-hidden="true" /> {item}
                </li>
              ))}
            </ul>
          </div>
          <Link href="/research-methodology" className="flex items-center justify-between gap-3 self-center rounded-tile bg-surface px-5 py-4 text-sm font-semibold text-ink hover:bg-primary hover:text-white">
            Review our methodology <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* Advisory / custom research */}
      <section className="rounded-panel bg-white p-8 sm:p-11">
        <div className="mb-8 max-w-xl">
          <span className="text-xs font-bold uppercase tracking-wider text-primary">Research beyond the catalog</span>
          <h2 className="mt-2 text-balance font-display text-3xl font-bold tracking-tight text-ink">When the question is specific, the work should be too.</h2>
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          <article className="flex flex-col gap-3 rounded-card bg-surface p-6">
            <Target size={24} className="text-primary" aria-hidden="true" />
            <h3 className="font-display text-lg font-semibold text-ink">Custom market research</h3>
            <p className="text-sm leading-relaxed text-muted">Define a market around your product, geography, customer group, or strategic question. We build the source plan, interviews, model, and deliverable around that scope.</p>
            <Link href="/consultancy-services" className="mt-auto flex items-center gap-1.5 text-sm font-semibold text-primary">Explore custom research <ArrowRight size={15} aria-hidden="true" /></Link>
          </article>
          <article className="flex flex-col gap-3 rounded-card bg-surface p-6">
            <Database size={24} className="text-primary" aria-hidden="true" />
            <h3 className="font-display text-lg font-semibold text-ink">Business and channel intelligence</h3>
            <p className="text-sm leading-relaxed text-muted">Compare competitors, routes to market, partner coverage, and customer demand with evidence assembled for an operating decision.</p>
            <Link href="/channel-analytics" className="mt-auto flex items-center gap-1.5 text-sm font-semibold text-primary">Review channel analytics <ArrowRight size={15} aria-hidden="true" /></Link>
          </article>
        </div>
      </section>

      {/* Capability stats */}
      <section className="rounded-panel bg-surface p-8 sm:p-11">
        <div className="grid gap-10 lg:grid-cols-[minmax(280px,.68fr)_minmax(0,1.32fr)]">
          <div>
            <h2 className="text-balance font-display text-3xl font-bold tracking-tight text-ink">Depth that stays useful after the presentation.</h2>
            <p className="mt-4 max-w-md text-[15px] leading-relaxed text-muted">CMI studies are built to support follow-up analysis, internal review, and planning across teams.</p>
            <Link href="/why-us" className="mt-4 flex w-fit items-center gap-1.5 text-sm font-semibold text-primary">Why teams choose CMI <ArrowRight size={15} aria-hidden="true" /></Link>
          </div>
          <dl className="grid grid-cols-2 gap-4">
            {[
              { dt: "Paid and public sources available to analysts", dd: "80+" },
              { dt: "First-time clients purchasing additional studies", dd: "62%" },
              { dt: "Clients requesting post-purchase customization", dd: "45%" },
              { dt: "Clients choosing annual research access", dd: "50%" },
            ].map((stat) => (
              <div key={stat.dt} className="flex min-h-[150px] flex-col justify-between rounded-card bg-white p-6">
                <dt className="max-w-[24ch] text-sm leading-relaxed text-muted">{stat.dt}</dt>
                <dd className="font-display text-4xl font-bold tracking-tight text-primary">{stat.dd}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Client voices */}
      <section className="rounded-panel bg-white p-8 sm:p-11">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-6">
          <h2 className="max-w-sm text-balance font-display text-3xl font-bold tracking-tight text-ink">What clients value in the work</h2>
          <p className="max-w-md text-[15px] text-muted">Clear assumptions, useful market detail, and access to the analysts behind the study.</p>
        </div>
        <div className="grid gap-5 sm:grid-cols-3">
          {clientVoices.map((voice, index) => (
            <blockquote key={voice.name} className="flex min-h-[280px] flex-col rounded-card bg-surface p-6">
              <span className="text-xs font-bold text-primary">{String(index + 1).padStart(2, "0")}</span>
              <p className="my-6 text-lg leading-relaxed text-ink">&ldquo;{voice.quote}&rdquo;</p>
              <footer className="mt-auto">
                <strong className="block text-sm text-ink">{voice.name}</strong>
                <small className="mt-0.5 block text-xs text-muted">{voice.sector}</small>
              </footer>
            </blockquote>
          ))}
        </div>
      </section>

      {/* Recent briefs */}
      <section className="rounded-panel bg-white p-8 sm:p-11">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-6">
          <div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-ink">Recent market notes and case work</h2>
            <p className="mt-2 max-w-md text-[15px] text-muted">Short reads from the research team and examples of focused client assignments.</p>
          </div>
          <Link className="flex items-center gap-1.5 text-sm font-semibold text-primary" href="/blog">Read all insights <ArrowRight size={16} aria-hidden="true" /></Link>
        </div>
        <div className="flex flex-col gap-3">
          {marketBriefs.map((brief) => (
            <Link href={brief.href} key={brief.title} className="group grid grid-cols-[100px_minmax(0,1fr)_20px] items-center gap-5 rounded-card border border-line p-5 transition-colors hover:border-primary sm:grid-cols-[120px_minmax(0,1fr)_20px]">
              <span className="text-xs text-muted-light">{brief.date}</span>
              <div>
                <small className="text-xs font-bold uppercase tracking-wider text-primary">{brief.category}</small>
                <h3 className="mt-1 text-balance font-display text-lg font-semibold text-ink">{brief.title}</h3>
              </div>
              <ArrowUpRight size={18} className="text-primary transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" aria-hidden="true" />
            </Link>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="rounded-panel bg-white p-8 sm:p-11">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="flex flex-col gap-3">
            <h2 className="font-display text-3xl font-bold tracking-tight text-ink">Frequently asked questions</h2>
            <p className="text-[15px] leading-relaxed text-muted">Got questions? We&apos;ve got answers. For anything else, reach the research desk directly.</p>
            <a className="text-sm font-semibold text-primary" href="mailto:support@custommarketinsights.com">support@custommarketinsights.com</a>
            <div className="mt-2 flex flex-col gap-4 rounded-card bg-primary p-6">
              <span className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-mint shadow-[0_0_0_4px_rgba(124,255,178,0.25)]" />
                <span className="text-xs font-bold uppercase tracking-wider text-on-primary">Research desk open</span>
              </span>
              <p className="font-display text-lg font-semibold leading-snug text-white">Speak to the analyst who wrote the report</p>
              <div className="flex flex-col gap-2">
                <a href="tel:+17377342707" className="rounded-full bg-white px-4 py-3 text-center text-sm font-semibold text-ink hover:bg-surface">Call +1 737 734 2707</a>
                <Link href="/contact-us" className="rounded-full border border-primary-raised px-4 py-3 text-center text-sm font-semibold text-white hover:border-white">Ask a custom research question</Link>
              </div>
            </div>
          </div>
          <Faq items={faqs} />
        </div>
      </section>

      {/* Final CTA */}
      <section className="flex flex-wrap items-center justify-between gap-8 rounded-panel bg-white p-8 sm:p-11">
        <div className="max-w-xl">
          <h2 className="font-display text-3xl font-bold tracking-tight text-ink">Bring us the market question.</h2>
          <p className="mt-3 text-[15px] leading-relaxed text-muted">We will help you find an existing study or define a custom brief with the right scope, sources, and delivery format.</p>
        </div>
        <Link href="/contact-us" className="flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-primary-pressed">
          Talk to the research team <ArrowRight size={17} aria-hidden="true" />
        </Link>
      </section>
    </main>
  );
}

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, Check, Database, Globe2, Search, ShieldCheck, Sparkles, Target, TrendingUp } from "lucide-react";
import { ContentList } from "@/components/ContentList";
import { listContent } from "@/lib/api/content";
import { industries } from "@/lib/site-data";

const featuredIndustries = ["Healthcare", "Technology", "Energy & Power", "Consumer Goods", "Automotive", "Chemicals and Materials"]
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

export default async function Home() {
  const reports = await listContent("reports", 6);

  return (
    <main>
      <section className="market-hero">
        <div className="shell market-hero-grid">
          <div className="market-hero-copy">
            <p className="hero-kicker"><span aria-hidden="true" /> Independent market intelligence</p>
            <h1>Know where the market is <span>moving next.</span></h1>
            <p>Evidence-led forecasts, competitive analysis, and regional intelligence for decisions that cannot rely on instinct alone.</p>
            <form className="hero-search" action="/search">
              <label className="sr-only" htmlFor="home-search">Search market research</label>
              <Search size={20} aria-hidden="true" />
              <input id="home-search" name="q" placeholder="Search markets, companies, or technologies" minLength={2} required />
              <input type="hidden" name="type" value="report" />
              <button type="submit">Search reports <ArrowRight size={17} aria-hidden="true" /></button>
            </form>
            <div className="popular-searches">
              <span>Popular:</span>
              <Link href="/search?q=artificial+intelligence&type=report">Artificial intelligence</Link>
              <Link href="/search?q=renewable+energy&type=report">Renewable energy</Link>
              <Link href="/search?q=medical+devices&type=report">Medical devices</Link>
            </div>
            <div className="hero-proof" aria-label="Research credentials">
              <span><strong>80+</strong> paid data sources</span>
              <span><strong>17+</strong> markets covered</span>
              <span><strong>4-step</strong> validation method</span>
            </div>
          </div>
          <aside className="research-desk" aria-label="Latest research">
            <div className="desk-head">
              <div>
                <span className="desk-label"><Sparkles size={14} aria-hidden="true" /> Fresh intelligence</span>
                <h2>From the research desk</h2>
              </div>
              <span className="desk-status">Updated weekly</span>
            </div>
            <div className="desk-list">
              {reports.slice(0, 3).map((report, index) => (
                <Link href={`/reports/${report.slug}`} key={report.id}>
                  <span className="desk-index">{String(index + 1).padStart(2, "0")}</span>
                  <span className="desk-report">
                    <strong>{report.title}</strong>
                    <small>
                      {report.published_at
                        ? new Date(report.published_at).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })
                        : "Market research report"}
                      {report.cagr ? ` · CAGR ${report.cagr}` : ""}
                    </small>
                  </span>
                  <ArrowUpRight size={17} aria-hidden="true" />
                </Link>
              ))}
              {!reports.length && (
                <div className="desk-empty">
                  <span>Research catalog</span>
                  <strong>Browse current market forecasts and sector analysis.</strong>
                </div>
              )}
            </div>
            <Link className="desk-link" href="/reports">View all research <ArrowRight size={17} aria-hidden="true" /></Link>
          </aside>
          <div className="market-canvas" aria-label="Illustrative market forecast workspace">
            <div className="canvas-toolbar">
              <span className="workspace-mark"><Globe2 size={16} aria-hidden="true" /></span>
              <div><strong>Global Market Monitor</strong><small>Live research workspace</small></div>
              <span className="canvas-status">Updated weekly</span>
            </div>
            <div className="canvas-heading">
              <div><span>Market outlook</span><strong>High-change sectors</strong></div>
              <span className="trend-badge"><TrendingUp size={14} aria-hidden="true" /> 8.4% composite growth</span>
            </div>
            <div className="chart-wrap">
              <div className="chart-axis" aria-hidden="true"><span>2026</span><span>2029</span><span>2032</span><span>2035</span></div>
              <svg className="forecast-chart" viewBox="0 0 640 220" role="img" aria-label="Illustrative upward market forecast from 2026 to 2035">
                <path className="chart-grid" d="M12 35H628M12 92H628M12 149H628M12 206H628" />
                <path className="chart-area" d="M12 180 C95 171 120 160 176 151 S264 120 330 126 S438 82 495 91 S575 48 628 28 L628 206 L12 206 Z" />
                <path className="chart-line" d="M12 180 C95 171 120 160 176 151 S264 120 330 126 S438 82 495 91 S575 48 628 28" />
                <circle className="chart-point point-one" cx="176" cy="151" r="6" />
                <circle className="chart-point point-two" cx="330" cy="126" r="6" />
                <circle className="chart-point point-three" cx="495" cy="91" r="6" />
                <circle className="chart-point point-four" cx="628" cy="28" r="7" />
              </svg>
              <div className="signal-chip signal-health"><span /> Healthcare<strong>+11.8%</strong></div>
              <div className="signal-chip signal-energy"><span /> Clean energy<strong>+9.6%</strong></div>
              <div className="signal-chip signal-ai"><span /> Applied AI<strong>+14.2%</strong></div>
            </div>
            <div className="canvas-footer">
              <div><span>Sources connected</span><strong>80+</strong></div>
              <div><span>Forecast regions</span><strong>17</strong></div>
              <div><span>Validation</span><strong className="validated"><Check size={14} aria-hidden="true" /> Reviewed</strong></div>
            </div>
          </div>
        </div>
      </section>

      <nav className="industry-rail" aria-label="Popular industries">
        <div className="shell">
          <span>Browse industries</span>
          {featuredIndustries.slice(0, 5).map((industry) => <Link href={`/search?q=${encodeURIComponent(industry.name)}&type=report`} key={industry.name}>{industry.name}</Link>)}
          <Link className="rail-all" href="/reports">All reports <ArrowRight size={15} aria-hidden="true" /></Link>
        </div>
      </nav>

      <section className="section market-pulse">
        <div className="shell">
          <div className="section-head pulse-head">
            <div>
              <h2>Research in focus</h2>
              <p>Recently published intelligence across high-change markets.</p>
            </div>
            <Link className="text-link" href="/reports">Explore all research <ArrowRight size={17} aria-hidden="true" /></Link>
          </div>
          <ContentList items={reports} basePath="/reports" />
        </div>
      </section>

      <section className="section industry-index">
        <div className="shell">
          <div className="industry-index-head">
            <div>
              <p className="index-note">Explore by industry</p>
              <h2>See where change is accelerating.</h2>
            </div>
            <div>
              <p>Move from a broad sector to the technologies, applications, regions, and companies shaping its outlook.</p>
              <Link className="text-link" href="/reports">Browse all research <ArrowRight size={17} aria-hidden="true" /></Link>
            </div>
          </div>

          <div className="industry-explorer">
            {featuredIndustries[0] && (
              <Link className="featured-industry" href={`/search?q=${encodeURIComponent(featuredIndustries[0].name)}&type=report`}>
                <Image
                  className="featured-industry-image"
                  src="/images/healthcare-research.png"
                  alt="Clinical researcher reviewing diagnostic imaging and medical data"
                  fill
                  sizes="(max-width: 900px) 100vw, 42vw"
                />
                <span className="featured-industry-shade" aria-hidden="true" />
                <span className="featured-industry-label">Featured research area</span>
                <div>
                  <Globe2 size={27} aria-hidden="true" />
                  <h3>{featuredIndustries[0].name}</h3>
                  <p>{featuredIndustries[0].detail}</p>
                </div>
                <div className="featured-topics" aria-hidden="true">
                  <span>Biotechnology</span><span>Diagnostics</span><span>Care delivery</span>
                </div>
                <span className="featured-industry-action">Explore healthcare research <ArrowUpRight size={18} aria-hidden="true" /></span>
              </Link>
            )}
            <div className="industry-list">
              {featuredIndustries.slice(1).map((industry, index) => (
                <Link href={`/search?q=${encodeURIComponent(industry.name)}&type=report`} key={industry.name}>
                  <span className="industry-sequence">{String(index + 2).padStart(2, "0")}</span>
                  <div><h3>{industry.name}</h3><p>{industry.detail}</p></div>
                  <ArrowUpRight size={19} aria-hidden="true" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="research-standard">
        <div className="shell standard-grid">
          <div>
            <ShieldCheck size={28} aria-hidden="true" />
            <h2>Built for scrutiny, not just speed.</h2>
          </div>
          <div className="standard-copy">
            <p>Every study follows CMI&apos;s four-step method: secondary research, primary research, market-size estimation, and data triangulation.</p>
            <ul>
              <li><Check size={15} aria-hidden="true" /> Transparent study periods and segmentation</li>
              <li><Check size={15} aria-hidden="true" /> Regional and company-level analysis</li>
              <li><Check size={15} aria-hidden="true" /> Two levels of quality review before publication</li>
            </ul>
          </div>
          <Link className="standard-link" href="/research-methodology">Review our methodology <ArrowUpRight size={18} aria-hidden="true" /></Link>
        </div>
      </section>

      <section className="section advisory-section">
        <div className="shell advisory-grid">
          <div className="advisory-heading">
            <p>Research beyond the catalog</p>
            <h2>When the question is specific, the work should be too.</h2>
            <figure className="advisory-image">
              <Image
                src="/images/custom-research-team.png"
                alt="Analysts reviewing market maps, survey notes, and charts together"
                fill
                sizes="(max-width: 900px) 100vw, 42vw"
              />
            </figure>
          </div>
          <div className="advisory-services">
            <article>
              <Target size={24} aria-hidden="true" />
              <div><h3>Custom market research</h3><p>Define a market around your product, geography, customer group, or strategic question. We build the source plan, interviews, model, and deliverable around that scope.</p><Link href="/consultancy-services">Explore custom research <ArrowRight size={16} aria-hidden="true" /></Link></div>
            </article>
            <article>
              <Database size={24} aria-hidden="true" />
              <div><h3>Business and channel intelligence</h3><p>Compare competitors, routes to market, partner coverage, and customer demand with evidence assembled for an operating decision.</p><Link href="/channel-analytics">Review channel analytics <ArrowRight size={16} aria-hidden="true" /></Link></div>
            </article>
          </div>
        </div>
      </section>

      <section className="capability-proof">
        <div className="shell capability-grid">
          <div className="capability-intro">
            <h2>Depth that stays useful after the presentation.</h2>
            <p>CMI studies are built to support follow-up analysis, internal review, and planning across teams.</p>
            <Link href="/why-us">Why teams choose CMI <ArrowRight size={16} aria-hidden="true" /></Link>
          </div>
          <dl>
            <div><dt>Paid and public sources available to analysts</dt><dd>80+</dd></div>
            <div><dt>First-time clients purchasing additional studies</dt><dd>62%</dd></div>
            <div><dt>Clients requesting post-purchase customization</dt><dd>45%</dd></div>
            <div><dt>Clients choosing annual research access</dt><dd>50%</dd></div>
          </dl>
        </div>
      </section>

      <section className="section client-voices">
        <div className="shell">
          <div className="voices-heading"><h2>What clients value in the work</h2><p>Clear assumptions, useful market detail, and access to the analysts behind the study.</p></div>
          <div className="voices-grid">
            {clientVoices.map((voice, index) => (
              <blockquote key={voice.name}>
                <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                <p>“{voice.quote}”</p>
                <footer><strong>{voice.name}</strong><small>{voice.sector}</small></footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      <section className="section recent-briefs">
        <div className="shell">
          <div className="section-head">
            <div><h2>Recent market notes and case work</h2><p>Short reads from the research team and examples of focused client assignments.</p></div>
            <Link className="text-link" href="/blog">Read all insights <ArrowRight size={17} aria-hidden="true" /></Link>
          </div>
          <div className="brief-list">
            {marketBriefs.map((brief) => (
              <Link href={brief.href} key={brief.title}><span>{brief.date}</span><div><small>{brief.category}</small><h3>{brief.title}</h3></div><ArrowUpRight size={19} aria-hidden="true" /></Link>
            ))}
          </div>
        </div>
      </section>

      <section className="home-final-cta">
        <div className="shell">
          <div><h2>Bring us the market question.</h2><p>We will help you find an existing study or define a custom brief with the right scope, sources, and delivery format.</p></div>
          <Link href="/contact-us">Talk to the research team <ArrowRight size={18} aria-hidden="true" /></Link>
        </div>
      </section>
    </main>
  );
}

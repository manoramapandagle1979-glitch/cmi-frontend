import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getContent } from "@/lib/api/content";
import { ReportActions } from "@/components/ReportActions";
import { LegacyContent } from "@/components/LegacyContent";

type PageProps = { params: Promise<{ slug: string }> };
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

function plainText(html = "") {
  return html.replace(/<[^>]+>/g, " ").replace(/&amp;/gi, "&").replace(/&nbsp;/gi, " ").replace(/\s+/g, " ").trim();
}

function findValue(html: string, label: string) {
  const match = html.match(new RegExp(`<td[^>]*>\\s*${label}\\s*<\\/td>\\s*<td[^>]*>([\\s\\S]*?)<\\/td>`, "i"));
  return plainText(match?.[1]);
}

function growthRate(value?: string) {
  return value ? (value.includes("%") ? value : `${value}%`) : undefined;
}

function publishedDate(value?: string) {
  if (!value) return undefined;
  return new Intl.DateTimeFormat("en-US", { month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(value));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const item = await getContent("reports", slug);
  if (!item) return {};
  const title = item.meta_title || item.title;
  const description = item.meta_description || item.excerpt;
  const canonical = `${siteUrl}/reports/${item.slug}`;
  return { title, description, alternates: { canonical }, openGraph: { title, description, type: "article", url: canonical } };
}

export default async function Page({ params }: PageProps) {
  const { slug } = await params;
  const item = await getContent("reports", slug);
  if (!item) notFound();

  const body = item.body_html || "<p>The detailed report description is being normalized from the legacy catalog.</p>";
  const published = publishedDate(item.published_at);
  const rate = growthRate(item.cagr);
  const baseYear = findValue(body, "Base Year");
  const keySegments = findValue(body, "Key Segment");
  const coverage = findValue(body, "Report Coverage");
  const highlights = [
    { label: "2025 market size", value: findValue(body, "Market Size in 2025") },
    { label: "2026 market size", value: findValue(body, "Market Size in 2026") },
    { label: "2035 forecast", value: findValue(body, "Projected Market Size in 2035") },
    { label: `${item.study_period || "Forecast"} CAGR`, value: rate },
  ].filter(entry => entry.value) as { label: string; value: string }[];

  return (
    <main>
      <section className="report-hero">
        <div className="shell">
          <nav className="report-breadcrumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link><span aria-hidden="true">/</span>
            <Link href="/reports">Reports</Link><span aria-hidden="true">/</span>
            <span aria-current="page">Market report</span>
          </nav>
          <div className="report-hero-grid">
            <div>
              <div className="report-publication-line">
                {published && <span>Published {published}</span>}
                {item.study_period && <span>Forecast {item.study_period}</span>}
              </div>
              <h1>{item.title}</h1>
              {(item.meta_description || item.excerpt) && <p className="report-hero-summary">{item.meta_description || item.excerpt}</p>}
            </div>
            <div className="report-hero-action">
              <span>Single-user license</span>
              <strong>{item.price ? `$${item.price.toLocaleString("en-US")}` : "Request pricing"}</strong>
              <a className="button" href="#request-sample">Request sample</a>
              <a className="report-secondary-action" href="#report-scope">Review report scope</a>
            </div>
          </div>
          {highlights.length > 0 && <dl className="report-highlight-grid" aria-label="Market highlights">
            {highlights.map(entry => <div key={entry.label}><dt>{entry.label}</dt><dd>{entry.value}</dd></div>)}
          </dl>}
        </div>
      </section>

      <nav className="report-section-nav" aria-label="Report sections"><div className="shell">
        <a href="#report-overview">Overview</a><a href="#market-insights">Market insights</a>
        <a href="#report-scope">Report scope</a><a href="#regional-analysis">Regional analysis</a>
        <a href="#key-companies">Companies</a><a href="#market-segmentation">Segmentation</a>
      </div></nav>

      <div className="shell article-shell report-article-shell">
        <article className="article">
          {item.excerpt && <div className="report-summary"><h2>What this report covers</h2><p>{item.excerpt}</p></div>}
          <LegacyContent html={body} charts={item.chart_data} />
        </article>
        <aside className="report-sidebar" aria-label="Report details and purchase options">
          <section className="report-side-section report-details-card">
            <div className="facts-heading"><span>Report details</span><strong>At a glance</strong></div>
            <dl>
              {published && <div><dt>Published</dt><dd>{published}</dd></div>}
              {baseYear && <div><dt>Base year</dt><dd>{baseYear}</dd></div>}
              {item.study_period && <div><dt>Forecast period</dt><dd>{item.study_period}</dd></div>}
              {rate && <div><dt>Growth rate</dt><dd>{rate} CAGR</dd></div>}
              {item.largest_market && <div><dt>Largest market</dt><dd>{item.largest_market}</dd></div>}
              {item.sku && <div><dt>Report code</dt><dd>{item.sku}</dd></div>}
            </dl>
          </section>

          {(keySegments || coverage) && <section className="report-side-section report-coverage-card">
            <h2>Inside the report</h2>
            <div className="facts-scope">
              {keySegments && <p><strong>Segments analyzed</strong>{keySegments}</p>}
              {coverage && <p><strong>Research coverage</strong>{coverage}</p>}
            </div>
            <a href="#report-scope">Explore the complete scope <span aria-hidden="true">↓</span></a>
          </section>}

          <section className="report-side-section report-action-card" id="request-sample">
            <ReportActions contentId={item.id} title={item.title} price={item.price} />
          </section>
        </aside>
      </div>
    </main>
  );
}

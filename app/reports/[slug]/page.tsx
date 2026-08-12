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
    <main id="main" className="page-shell pb-5">
      <section className="rounded-panel bg-white p-8 sm:p-11">
        <nav className="flex flex-wrap items-center gap-2 text-sm text-muted" aria-label="Breadcrumb">
          <Link className="hover:text-primary" href="/">Home</Link><span aria-hidden="true">/</span>
          <Link className="hover:text-primary" href="/reports">Reports</Link><span aria-hidden="true">/</span>
          <span aria-current="page">Market report</span>
        </nav>
        <div className="mt-6 grid gap-8 lg:grid-cols-[minmax(0,1fr)_280px] lg:items-start">
          <div>
            <div className="mb-4 flex flex-wrap gap-x-4 gap-y-1 text-sm font-semibold text-primary">
              {published && <span>Published {published}</span>}
              {item.study_period && <span>Forecast {item.study_period}</span>}
            </div>
            <h1 className="text-balance font-display text-3xl font-semibold tracking-tight text-ink sm:text-5xl">{item.title}</h1>
            {(item.meta_description || item.excerpt) && (
              <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-muted">{item.meta_description || item.excerpt}</p>
            )}
          </div>
          <div className="flex flex-col gap-2 rounded-card bg-surface p-5">
            <span className="text-xs font-semibold text-muted">Single-user license</span>
            <strong className="font-display text-2xl font-bold text-ink">{item.price ? `$${item.price.toLocaleString("en-US")}` : "Request pricing"}</strong>
            <a className="mt-2 flex min-h-[46px] items-center justify-center rounded-full bg-primary text-sm font-semibold text-white transition-colors hover:bg-primary-pressed" href="#request-sample">Request sample</a>
            <a className="flex min-h-[40px] items-center justify-center text-sm font-semibold text-primary" href="#report-scope">Review report scope</a>
          </div>
        </div>
        {highlights.length > 0 && (
          <dl className="mt-8 grid grid-cols-2 gap-4 border-t border-line pt-6 sm:grid-cols-4" aria-label="Market highlights">
            {highlights.map(entry => (
              <div key={entry.label}>
                <dt className="text-xs font-semibold text-muted">{entry.label}</dt>
                <dd className="mt-1 font-display text-lg font-semibold text-ink">{entry.value}</dd>
              </div>
            ))}
          </dl>
        )}
      </section>

      <nav className="flex flex-wrap gap-x-6 gap-y-2 rounded-panel bg-white p-5 text-sm font-semibold text-muted sm:px-8" aria-label="Report sections">
        <a className="hover:text-primary" href="#report-overview">Overview</a>
        <a className="hover:text-primary" href="#market-insights">Market insights</a>
        <a className="hover:text-primary" href="#report-scope">Report scope</a>
        <a className="hover:text-primary" href="#regional-analysis">Regional analysis</a>
        <a className="hover:text-primary" href="#key-companies">Companies</a>
        <a className="hover:text-primary" href="#market-segmentation">Segmentation</a>
      </nav>

      <section className="grid gap-8 rounded-panel bg-white p-8 sm:p-11 lg:grid-cols-[minmax(0,1fr)_320px]">
        <article className="article">
          {item.excerpt && (
            <div className="mb-8 border-b border-line pb-6">
              <h2 className="font-display text-2xl font-semibold text-ink">What this report covers</h2>
              <p className="mt-2 text-muted">{item.excerpt}</p>
            </div>
          )}
          <LegacyContent html={body} charts={item.chart_data} />
        </article>
        <aside className="flex flex-col gap-5 lg:sticky lg:top-28 lg:self-start" aria-label="Report details and purchase options">
          <section className="rounded-card bg-surface p-6">
            <div className="mb-3 flex items-baseline justify-between">
              <span className="text-xs font-semibold text-muted">Report details</span>
              <strong className="font-display text-sm text-ink">At a glance</strong>
            </div>
            <dl className="flex flex-col divide-y divide-line">
              {published && <div className="flex items-center justify-between py-2.5 text-sm"><dt className="text-muted">Published</dt><dd className="font-semibold text-ink">{published}</dd></div>}
              {baseYear && <div className="flex items-center justify-between py-2.5 text-sm"><dt className="text-muted">Base year</dt><dd className="font-semibold text-ink">{baseYear}</dd></div>}
              {item.study_period && <div className="flex items-center justify-between py-2.5 text-sm"><dt className="text-muted">Forecast period</dt><dd className="font-semibold text-ink">{item.study_period}</dd></div>}
              {rate && <div className="flex items-center justify-between py-2.5 text-sm"><dt className="text-muted">Growth rate</dt><dd className="font-semibold text-primary">{rate} CAGR</dd></div>}
              {item.largest_market && <div className="flex items-center justify-between py-2.5 text-sm"><dt className="text-muted">Largest market</dt><dd className="font-semibold text-ink">{item.largest_market}</dd></div>}
              {item.sku && <div className="flex items-center justify-between py-2.5 text-sm"><dt className="text-muted">Report code</dt><dd className="font-semibold text-ink">{item.sku}</dd></div>}
            </dl>
          </section>

          {(keySegments || coverage) && (
            <section className="rounded-card bg-surface p-6">
              <h2 className="font-display text-lg font-semibold text-ink">Inside the report</h2>
              <div className="mt-3 flex flex-col gap-3 text-sm text-muted">
                {keySegments && <p><strong className="block text-ink">Segments analyzed</strong>{keySegments}</p>}
                {coverage && <p><strong className="block text-ink">Research coverage</strong>{coverage}</p>}
              </div>
              <a className="mt-3 flex items-center gap-1.5 text-sm font-semibold text-primary" href="#report-scope">Explore the complete scope <span aria-hidden="true">↓</span></a>
            </section>
          )}

          <section className="rounded-card border border-line p-6" id="request-sample">
            <ReportActions contentId={item.id} title={item.title} price={item.price} />
          </section>
        </aside>
      </section>
    </main>
  );
}

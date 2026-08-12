import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { ContentItem } from "@/lib/api/content";

/**
 * Drawn from the existing /case-studies page so nothing here is invented.
 * Client identities stay confidential, as that page already states.
 */
const caseStudies = [
  {
    sector: "Industrial manufacturing",
    title: "Prioritising expansion markets across eight countries",
    body: "A common scoring model plus country evidence packs let the client compare demand, channel access, regulation, and competitive intensity on one basis.",
  },
  {
    sector: "Private equity",
    title: "Testing an investment thesis before committing",
    body: "Interviews and bottom-up modelling isolated the assumptions with the greatest valuation impact, including customer concentration and replacement cycles.",
  },
  {
    sector: "Product strategy",
    title: "Reframing a portfolio around high-growth applications",
    body: "Segment forecasts and buyer interviews separated genuinely fast-growing applications from large but mature segments, reshaping the roadmap.",
  },
];

function formatDate(value?: string) {
  if (!value) return null;
  return new Date(value).toLocaleDateString("en-US", { day: "2-digit", month: "short" });
}

export function CaseStudiesReports({ reports }: { reports: ContentItem[] }) {
  return (
    <>
      {/* Case studies */}
      <section className="bg-white py-16 sm:py-20">
        <div className="shell">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-wider text-cyan">Case studies</span>
              <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
                <span className="grad-text">Research applied to real decisions</span>
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-muted">
                Client identities and sensitive figures stay confidential. Each example describes the question,
                the research approach, and the decision it supported.
              </p>
            </div>
            <Link href="/case-studies" className="flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline">
              All case studies <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-9 grid gap-5 md:grid-cols-3">
            {caseStudies.map((study, index) => (
              <article key={study.title} className="flex flex-col gap-3 rounded-card border border-line p-7 transition-shadow hover:shadow-lg">
                <span className="font-display text-3xl font-extrabold text-cyan-soft">{String(index + 1).padStart(2, "0")}</span>
                <span className="text-xs font-bold uppercase tracking-wider text-cyan">{study.sector}</span>
                <h3 className="font-display text-lg font-bold leading-snug text-ink">{study.title}</h3>
                <p className="text-sm leading-relaxed text-muted">{study.body}</p>
                <Link href="/case-studies" className="mt-auto flex items-center gap-1.5 pt-2 text-sm font-semibold text-primary">
                  Read the approach <ArrowUpRight size={15} aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Latest reports */}
      <section className="bg-sky py-16 sm:py-20">
        <div className="shell">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-cyan">Fresh from the desk</span>
              <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
                <span className="grad-text">Latest Reports</span>
              </h2>
            </div>
            <Link href="/reports" className="flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline">
              See all reports <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>

          {reports.length > 0 ? (
            <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {reports.slice(0, 4).map((report) => (
                <article key={report.id} className="flex flex-col overflow-hidden rounded-card bg-white shadow-sm transition-shadow hover:shadow-lg">
                  <div className="grad-hero h-32 w-full" aria-hidden="true" />
                  <div className="flex flex-1 flex-col gap-3 p-6">
                    {formatDate(report.published_at) && (
                      <span className="text-xs font-semibold text-muted-light">{formatDate(report.published_at)}</span>
                    )}
                    <h3 className="line-clamp-3 font-display text-base font-bold leading-snug text-ink">{report.title}</h3>
                    {report.cagr && <span className="text-xs font-semibold text-cyan">CAGR {report.cagr}</span>}
                    <Link
                      href={`/reports/${report.slug}`}
                      className="grad-cta mt-auto w-fit rounded-tile px-4 py-2.5 text-xs font-bold uppercase tracking-wider"
                    >
                      Read more
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <p className="mt-9 text-sm text-muted">New research is being added to the catalogue &mdash; check back shortly.</p>
          )}
        </div>
      </section>
    </>
  );
}

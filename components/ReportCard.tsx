import Link from "next/link";
import type { ContentItem } from "@/lib/api/content";

function formatPrice(price?: number) {
  if (!price) return null;
  return `$${price.toLocaleString()}`;
}

export function ReportCard({ report }: { report: ContentItem }) {
  const badges = [report.cagr && `CAGR ${report.cagr}`, report.study_period, report.largest_market].filter(Boolean) as string[];
  const meta = [formatPrice(report.price), report.published_at ? new Date(report.published_at).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) : null].filter(Boolean);

  return (
    <article className="flex flex-col gap-4 rounded-card border border-line p-6 transition-colors hover:border-primary">
      <div className="flex items-center justify-between gap-3">
        <span className="text-xs font-bold uppercase tracking-wider text-muted">{report.type}</span>
        {report.sku && <span className="text-xs font-bold text-muted-light">{report.sku}</span>}
      </div>
      <h3 className="text-balance font-display text-xl font-semibold leading-snug text-ink">{report.title}</h3>
      {badges.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {badges.map((badge) => (
            <span key={badge} className="rounded-full bg-surface px-3 py-1.5 text-xs font-bold text-ink first:bg-primary/10 first:text-primary">
              {badge}
            </span>
          ))}
        </div>
      )}
      <div className="mt-auto flex items-center justify-between gap-3 pt-1">
        <span className="text-xs text-muted">{meta.join(" · ") || "Market research report"}</span>
        <Link href={`/reports/${report.slug}`} className="text-sm font-semibold text-primary">
          Read more →
        </Link>
      </div>
    </article>
  );
}

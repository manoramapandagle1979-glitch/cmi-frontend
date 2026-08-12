import Link from "next/link";
import type { ContentItem } from "@/lib/api/content";
import { ArrowUpRight } from "lucide-react";

export function ContentList({ items, basePath, startIndex = 0 }: { items: ContentItem[]; basePath: string; startIndex?: number }) {
  if (!items.length) return <div className="rounded-card bg-surface p-8 text-sm text-muted">No published content is available yet.</div>;

  return (
    <div className="flex flex-col gap-3">
      {items.map((item, index) => (
        <Link
          className="group grid grid-cols-[36px_minmax(0,1fr)_auto_20px] items-center gap-5 rounded-card border border-line p-5 transition-colors hover:border-primary hover:bg-surface-soft sm:p-6"
          key={item.id}
          href={`${basePath}/${item.slug}`}
        >
          <span className="text-xs font-bold text-primary">{String(startIndex + index + 1).padStart(2, "0")}</span>
          <div className="min-w-0">
            <h3 className="text-balance font-display text-lg font-semibold text-ink">{item.title}</h3>
            <p className="mt-1 line-clamp-2 text-sm text-muted">{item.excerpt || item.meta_description || "Open the research brief for scope and findings."}</p>
          </div>
          <div className="hidden flex-col items-end gap-1 text-xs text-muted sm:flex">
            {item.published_at && <span>{new Date(item.published_at).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" })}</span>}
            {item.study_period && <span>Study {item.study_period}</span>}
            {item.cagr && <span className="font-bold text-primary">CAGR {item.cagr}</span>}
          </div>
          <ArrowUpRight className="text-primary transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1" size={18} aria-hidden="true" />
        </Link>
      ))}
    </div>
  );
}

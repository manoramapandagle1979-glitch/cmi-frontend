import Link from "next/link";
import type { ContentItem } from "@/lib/api/content";
import { ArrowUpRight } from "lucide-react";

export function ContentList({ items, basePath, startIndex = 0 }: { items: ContentItem[]; basePath: string; startIndex?: number }) {
  if (!items.length) return <div className="empty">No published content is available yet.</div>;

  return (
    <div className="report-list">
      {items.map((item, index) => (
        <Link className="report-row group" key={item.id} href={`${basePath}/${item.slug}`}>
          <span className="report-index">{String(startIndex + index + 1).padStart(2, "0")}</span>
          <div className="report-main min-w-0">
            <h3>{item.title}</h3>
            <p className="line-clamp-2">{item.excerpt || item.meta_description || "Open the research brief for scope and findings."}</p>
          </div>
          <div className="report-meta">
            {item.published_at && <span>{new Date(item.published_at).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" })}</span>}
            {item.study_period && <span>Study {item.study_period}</span>}
            {item.cagr && <span>CAGR {item.cagr}</span>}
          </div>
          <ArrowUpRight className="report-arrow transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1" size={18} aria-hidden="true" />
        </Link>
      ))}
    </div>
  );
}

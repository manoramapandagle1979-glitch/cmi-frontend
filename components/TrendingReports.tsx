"use client";

import { useState } from "react";
import Link from "next/link";
import type { ContentItem } from "@/lib/api/content";
import { ReportCard } from "@/components/ReportCard";

export type TrendingTab = { slug: string; label: string; reports: ContentItem[] };

export function TrendingReports({ tabs }: { tabs: TrendingTab[] }) {
  const populated = tabs.filter((tab) => tab.reports.length > 0);
  const [active, setActive] = useState(populated[0]?.slug);
  const current = populated.find((tab) => tab.slug === active) ?? populated[0];

  if (!current) {
    return <p className="text-sm text-muted">New research is being added to the catalog — check back shortly.</p>;
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap gap-2 self-start rounded-full bg-surface p-1.5">
        {populated.map((tab) => (
          <button
            key={tab.slug}
            onClick={() => setActive(tab.slug)}
            className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${
              tab.slug === current.slug ? "bg-primary text-white" : "text-muted hover:text-ink"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        {current.reports.map((report) => (
          <ReportCard key={report.id} report={report} />
        ))}
      </div>
      <Link href={`/reports?category=${encodeURIComponent(current.slug)}`} className="self-start text-sm font-semibold text-primary">
        Browse all {current.label} research →
      </Link>
    </div>
  );
}

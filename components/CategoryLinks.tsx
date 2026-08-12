import Link from "next/link";
import type { ContentCategory } from "@/lib/api/content";
import { industries } from "@/lib/site-data";

const REGION_NAMES = new Set([
  "asia pacific",
  "china",
  "country",
  "europe",
  "india",
  "latin america",
  "middle east & africa",
  "middle east and africa",
  "north america",
  "regional",
]);

const topIndustryCount = 14;

function categoryHref(basePath: string, slug: string) {
  return `${basePath}?category=${encodeURIComponent(slug)}`;
}

const pillClass = (active: boolean) =>
  `inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
    active ? "bg-primary text-white" : "bg-surface text-muted hover:text-ink"
  }`;

function CategoryPill({ href, active, children }: { href: string; active: boolean; children: React.ReactNode }) {
  return (
    <Link href={href} aria-current={active ? "page" : undefined} className={pillClass(active)}>
      {children}
    </Link>
  );
}

export function CategoryLinks({
  categories = industries.map((item) => ({ name: item.name, slug: item.slug, count: 0 })),
  activeCategory,
  basePath = "/reports",
  className = "",
}: {
  categories?: ContentCategory[];
  activeCategory?: string;
  basePath?: string;
  className?: string;
}) {
  const regions = categories.filter((item) => REGION_NAMES.has(item.name.toLowerCase()));
  const industryList = categories
    .filter((item) => !REGION_NAMES.has(item.name.toLowerCase()))
    .sort((a, b) => b.count - a.count);
  const topIndustries = industryList.slice(0, topIndustryCount);
  const moreIndustries = industryList.slice(topIndustryCount);
  const moreIsActive = moreIndustries.some((item) => item.slug === activeCategory);

  return (
    <div className={className}>
      <nav className="flex flex-wrap gap-2" aria-label="Report categories">
        <CategoryPill href={basePath} active={!activeCategory}>
          All
        </CategoryPill>
        {topIndustries.map((category) => (
          <CategoryPill key={category.slug} href={categoryHref(basePath, category.slug)} active={activeCategory === category.slug}>
            {category.name} {category.count > 0 && <span className="opacity-70">{category.count.toLocaleString()}</span>}
          </CategoryPill>
        ))}
      </nav>

      {moreIndustries.length > 0 && (
        <details className="mt-2" open={moreIsActive}>
          <summary className="inline-flex w-fit cursor-pointer list-none items-center gap-1 rounded-full bg-surface px-4 py-2 text-sm font-semibold text-muted transition-colors hover:text-ink [&::-webkit-details-marker]:hidden">
            +{moreIndustries.length} more categories
          </summary>
          <div className="mt-2 flex flex-wrap gap-2">
            {moreIndustries.map((category) => (
              <CategoryPill key={category.slug} href={categoryHref(basePath, category.slug)} active={activeCategory === category.slug}>
                {category.name} {category.count > 0 && <span className="opacity-70">{category.count.toLocaleString()}</span>}
              </CategoryPill>
            ))}
          </div>
        </details>
      )}

      {regions.length > 0 && (
        <nav className="mt-3 flex flex-wrap items-center gap-2" aria-label="Filter by region">
          <span className="text-xs font-semibold text-muted">Region</span>
          {regions.map((category) => (
            <CategoryPill key={category.slug} href={categoryHref(basePath, category.slug)} active={activeCategory === category.slug}>
              {category.name} {category.count > 0 && <span className="opacity-70">{category.count.toLocaleString()}</span>}
            </CategoryPill>
          ))}
        </nav>
      )}
    </div>
  );
}

import Link from "next/link";
import type { ContentCategory } from "@/lib/api/content";
import { industries } from "@/lib/site-data";

function categoryHref(basePath: string, slug: string) {
  return `${basePath}?category=${encodeURIComponent(slug)}`;
}

export function CategoryLinks({ categories = industries.map((item) => ({ name: item.name, slug: item.slug, count: 0 })), activeCategory, basePath = "/reports", className = "" }: { categories?: ContentCategory[]; activeCategory?: string; basePath?: string; className?: string }) {
  return (
    <nav className={`category-links ${className}`.trim()} aria-label="Report categories">
      <Link href={basePath} aria-current={!activeCategory ? "page" : undefined}>All</Link>
      {categories.map((category) => (
        <Link href={categoryHref(basePath, category.slug)} key={category.slug} aria-current={activeCategory === category.slug ? "page" : undefined}>
          {category.name} {category.count > 0 && <span>{category.count.toLocaleString()}</span>}
        </Link>
      ))}
    </nav>
  );
}

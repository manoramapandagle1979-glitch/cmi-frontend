import Link from "next/link";
import { redirect } from "next/navigation";
import { CategoryLinks } from "@/components/CategoryLinks";
import { ContentList } from "@/components/ContentList";
import { Pagination } from "@/components/Pagination";
import { listContentCategories, listContentPage } from "@/lib/api/content";

type Resource = "reports" | "blogs" | "press-releases";
export type ListingParams = { page?: string; q?: string; category?: string; sort?: string };
const pageSize = 20;

export async function ListingPage({ resource, basePath, title, description, searchParams }: {
  resource: Resource; basePath: string; title: string; description: string; searchParams: Promise<ListingParams>;
}) {
  const raw = await searchParams;
  const requested = Number.parseInt(raw.page ?? "1", 10);
  const page = Number.isFinite(requested) && requested > 0 ? requested : 1;
  const q = raw.q?.trim() ?? "";
  const category = raw.category?.trim() ?? "";
  const sort = ["newest", "oldest", "title"].includes(raw.sort ?? "") ? raw.sort! : "newest";
  const [result, categories] = await Promise.all([
    listContentPage(resource, pageSize, (page - 1) * pageSize, { q, category, sort }),
    listContentCategories(resource),
  ]);
  const totalPages = Math.max(1, Math.ceil(result.total / pageSize));
  const activeCategory = categories.find((item) => item.slug === category);

  if (page > totalPages) {
    const params = new URLSearchParams();
    if (q) params.set("q", q);
    if (category) params.set("category", category);
    if (sort !== "newest") params.set("sort", sort);
    if (totalPages > 1) params.set("page", String(totalPages));
    redirect(params.size ? `${basePath}?${params}` : basePath);
  }

  const first = result.total ? (page - 1) * pageSize + 1 : 0;
  const last = Math.min(page * pageSize, result.total);
  const hasFilters = Boolean(q || category || sort !== "newest");
  const preserved = { q: q || undefined, category: category || undefined, sort: sort !== "newest" ? sort : undefined };

  return <main>
    <div className="page-hero"><div className="shell"><h1>{title}</h1><p>{description}</p></div></div>
    {categories.length > 0 && <section className="category-browser" aria-labelledby={`${resource}-categories`}><div className="shell">
      <div className="category-browser-heading"><h2 id={`${resource}-categories`}>Filter by category</h2><span>{categories.length} available categories</span></div>
      <CategoryLinks categories={categories} activeCategory={category} basePath={basePath} />
    </div></section>}
    <section className="section report-catalog"><div className="shell">
      <form className="listing-filters" action={basePath}>
        <div className="listing-search"><label htmlFor={`${resource}-q`}>Search this listing</label><input id={`${resource}-q`} name="q" defaultValue={q} placeholder={`Search ${title.toLowerCase()}`} /></div>
        <div><label htmlFor={`${resource}-category`}>Category</label><select id={`${resource}-category`} name="category" defaultValue={category}><option value="">All categories</option>{categories.map((item)=><option key={item.slug} value={item.slug}>{item.name} ({item.count})</option>)}</select></div>
        <div><label htmlFor={`${resource}-sort`}>Sort by</label><select id={`${resource}-sort`} name="sort" defaultValue={sort}><option value="newest">Newest first</option><option value="oldest">Oldest first</option><option value="title">Title A to Z</option></select></div>
        <button type="submit">Apply filters</button>
        {hasFilters && <Link className="clear-filters" href={basePath}>Clear all</Link>}
      </form>
      <div className="catalog-summary" aria-live="polite"><strong>{result.total ? `${first.toLocaleString()}–${last.toLocaleString()} of ${result.total.toLocaleString()}` : "No matches"}</strong><span>{activeCategory ? activeCategory.name : q ? `Results for “${q}”` : "All published content"}</span></div>
      <ContentList items={result.items} basePath={basePath} startIndex={(page - 1) * pageSize} />
      <Pagination page={page} totalPages={totalPages} basePath={basePath} params={preserved} />
    </div></section>
  </main>;
}

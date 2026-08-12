import Link from "next/link";
import { redirect } from "next/navigation";
import { CategoryLinks } from "@/components/CategoryLinks";
import { ContentList } from "@/components/ContentList";
import { Pagination } from "@/components/Pagination";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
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

  return (
    <main id="main" className="page-shell pb-5">
      <section className="rounded-panel bg-white p-8 sm:p-11">
        <h1 className="text-balance font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl">{title}</h1>
        <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-muted">{description}</p>
      </section>

      {categories.length > 0 && (
        <section className="rounded-panel bg-white p-8 sm:p-11" aria-labelledby={`${resource}-categories`}>
          <div className="mb-4 flex items-baseline justify-between gap-4">
            <h2 id={`${resource}-categories`} className="font-display text-lg font-semibold text-ink">Filter by category</h2>
            <span className="text-sm text-muted">{categories.length} available categories</span>
          </div>
          <CategoryLinks categories={categories} activeCategory={category} basePath={basePath} />
        </section>
      )}

      <section className="rounded-panel bg-white p-8 sm:p-11">
        <form className="grid gap-4 sm:grid-cols-[minmax(0,1fr)_200px_200px_auto]" action={basePath}>
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-muted" htmlFor={`${resource}-q`}>Search this listing</label>
            <Input id={`${resource}-q`} name="q" defaultValue={q} placeholder={`Search ${title.toLowerCase()}`} />
          </div>
          <div className="flex flex-col gap-1.5">
            <span className="text-xs font-semibold text-muted">Category</span>
            <Select
              aria-label="Category"
              name="category"
              defaultValue={category}
              options={[{ label: "All categories", value: "" }, ...categories.map((item) => ({ label: `${item.name} (${item.count})`, value: item.slug }))]}
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <span className="text-xs font-semibold text-muted">Sort by</span>
            <Select
              aria-label="Sort by"
              name="sort"
              defaultValue={sort}
              options={[
                { label: "Newest first", value: "newest" },
                { label: "Oldest first", value: "oldest" },
                { label: "Title A to Z", value: "title" },
              ]}
            />
          </div>
          <div className="flex items-end gap-3">
            <button type="submit" className="min-h-[50px] rounded-full bg-primary px-6 text-sm font-semibold text-white transition-colors hover:bg-primary-pressed">Apply</button>
            {hasFilters && <Link className="text-sm font-semibold text-primary" href={basePath}>Clear all</Link>}
          </div>
        </form>

        <div className="mt-8 mb-4 flex items-baseline justify-between gap-4" aria-live="polite">
          <strong className="font-display text-lg font-semibold text-ink">{result.total ? `${first.toLocaleString()}–${last.toLocaleString()} of ${result.total.toLocaleString()}` : "No matches"}</strong>
          <span className="text-sm text-muted">{activeCategory ? activeCategory.name : q ? `Results for "${q}"` : "All published content"}</span>
        </div>
        <ContentList items={result.items} basePath={basePath} startIndex={(page - 1) * pageSize} />
        <Pagination page={page} totalPages={totalPages} basePath={basePath} params={preserved} />
      </section>
    </main>
  );
}

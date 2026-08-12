import Link from "next/link";
import { SearchForm } from "@/components/SearchForm";
import { searchContent } from "@/lib/api/content";

export const metadata = { title: "Search market research" };

export default async function Search({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; type?: string }>;
}) {
  const params = await searchParams;
  const q = params.q?.trim() ?? "";
  const type = params.type ?? "";
  const result = await searchContent(q, type);

  return (
    <main id="main" className="page-shell pb-5">
      <section className="rounded-panel bg-white p-8 sm:p-11">
        <h1 className="text-balance font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl">Search market intelligence</h1>
        <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-muted">Find reports, analyst insights, and company announcements across the migrated CMI library.</p>
        <SearchForm query={q} type={type} />
      </section>
      <section className="rounded-panel bg-white p-8 sm:p-11">
        {q && <div className="mb-5 text-sm font-semibold text-muted">{result.total.toLocaleString()} results for &ldquo;{q}&rdquo;</div>}
        {!q && (
          <div className="grid gap-8 py-2 lg:grid-cols-[minmax(240px,.8fr)_minmax(0,1.2fr)]">
            <div>
              <h2 className="max-w-[18ch] text-balance font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl">Start with a market, company, or technology</h2>
              <p className="mt-3 max-w-xl text-[15px] text-muted">Search the full research library or browse a high-interest area.</p>
            </div>
            <nav className="grid grid-cols-1 border-t border-ink sm:grid-cols-2" aria-label="Suggested research searches">
              <Link className="flex min-h-[58px] items-center border-b border-line py-3 pr-5 font-semibold text-primary" href="/search?q=artificial+intelligence&type=report">Artificial intelligence</Link>
              <Link className="flex min-h-[58px] items-center border-b border-line py-3 pr-5 font-semibold text-primary" href="/search?q=renewable+energy&type=report">Renewable energy</Link>
              <Link className="flex min-h-[58px] items-center border-b border-line py-3 pr-5 font-semibold text-primary" href="/search?q=medical+devices&type=report">Medical devices</Link>
              <Link className="flex min-h-[58px] items-center border-b border-line py-3 pr-5 font-semibold text-primary" href="/reports">Browse all reports</Link>
            </nav>
          </div>
        )}
        <div className={q ? "flex flex-col gap-3" : "flex flex-col gap-3 mt-2"}>
          {result.items.map((item) => {
            const base = item.type === "report" ? "/reports" : item.type === "blog" ? "/blog" : "/press-releases";
            return (
              <article className="rounded-card border border-line p-5 transition-colors hover:border-primary sm:p-6" key={item.id}>
                <span className="text-xs font-bold uppercase tracking-wider text-primary">{item.type.replace("_", " ")}</span>
                <h2 className="mt-1 font-display text-xl font-semibold text-ink">
                  <Link href={`${base}/${item.slug}`} className="hover:text-primary">{item.title}</Link>
                </h2>
                <p className="mt-1 line-clamp-2 text-sm text-muted">{item.excerpt || "Open this record for the complete research summary."}</p>
              </article>
            );
          })}
          {q && !result.items.length && <p className="text-sm text-muted">No matching research was found. Try a broader industry or technology term.</p>}
        </div>
      </section>
    </main>
  );
}

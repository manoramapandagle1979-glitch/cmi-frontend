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
    <main>
      <div className="page-hero">
        <div className="shell">
          <h1>Search market intelligence</h1>
          <p>Find reports, analyst insights, and company announcements across the migrated CMI library.</p>
          <SearchForm query={q} type={type} />
        </div>
      </div>
      <section className="section">
        <div className="shell">
          {q && <div className="result-count">{result.total.toLocaleString()} results for “{q}”</div>}
          {!q && (
            <div className="search-empty">
              <div>
                <h2>Start with a market, company, or technology</h2>
                <p>Search the full research library or browse a high-interest area.</p>
              </div>
              <nav aria-label="Suggested research searches">
                <Link href="/search?q=artificial+intelligence&type=report">Artificial intelligence</Link>
                <Link href="/search?q=renewable+energy&type=report">Renewable energy</Link>
                <Link href="/search?q=medical+devices&type=report">Medical devices</Link>
                <Link href="/reports">Browse all reports</Link>
              </nav>
            </div>
          )}
          <div className={q ? "search-results" : "search-results search-results-empty"}>
            {result.items.map((item) => {
              const base = item.type === "report" ? "/reports" : item.type === "blog" ? "/blog" : "/press-releases";
              return (
                <article className="search-result" key={item.id}>
                  <span>{item.type.replace("_", " ")}</span>
                  <h2><Link href={`${base}/${item.slug}`}>{item.title}</Link></h2>
                  <p>{item.excerpt || "Open this record for the complete research summary."}</p>
                </article>
              );
            })}
            {q && !result.items.length && <p>No matching research was found. Try a broader industry or technology term.</p>}
          </div>
        </div>
      </section>
    </main>
  );
}

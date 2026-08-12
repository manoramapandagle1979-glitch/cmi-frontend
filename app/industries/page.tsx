import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { industries } from "@/lib/site-data";
import { listContentCategories } from "@/lib/api/content";

export const metadata = {
  title: "Industries",
  description: "Browse Custom Market Insights research coverage across healthcare, technology, energy, chemicals, automotive, and eleven further industries.",
};

export default async function IndustriesPage() {
  const categories = await listContentCategories("reports");
  const countBySlug = new Map(categories.map((category) => [category.slug, category.count]));

  return (
    <main id="main">
      <section className="grad-hero pt-28 pb-14 sm:pt-32 sm:pb-16">
        <div className="shell">
          <span className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-cyan-soft">
            Coverage
          </span>
          <h1 className="mt-6 max-w-4xl font-display text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl">
            {industries.length} industries under continuous coverage
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-on-primary sm:text-lg">
            Every industry below is tracked by named analysts, with reports re-based as market conditions change.
            Select one to browse its published research.
          </p>
        </div>
      </section>

      <section className="bg-white py-14 sm:py-16">
        <div className="shell grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((industry) => {
            const count = countBySlug.get(industry.slug);
            return (
              <Link
                key={industry.slug}
                href={`/reports?category=${encodeURIComponent(industry.slug)}`}
                className="group flex flex-col gap-2 rounded-card border border-line p-6 transition-colors hover:border-cyan hover:bg-sky"
              >
                <div className="flex items-start justify-between gap-3">
                  <h2 className="font-display text-base font-bold leading-snug text-ink group-hover:text-primary">{industry.name}</h2>
                  {count ? (
                    <span className="shrink-0 rounded-full bg-sky px-2.5 py-1 text-xs font-bold text-primary group-hover:bg-white">
                      {count.toLocaleString()}
                    </span>
                  ) : null}
                </div>
                <p className="text-sm leading-relaxed text-muted">{industry.detail}</p>
                <span className="mt-auto flex items-center gap-1.5 pt-3 text-sm font-semibold text-primary">
                  View reports <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="bg-sky py-14 sm:py-16">
        <div className="shell flex flex-wrap items-center justify-between gap-8">
          <div className="max-w-xl">
            <h2 className="font-display text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
              Your market not listed?
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-muted">
              Coverage extends well beyond the headline categories, and we build custom studies for markets that
              have no published report at all.
            </p>
          </div>
          <Link href="/contact-us?intent=custom-proposal" className="grad-cta flex items-center gap-2 rounded-full px-7 py-4 text-sm font-semibold shadow-lg">
            Request Custom Project Proposal <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </main>
  );
}

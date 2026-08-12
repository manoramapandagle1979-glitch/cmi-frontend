import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import type { StaticPage } from "@/lib/static-pages";

export function StaticMarketingPage({ page }: { page: StaticPage }) {
  return (
    <main id="main" className="page-shell pb-5">
      <section className="grid gap-8 rounded-panel bg-primary p-8 sm:p-11 lg:grid-cols-[minmax(0,1.1fr)_minmax(280px,.7fr)] lg:items-end">
        <h1 className="text-balance font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">{page.title}</h1>
        <div>
          <p className="text-lg leading-relaxed text-white">{page.intro}</p>
          <span className="mt-4 block border-t border-primary-raised pt-4 text-sm leading-relaxed text-on-primary">{page.summary}</span>
        </div>
      </section>

      <section className="flex flex-col rounded-panel bg-white p-8 sm:p-11">
        {page.sections.map((section, index) => (
          <article
            key={section.title}
            className={`grid gap-6 py-8 sm:grid-cols-[minmax(200px,.55fr)_1fr] ${index === 0 ? "pt-0" : "border-t border-line"} ${index === page.sections.length - 1 ? "" : ""}`}
          >
            <h2 className="font-display text-2xl font-semibold text-ink">{section.title}</h2>
            <div>
              <p className="max-w-2xl text-[15px] leading-relaxed text-muted">{section.body}</p>
              {section.points && (
                <ul className="mt-4 flex flex-col gap-2.5">
                  {section.points.map((point) => (
                    <li key={point} className="flex items-start gap-2 text-sm text-ink">
                      <Check size={16} className="mt-0.5 shrink-0 text-primary" aria-hidden="true" />
                      {point}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </article>
        ))}
      </section>

      {page.cta && (
        <section className="flex flex-wrap items-center justify-between gap-8 rounded-panel bg-white p-8 sm:p-11">
          <div className="max-w-xl">
            <h2 className="font-display text-3xl font-bold tracking-tight text-ink">{page.cta.title}</h2>
            <p className="mt-3 text-[15px] leading-relaxed text-muted">{page.cta.body}</p>
          </div>
          <Link href={page.cta.href} className="flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-primary-pressed">
            {page.cta.label}<ArrowRight size={18} aria-hidden="true" />
          </Link>
        </section>
      )}
    </main>
  );
}

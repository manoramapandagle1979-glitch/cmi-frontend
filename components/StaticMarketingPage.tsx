import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import type { StaticPage } from "@/lib/static-pages";

export function StaticMarketingPage({ page }: { page: StaticPage }) {
  return (
    <main>
      <section className="static-page-hero">
        <div className="shell static-page-hero-grid">
          <h1>{page.title}</h1>
          <div>
            <p>{page.intro}</p>
            <span>{page.summary}</span>
          </div>
        </div>
      </section>
      <section className="static-page-sections">
        <div className="shell">
          {page.sections.map((section) => (
            <article className="static-page-section" key={section.title}>
              <h2>{section.title}</h2>
              <div>
                <p>{section.body}</p>
                {section.points && (
                  <ul>
                    {section.points.map((point) => <li key={point}><Check size={16} aria-hidden="true" />{point}</li>)}
                  </ul>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>
      {page.cta && (
        <section className="static-page-cta">
          <div className="shell">
            <div>
              <h2>{page.cta.title}</h2>
              <p>{page.cta.body}</p>
            </div>
            <Link href={page.cta.href}>{page.cta.label}<ArrowRight size={18} aria-hidden="true" /></Link>
          </div>
        </section>
      )}
    </main>
  );
}

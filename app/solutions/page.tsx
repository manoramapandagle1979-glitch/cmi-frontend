import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { solutions, type SolutionDetail } from "@/lib/solutions";
import { solutionLinks } from "@/lib/site-data";

type ServiceEntry = { link: (typeof solutionLinks)[number]; detail: SolutionDetail };

export const metadata = {
  title: "Solutions",
  description: "Strategic advisory, commercial due diligence, market entry, competitor dashboards, primary research, and financial research support from Custom Market Insights.",
};

export default function SolutionsHub() {
  // "Meet the Analysts" lives in solutionLinks for the nav, but it is a team
  // page rather than a service line, so it is excluded from the service grid.
  const services = solutionLinks
    .map((link) => ({ link, detail: solutions[link.href.replace(/^\//, "")] }))
    .filter((entry): entry is ServiceEntry => Boolean(entry.detail));

  return (
    <main id="main">
      <section className="grad-hero pt-28 pb-14 sm:pt-32 sm:pb-16">
        <div className="shell">
          <span className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-cyan-soft">
            Solutions
          </span>
          <h1 className="mt-6 max-w-4xl font-display text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl">
            Six ways to put the research desk to work
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-on-primary sm:text-lg">
            The published catalogue answers the general question. These practices exist for the specific one &mdash;
            scoped around your decision, your geography, and your timetable.
          </p>
        </div>
      </section>

      <section className="bg-white py-14 sm:py-16">
        <div className="shell grid gap-5 md:grid-cols-2">
          {services.map(({ link, detail }) => (
            <Link
              key={link.href}
              href={link.href}
              className="group flex flex-col gap-3 rounded-card border border-line p-7 transition-colors hover:border-cyan hover:bg-sky"
            >
              <span className="text-xs font-bold uppercase tracking-wider text-cyan">{detail.eyebrow}</span>
              <h2 className="font-display text-xl font-bold leading-snug text-ink group-hover:text-primary">{detail.title}</h2>
              <p className="text-sm leading-relaxed text-muted">{detail.intro}</p>
              <dl className="mt-1 flex flex-wrap gap-x-6 gap-y-2">
                {detail.facts.map((fact) => (
                  <div key={fact.label}>
                    <dt className="text-[11px] font-bold uppercase tracking-wider text-muted-light">{fact.label}</dt>
                    <dd className="text-sm font-semibold text-ink">{fact.value}</dd>
                  </div>
                ))}
              </dl>
              <span className="mt-auto flex items-center gap-1.5 pt-3 text-sm font-semibold text-primary">
                Explore <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-sky py-14 sm:py-16">
        <div className="shell flex flex-wrap items-center justify-between gap-8">
          <div className="max-w-xl">
            <h2 className="font-display text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
              Not sure which one fits?
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-muted">
              Describe the decision and the evidence you already hold. We will tell you which route answers it &mdash;
              including when a published report is enough.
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

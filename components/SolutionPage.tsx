import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import type { SolutionDetail } from "@/lib/solutions";
import { solutionLinks } from "@/lib/site-data";

export function SolutionPage({ solution, slug }: { solution: SolutionDetail; slug: string }) {
  const others = solutionLinks.filter((link) => link.href !== `/${slug}`).slice(0, 3);

  return (
    <main id="main">
      {/* Hero */}
      <section className="grad-hero pt-28 pb-14 sm:pt-32 sm:pb-16">
        <div className="shell">
          <span className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-cyan-soft">
            {solution.eyebrow}
          </span>
          <h1 className="mt-6 max-w-4xl font-display text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl">
            {solution.title}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-on-primary sm:text-lg">{solution.intro}</p>

          <dl className="mt-10 grid gap-4 sm:grid-cols-3">
            {solution.facts.map((fact) => (
              <div key={fact.label} className="rounded-card border border-white/15 bg-white/10 p-5">
                <dt className="text-xs font-bold uppercase tracking-wider text-cyan-soft">{fact.label}</dt>
                <dd className="mt-1.5 font-display text-lg font-bold text-white">{fact.value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link href="/contact-us?intent=custom-proposal" className="grad-cta flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold">
              Request Custom Project Proposal <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link href="/reports" className="grad-border-dark flex items-center justify-center rounded-full px-7 py-3.5 text-sm font-semibold">
              Browse published reports
            </Link>
          </div>
        </div>
      </section>

      {/* Overview */}
      <section className="bg-white py-14 sm:py-16">
        <div className="shell grid gap-10 lg:grid-cols-[minmax(0,0.4fr)_minmax(0,1fr)]">
          <h2 className="font-display text-2xl font-extrabold tracking-tight">
            <span className="grad-text">How it works</span>
          </h2>
          <p className="max-w-[72ch] text-base leading-relaxed text-muted">{solution.overview}</p>
        </div>
      </section>

      {/* Deliverables */}
      <section className="bg-sky py-14 sm:py-16">
        <div className="shell">
          <h2 className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
            <span className="grad-text">What you receive</span>
          </h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {solution.deliverables.map((item) => (
              <article key={item.title} className="flex flex-col gap-2 rounded-card bg-white p-6 shadow-sm">
                <h3 className="font-display text-base font-bold text-ink">{item.title}</h3>
                <p className="text-sm leading-relaxed text-muted">{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Audience + process */}
      <section className="bg-white py-14 sm:py-16">
        <div className="shell grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
              <span className="grad-text">Who this is for</span>
            </h2>
            <ul className="mt-6 flex flex-col gap-3">
              {solution.audience.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-ink">
                  <Check size={16} className="mt-0.5 shrink-0 text-cyan" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
              <span className="grad-text">How an engagement runs</span>
            </h2>
            <ol className="mt-6 flex flex-col gap-5">
              {solution.process.map((step, index) => (
                <li key={step.title} className="flex gap-4">
                  <span className="grad-cta flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold">
                    {index + 1}
                  </span>
                  <div>
                    <h3 className="font-display text-base font-bold text-ink">{step.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted">{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Related solutions */}
      <section className="bg-white pb-14 sm:pb-16">
        <div className="shell">
          <h2 className="font-display text-lg font-bold text-ink">Other CMI solutions</h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-3">
            {others.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="group flex flex-col gap-1.5 rounded-card border border-line p-5 transition-colors hover:border-cyan hover:bg-sky"
              >
                <span className="font-display text-sm font-bold text-ink group-hover:text-primary">{link.label}</span>
                <span className="text-xs leading-snug text-muted">{link.detail}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-sky py-14 sm:py-16">
        <div className="shell flex flex-wrap items-center justify-between gap-8">
          <div className="max-w-xl">
            <h2 className="font-display text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">{solution.cta.title}</h2>
            <p className="mt-3 text-[15px] leading-relaxed text-muted">{solution.cta.body}</p>
          </div>
          <Link href="/contact-us?intent=custom-proposal" className="grad-cta flex items-center gap-2 rounded-full px-7 py-4 text-sm font-semibold shadow-lg">
            Start the conversation <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </main>
  );
}

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HomeHero } from "@/components/home/HomeHero";
import { VideoSection } from "@/components/home/VideoSection";
import { ClientMarquee } from "@/components/home/ClientMarquee";
import { ImpactStats } from "@/components/home/ImpactStats";
import { CaseStudiesReports } from "@/components/home/CaseStudiesReports";
import { TrendingReports, type TrendingTab } from "@/components/TrendingReports";
import { Faq, type FaqItem } from "@/components/Faq";
import { listContent, listContentCategories, listContentPage } from "@/lib/api/content";
import { industries, solutionLinks } from "@/lib/site-data";

const faqs: FaqItem[] = [
  { q: "What does a CMI report include?", a: "Every report covers revenue estimation and forecast, company profiles, the competitive landscape, growth factors and recent trends, segmented by product, application and region." },
  { q: "Can I request a sample before buying?", a: "Yes. Request a free sample for any report and review the scope and table of contents before committing." },
  { q: "What licence types are available?", a: "Reports are available as single-user, team, or enterprise licences. Final payment is handled securely after your order request is reviewed." },
  { q: "Do you take on custom research mandates?", a: "Our consultancy practice builds bespoke studies, competitive benchmarking, and market-entry work on top of the syndicated catalog." },
  { q: "How current is the data?", a: "Reports are re-based with the latest published year as the base year and a multi-year forecast window, with interim updates when market conditions shift materially." },
];

export default async function Home() {
  const [reports, categories] = await Promise.all([
    listContent("reports", 6),
    listContentCategories("reports"),
  ]);

  const topCategories = [...categories].sort((a, b) => b.count - a.count).slice(0, 5);
  const tabReportLists = await Promise.all(topCategories.map((category) => listContentPage("reports", 4, 0, { category: category.slug })));
  const trendingTabs: TrendingTab[] = topCategories.map((category, index) => ({
    slug: category.slug,
    label: category.name,
    reports: tabReportLists[index].items,
  }));

  return (
    <main id="main">
      {/* Scroll 1 — hero and search */}
      <HomeHero />

      {/* Scroll 2 — services video */}
      <VideoSection />

      {/* Scroll 3 — client list and custom proposal CTA */}
      <ClientMarquee />

      {/* Solutions overview — the seven services from the brief's navigation */}
      <section className="bg-white py-16 sm:py-20">
        <div className="shell">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-wider text-cyan">Solutions</span>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
              <span className="grad-text">Built around the decision in front of you</span>
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-muted">
              Syndicated reports answer the general question. These practices exist for the specific one.
            </p>
          </div>
          <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {solutionLinks.slice(0, 6).map((solution) => (
              <Link
                key={solution.href}
                href={solution.href}
                className="group flex flex-col gap-2 rounded-card border border-line p-6 transition-colors hover:border-cyan hover:bg-sky"
              >
                <h3 className="font-display text-base font-bold leading-snug text-ink group-hover:text-primary">{solution.label}</h3>
                <p className="text-sm leading-relaxed text-muted">{solution.detail}</p>
                <span className="mt-auto flex items-center gap-1.5 pt-3 text-sm font-semibold text-primary">
                  Learn more <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Scroll 4 — impact */}
      <ImpactStats />

      {/* Scroll 5 — case studies and latest reports */}
      <CaseStudiesReports reports={reports} />

      {/* Trending by industry — retained from the previous home page */}
      {trendingTabs.length > 0 && (
        <section className="bg-white py-16 sm:py-20">
          <div className="shell">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div className="max-w-xl">
                <span className="text-xs font-bold uppercase tracking-wider text-cyan">Trending by industry</span>
                <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
                  <span className="grad-text">Where the market is moving</span>
                </h2>
              </div>
              <Link className="flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline" href="/reports">
                Explore all research <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
            <div className="mt-9">
              <TrendingReports tabs={trendingTabs} />
            </div>
          </div>
        </section>
      )}

      {/* Industries */}
      <section className="grad-hero py-16 sm:py-20">
        <div className="shell">
          <div className="flex flex-col items-center gap-3 text-center">
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              {industries.length} industries, one research desk
            </h2>
            <p className="max-w-2xl text-[15px] leading-relaxed text-on-primary">
              Every report is backed by primary interviews, validated secondary data, and CMI&apos;s own modelling.
            </p>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {industries.map((industry) => (
              <Link
                key={industry.slug}
                href={`/reports?category=${encodeURIComponent(industry.slug)}`}
                className="flex items-center justify-between gap-2 rounded-tile border border-white/15 bg-white/10 px-4 py-4 text-sm font-semibold text-white transition-colors hover:border-cyan hover:bg-white hover:text-primary"
              >
                <span>{industry.name}</span>
                <ArrowRight size={14} className="shrink-0 opacity-70" aria-hidden="true" />
              </Link>
            ))}
          </div>
          <div className="mt-8 flex justify-center">
            <Link href="/industries" className="grad-border-dark rounded-full px-7 py-3.5 text-sm font-semibold">
              Browse all industries
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white py-16 sm:py-20">
        <div className="shell grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="flex flex-col gap-3">
            <h2 className="font-display text-3xl font-extrabold tracking-tight">
              <span className="grad-text">Frequently asked questions</span>
            </h2>
            <p className="text-[15px] leading-relaxed text-muted">
              For anything not covered here, reach the research desk directly.
            </p>
            <a className="text-sm font-semibold text-primary hover:underline" href="mailto:support@custommarketinsights.com">
              support@custommarketinsights.com
            </a>
            <div className="grad-hero mt-3 flex flex-col gap-4 rounded-card p-7">
              <span className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-mint shadow-[0_0_0_4px_rgba(124,255,178,0.25)]" />
                <span className="text-xs font-bold uppercase tracking-wider text-cyan-soft">Research desk open</span>
              </span>
              <p className="font-display text-lg font-bold leading-snug text-white">Speak to the analyst who wrote the report</p>
              <div className="flex flex-col gap-2.5">
                <a href="tel:+17377342707" className="rounded-full bg-white px-4 py-3 text-center text-sm font-semibold text-ink hover:bg-sky">
                  Call +1 737 734 2707
                </a>
                <Link href="/contact-us?intent=custom-proposal" className="grad-border-dark rounded-full px-4 py-3 text-center text-sm font-semibold">
                  Request Custom Project Proposal
                </Link>
              </div>
            </div>
          </div>
          <Faq items={faqs} />
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-sky py-16 sm:py-20">
        <div className="shell flex flex-wrap items-center justify-between gap-8">
          <div className="max-w-xl">
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-ink">Bring us the market question.</h2>
            <p className="mt-3 text-[15px] leading-relaxed text-muted">
              We will help you find an existing study or define a custom brief with the right scope, sources, and delivery format.
            </p>
          </div>
          <Link href="/contact-us" className="grad-cta flex items-center gap-2 rounded-full px-7 py-4 text-sm font-semibold shadow-lg">
            Talk to the research team <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </main>
  );
}

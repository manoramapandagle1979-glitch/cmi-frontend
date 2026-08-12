import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";

const popularSearches = [
  { label: "Artificial intelligence", q: "artificial intelligence" },
  { label: "Renewable energy", q: "renewable energy" },
  { label: "Medical devices", q: "medical devices" },
  { label: "Semiconductors", q: "semiconductors" },
];

export function HomeHero() {
  return (
    <section className="grad-hero relative overflow-hidden pt-28 pb-16 sm:pt-32 sm:pb-20">
      <div className="shell relative flex flex-col items-center text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-cyan-soft">
          Independent market intelligence
        </span>

        <h1 className="mt-6 max-w-4xl font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
          Decisions. Not just <span className="grad-text-dark">Data</span>
        </h1>

        <p className="mt-5 max-w-2xl text-base leading-relaxed text-on-primary sm:text-lg">
          At Custom Market Insights we don&apos;t just report the market &mdash;{" "}
          <strong className="font-semibold text-cyan-bright">we make it decidable.</strong>
        </p>

        {/* Primary discovery path: search sits above the fold, as in the brief. */}
        <form className="mt-9 flex w-full max-w-2xl items-center gap-2 rounded-full bg-white p-2 pl-5 shadow-2xl" action="/search">
          <label className="sr-only" htmlFor="home-search">
            Search market research reports
          </label>
          <input
            id="home-search"
            name="q"
            placeholder="Search reports, markets, or companies"
            minLength={2}
            required
            className="min-w-0 flex-1 bg-transparent py-2.5 text-sm text-ink placeholder:text-muted-light focus:outline-none sm:text-base"
          />
          <input type="hidden" name="type" value="report" />
          <button
            type="submit"
            className="grad-cta flex shrink-0 items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold sm:px-6"
          >
            <Search size={17} aria-hidden="true" />
            <span className="hidden sm:inline">Search</span>
          </button>
        </form>

        <div className="mt-5 flex flex-wrap items-center justify-center gap-2 text-sm">
          <span className="font-semibold text-white/70">Popular:</span>
          {popularSearches.map((item) => (
            <Link
              key={item.q}
              href={`/search?q=${encodeURIComponent(item.q)}&type=report`}
              className="rounded-full border border-white/20 px-3.5 py-1.5 text-xs font-semibold text-white/85 transition-colors hover:border-cyan hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </div>

        <p className="mt-9 max-w-3xl text-sm leading-relaxed text-on-primary-muted">
          Our expertise spans market sizing and forecasting, competitive benchmarking, market-entry feasibility,
          commercial due diligence, primary interviews with industry experts, and dynamic tracking dashboards.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link href="/reports" className="grad-cta flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold">
            Explore Report Store <ArrowRight size={17} aria-hidden="true" />
          </Link>
          <Link
            href="/contact-us?intent=custom-proposal"
            className="grad-border-dark flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold"
          >
            Request Custom Project Proposal
          </Link>
        </div>
      </div>
    </section>
  );
}

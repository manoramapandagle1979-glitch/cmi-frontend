import { notFound, permanentRedirect, redirect } from "next/navigation";
import { resolveLegacyPath } from "@/lib/api/content";
import { staticPages } from "@/lib/static-pages";
import { solutions } from "@/lib/solutions";
import { StaticMarketingPage } from "@/components/StaticMarketingPage";
import { SolutionPage } from "@/components/SolutionPage";
import { ContactPage } from "@/components/ContactPage";

export async function generateMetadata({ params }: { params: Promise<{ legacy: string[] }> }) {
  const { legacy } = await params;
  const slug = legacy.length === 1 ? legacy[0] : undefined;

  // Titles omit the brand suffix — the root layout's metadata template
  // ("%s | Custom Market Insights") appends it.
  if (slug === "contact-us") {
    return { title: "Contact us", description: "Contact CMI for report samples, pricing, licensing, custom research, and order support." };
  }

  const solution = slug ? solutions[slug] : undefined;
  if (solution) {
    return { title: solution.eyebrow, description: solution.intro };
  }

  const page = slug ? staticPages[slug] : undefined;
  return page ? { title: page.title, description: page.intro } : {};
}

export default async function Legacy({
  params,
  searchParams,
}: {
  params: Promise<{ legacy: string[] }>;
  searchParams: Promise<{ intent?: string }>;
}) {
  const { legacy } = await params;
  const slug = legacy.length === 1 ? legacy[0] : undefined;

  if (slug === "contact-us") {
    const { intent } = await searchParams;
    return <ContactPage intent={intent} />;
  }

  // Solution detail pages are checked before the generic static pages so a
  // slug can be upgraded from a text page to a full solution page by adding
  // it to lib/solutions.ts alone.
  const solution = slug ? solutions[slug] : undefined;
  if (solution && slug) return <SolutionPage solution={solution} slug={slug} />;

  const page = slug ? staticPages[slug] : undefined;
  if (page) return <StaticMarketingPage page={page} />;

  const result = await resolveLegacyPath("/" + legacy.join("/"));
  if (!result) notFound();
  if (result.status === 301 || result.status === 308) permanentRedirect(result.target);
  redirect(result.target);
}

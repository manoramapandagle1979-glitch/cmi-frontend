import { notFound, permanentRedirect, redirect } from "next/navigation";
import { resolveLegacyPath } from "@/lib/api/content";
import { staticPages } from "@/lib/static-pages";
import { StaticMarketingPage } from "@/components/StaticMarketingPage";
import { ContactPage } from "@/components/ContactPage";

export async function generateMetadata({ params }: { params: Promise<{ legacy: string[] }> }) {
  const { legacy } = await params;
  const page = legacy.length === 1 ? staticPages[legacy[0]] : undefined;
  if (legacy.length === 1 && legacy[0] === "contact-us") {
    return { title: "Contact us | Custom Market Insights", description: "Contact CMI for report samples, pricing, licensing, custom research, and order support." };
  }
  return page ? { title: `${page.title} | Custom Market Insights`, description: page.intro } : {};
}

export default async function Legacy({ params }: { params: Promise<{ legacy: string[] }> }) {
  const { legacy } = await params;
  if (legacy.length === 1 && legacy[0] === "contact-us") return <ContactPage />;
  const page = legacy.length === 1 ? staticPages[legacy[0]] : undefined;
  if (page) return <StaticMarketingPage page={page} />;

  const result = await resolveLegacyPath("/" + legacy.join("/"));
  if (!result) notFound();
  if (result.status === 301 || result.status === 308) permanentRedirect(result.target);
  redirect(result.target);
}

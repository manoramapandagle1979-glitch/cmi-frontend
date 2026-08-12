import { notFound } from "next/navigation";
import { getContent } from "@/lib/api/content";
import { LegacyContent } from "@/components/LegacyContent";

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = await getContent("press-releases", slug);
  if (!item) notFound();

  return (
    <main id="main" className="page-shell pb-5">
      <section className="rounded-panel bg-white p-8 sm:p-11">
        <h1 className="text-balance font-display text-3xl font-semibold tracking-tight text-ink sm:text-5xl">{item.title}</h1>
        {item.excerpt && <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-muted">{item.excerpt}</p>}
      </section>
      <section className="rounded-panel bg-white p-8 sm:p-11">
        <article className="article"><LegacyContent html={item.body_html || "<p>This announcement is being normalized from the legacy archive.</p>"} /></article>
      </section>
    </main>
  );
}

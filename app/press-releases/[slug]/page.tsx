import { notFound } from "next/navigation";
import { getContent } from "@/lib/api/content";
import { LegacyContent } from "@/components/LegacyContent";

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = await getContent("press-releases", slug);
  if (!item) notFound();

  return (
    <main>
      <div className="page-hero"><div className="shell"><h1>{item.title}</h1><p>{item.excerpt}</p></div></div>
      <div className="shell article-shell">
        <article className="article"><LegacyContent html={item.body_html || "<p>This announcement is being normalized from the legacy archive.</p>"} /></article>
      </div>
    </main>
  );
}

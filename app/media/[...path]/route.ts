import { apiBaseUrl } from "@/lib/api/config";

export async function GET(_request: Request, { params }: { params: Promise<{ path: string[] }> }) {
  const { path } = await params;
  if (!path.length || path.some(segment => segment === "." || segment === "..")) {
    return new Response("Invalid media path", { status: 400 });
  }

  const apiOrigin = apiBaseUrl.replace(/\/api\/v1\/?$/, "");
  const source = `${apiOrigin}/media/${path.map(encodeURIComponent).join("/")}`;
  const response = await fetch(source, { cache: "force-cache" });

  if (!response.ok || !response.body) {
    return new Response("Media not found", { status: response.status });
  }

  return new Response(response.body, {
    headers: {
      "Content-Type": response.headers.get("Content-Type") ?? "application/octet-stream",
      "Cache-Control": "public, max-age=86400, stale-while-revalidate=604800",
    },
  });
}

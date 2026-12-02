import { cache } from "react";

export type PostSummary = {
  slug: string;
  title: string;
  excerpt: string;
  published_at: string;
};
export type Post = PostSummary & { body: string };

const summaryFields = "slug,title,excerpt,published_at";

async function query<T>(filters: Record<string, string>): Promise<T[]> {
  const origin = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_PUBLISHABLE_KEY;
  if (!origin && !key) return [];
  if (!origin || !key) throw new Error("Supabase configuration is incomplete.");
  const url = new URL("/rest/v1/posts", origin);
  url.search = new URLSearchParams({
    status: "eq.published",
    ...filters,
  }).toString();
  const response = await fetch(url, {
    headers: { apikey: key },
    signal: AbortSignal.timeout(8000),
    next: { revalidate: 60 },
  });
  if (!response.ok) throw new Error(`Supabase returned HTTP ${response.status}.`);
  return response.json() as Promise<T[]>;
}

export const readPosts = cache(async (limit = 100) =>
  query<PostSummary>({ select: summaryFields, order: "published_at.desc,slug.asc", limit: String(limit) })
);

export const readPost = cache(async (slug: string) => {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) return null;
  const rows = await query<Post>({ select: `${summaryFields},body`, slug: `eq.${slug}`, limit: "1" });
  return rows[0] ?? null;
});

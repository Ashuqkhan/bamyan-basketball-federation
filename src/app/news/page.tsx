import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import { supabase } from "@/lib/supabase";

export const revalidate = 60;

type Post = {
  id: string;
  slug: string;
  title_en: string;
  body_en: string | null;
  published_at: string | null;
};

export default async function NewsPage() {
  const { data, error } = await supabase
    .from("news")
    .select("id, slug, title_en, body_en, published_at")
    .order("published_at", { ascending: false });

  const posts = (data ?? []) as Post[];

  return (
    <>
      <PageHeader title="News" subtitle="Latest announcements and match reports." />
      <div className="mx-auto max-w-4xl px-4 py-12">
        {error && <p className="text-red-600">Could not load news.</p>}
        {!error && posts.length === 0 && <p className="text-night/70">No news yet.</p>}
        <ul className="space-y-6">
          {posts.map((p) => (
            <li key={p.id} className="rounded-lg border border-sand p-6">
              {p.published_at && (
                <p className="text-xs uppercase tracking-wide text-night/60">
                  {new Date(p.published_at).toLocaleDateString("en-GB", { dateStyle: "long" })}
                </p>
              )}
              <h2 className="mt-1 text-xl font-bold text-lake">
                <Link href={`/news/${p.slug}`} className="hover:text-hoop">{p.title_en}</Link>
              </h2>
              {p.body_en && <p className="mt-2 text-night/80">{p.body_en.slice(0, 140)}...</p>}
              <Link href={`/news/${p.slug}`} className="mt-3 inline-block text-sm font-semibold text-hoop">
                Read more →
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
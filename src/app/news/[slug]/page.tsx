import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHeader from "@/components/PageHeader";
import { supabase } from "@/lib/supabase";

export const revalidate = 60;

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const { data } = await supabase.from("news").select("title_en").eq("slug", slug).maybeSingle();
  return { title: data ? `${data.title_en} | BBF` : "News | BBF" };
}

export default async function NewsPostPage({ params }: Props) {
  const { slug } = await params;

  const { data: post } = await supabase
    .from("news")
    .select("title_en, body_en, published_at")
    .eq("slug", slug)
    .maybeSingle();

  if (!post) notFound();

  return (
    <>
      <PageHeader
        title={post.title_en}
        subtitle={
          post.published_at
            ? new Date(post.published_at).toLocaleDateString("en-GB", { dateStyle: "long" })
            : undefined
        }
      />
      <article className="mx-auto max-w-3xl px-4 py-12">
        <p className="whitespace-pre-line text-lg leading-relaxed text-night/80">{post.body_en}</p>
        <Link href="/news" className="mt-10 inline-block font-semibold text-hoop">
          ← Back to news
        </Link>
      </article>
    </>
  );
}
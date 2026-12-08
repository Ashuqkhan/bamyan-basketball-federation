import PageHeader from "@/components/PageHeader";
import { supabase } from "@/lib/supabase";

export const revalidate = 60;

export default async function GalleryPage() {
  const { data, error } = await supabase
    .from("gallery")
    .select("id, image_url, caption")
    .order("created_at", { ascending: false });
  const photos = data ?? [];

  return (
    <>
      <PageHeader title="Gallery" subtitle="Photos and videos from our games and events." />
      <div className="mx-auto max-w-6xl px-4 py-12">
        {error && <p className="text-red-600">Could not load the gallery.</p>}
        {!error && photos.length === 0 && <p className="text-night/70">No photos yet.</p>}
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {photos.map((p) => (
            <figure key={p.id}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.image_url} alt={p.caption ?? "Gallery photo"} loading="lazy"
                className="aspect-square w-full rounded-lg object-cover" />
              {p.caption && <figcaption className="mt-1 text-sm text-night/70">{p.caption}</figcaption>}
            </figure>
          ))}
        </div>
      </div>
    </>
  );
}
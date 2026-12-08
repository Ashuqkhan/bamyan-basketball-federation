import { revalidatePath } from "next/cache";
import { requireAdmin, fail } from "@/lib/admin";
import { uploadPhoto, deletePhoto } from "@/lib/upload";

export const dynamic = "force-dynamic";

const PATH = "/admin/gallery";
const input = "w-full rounded border border-night/30 px-3 py-2";

async function addPhoto(formData: FormData) {
  "use server";
  const supabase = await requireAdmin();
  const file = formData.get("photo");
  if (!(file instanceof File) || file.size === 0) fail(PATH, "Choose a photo.");

  const up = await uploadPhoto(supabase, file, "gallery");
  if (up.error || !up.url) fail(PATH, up.error ?? "Upload failed.");

  const { error } = await supabase.from("gallery").insert({
    image_url: up.url,
    caption: String(formData.get("caption") ?? "").trim() || null,
  });
  if (error) {
    await deletePhoto(supabase, up.url);
    fail(PATH, "Could not save the photo.");
  }
  revalidatePath("/gallery");
  revalidatePath(PATH);
}

async function removePhoto(formData: FormData) {
  "use server";
  const supabase = await requireAdmin();
  const id = String(formData.get("id") ?? "");
  const { data: row } = await supabase.from("gallery").select("image_url").eq("id", id).maybeSingle();
  await supabase.from("gallery").delete().eq("id", id);
  await deletePhoto(supabase, row?.image_url);
  revalidatePath("/gallery");
  revalidatePath(PATH);
}

export default async function AdminGalleryPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;
  const supabase = await requireAdmin();
  const { data: photos } = await supabase
    .from("gallery")
    .select("id, image_url, caption")
    .order("created_at", { ascending: false });

  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <h1 className="text-3xl font-extrabold text-lake">Gallery</h1>
      {error && <p className="mt-4 rounded bg-red-50 p-3 text-sm text-red-700">{error}</p>}

      <section className="mt-8 rounded-lg border border-sand p-6">
        <h2 className="text-xl font-bold text-lake">Upload a photo</h2>
        <form action={addPhoto} className="mt-4 space-y-4">
          <input name="photo" type="file" required accept="image/jpeg,image/png,image/webp" className="text-sm" />
          <input name="caption" placeholder="Caption (optional)" className={input} />
          <button className="rounded bg-hoop px-5 py-2 font-semibold text-night hover:opacity-90">Upload</button>
        </form>
        <p className="mt-3 text-xs text-night/60">JPG, PNG or WebP, up to 3 MB.</p>
      </section>

      <section className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3">
        {(photos ?? []).length === 0 && <p className="col-span-full text-night/70">No photos yet.</p>}
        {(photos ?? []).map((p) => (
          <figure key={p.id} className="rounded-lg border border-sand p-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={p.image_url} alt={p.caption ?? "Gallery photo"} className="aspect-square w-full rounded object-cover" />
            {p.caption && <figcaption className="mt-1 text-xs text-night/70">{p.caption}</figcaption>}
            <form action={removePhoto} className="mt-1">
              <input type="hidden" name="id" value={p.id} />
              <button className="text-xs font-semibold text-red-600 hover:underline">Delete</button>
            </form>
          </figure>
        ))}
      </section>
    </div>
  );
}
import type { SupabaseClient } from "@supabase/supabase-js";

const ALLOWED: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
};
const MAX_BYTES = 3 * 1024 * 1024; // 3 MB

export async function uploadPhoto(
  supabase: SupabaseClient,
  file: File,
  folder: string
): Promise<{ url?: string; error?: string }> {
  if (!file || file.size === 0) return {};
  const ext = ALLOWED[file.type];
  if (!ext) return { error: "Only JPG, PNG or WebP images are allowed." };
  if (file.size > MAX_BYTES) return { error: "Image must be under 3 MB." };

  const path = `${folder}/${crypto.randomUUID()}.${ext}`; // random name: no overwrites
  const { error } = await supabase.storage
    .from("photos")
    .upload(path, file, { contentType: file.type });
  if (error) return { error: "Upload failed. Please try again." };

  const { data } = supabase.storage.from("photos").getPublicUrl(path);
  return { url: data.publicUrl };
}

export async function deletePhoto(supabase: SupabaseClient, url?: string | null) {
  if (!url) return;
  const path = url.split("/object/public/photos/")[1];
  if (path) await supabase.storage.from("photos").remove([path]);
}
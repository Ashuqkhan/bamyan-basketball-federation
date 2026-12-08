
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { requireAdmin } from "@/lib/admin";

export const dynamic = "force-dynamic";

async function addNews(formData: FormData) {
  "use server";

  const supabase = await requireAdmin();

  const title = String(formData.get("title") ?? "").trim();
  const body = String(formData.get("body") ?? "").trim();
  const publish = formData.get("published") === "on";

  if (!title) return;

  const slug =
    title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") +
    "-" +
    Date.now().toString(36);

  await supabase.from("news").insert({
    slug,
    title_en: title,
    body_en: body,
    published: publish,
    published_at: publish ? new Date().toISOString() : null,
  });

  revalidatePath("/news");
  revalidatePath("/admin");
}

async function deleteNews(formData: FormData) {
  "use server";

  const supabase = await requireAdmin();

  await supabase
    .from("news")
    .delete()
    .eq("id", String(formData.get("id")));

  revalidatePath("/news");
  revalidatePath("/admin");
}

async function logout() {
  "use server";

  const supabase = await createClient();

  await supabase.auth.signOut();

  (await import("next/navigation")).redirect("/admin/login");
}

export default async function AdminPage() {
  const supabase = await requireAdmin();

  const { data: posts } = await supabase
    .from("news")
    .select("id, title_en, published, created_at")
    .order("created_at", { ascending: false });

  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-extrabold text-lake">
          Admin dashboard
        </h1>

        <form action={logout}>
          <button className="rounded border border-lake px-4 py-2 text-sm font-semibold text-lake hover:bg-lake hover:text-white">
            Log out
          </button>
        </form>
      </div>

      <section className="mt-10 rounded-lg border border-sand p-6">
        <h2 className="text-xl font-bold text-lake">
          Add a news post
        </h2>

        <form action={addNews} className="mt-4 space-y-4">
          <input
            name="title"
            required
            placeholder="Title"
            className="w-full rounded border border-night/30 px-3 py-2"
          />

          <textarea
            name="body"
            rows={6}
            placeholder="Write the post..."
            className="w-full rounded border border-night/30 px-3 py-2"
          />

          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" name="published" />
            Publish now (untick to save as a draft)
          </label>

          <button
            type="submit"
            className="rounded bg-hoop px-5 py-2 font-semibold text-night hover:opacity-90"
          >
            Save post
          </button>
        </form>
      </section>

      <section className="mt-10">
        <h2 className="text-xl font-bold text-lake">
          All posts
        </h2>

        <ul className="mt-4 space-y-3">
          {(posts ?? []).map((p) => (
            <li
              key={p.id}
              className="flex items-center justify-between rounded border border-sand p-4"
            >
              <div>
                <p className="font-semibold">{p.title_en}</p>

                <p className="text-xs text-night/60">
                  {p.published ? "Published" : "Draft"}
                </p>
              </div>

              <form action={deleteNews}>
                <input
                  type="hidden"
                  name="id"
                  value={p.id}
                />

                <button className="text-sm font-semibold text-red-600 hover:underline">
                  Delete
                </button>
              </form>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

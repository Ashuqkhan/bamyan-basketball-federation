import { revalidatePath } from "next/cache";
import { requireAdmin, fail } from "@/lib/admin";
import { uploadPhoto, deletePhoto } from "@/lib/upload";

export const dynamic = "force-dynamic";

const PATH = "/admin/teams";
const input = "w-full rounded border border-night/30 px-3 py-2";

function refresh() {
  revalidatePath("/teams");
  revalidatePath("/fixtures");
  revalidatePath(PATH);
}

async function addTeam(formData: FormData) {
  "use server";
  const supabase = await requireAdmin();
  const name = String(formData.get("name_en") ?? "").trim();
  const category = String(formData.get("category") ?? "");
  if (!name) fail(PATH, "Team name is required.");
  if (!["men", "women", "youth"].includes(category)) fail(PATH, "Choose a category.");

  const { error } = await supabase.from("teams").insert({
    name_en: name,
    name_fa: String(formData.get("name_fa") ?? "").trim() || null,
    name_ps: String(formData.get("name_ps") ?? "").trim() || null,
    category,
  });
  if (error) fail(PATH, "Could not save the team.");
  refresh();
}

async function deleteTeam(formData: FormData) {
  "use server";
  const supabase = await requireAdmin();
  const id = String(formData.get("id") ?? "");

  const { data: players } = await supabase.from("players").select("id, photo_url").eq("team_id", id);
  const { error } = await supabase.from("teams").delete().eq("id", id);
  if (error) fail(PATH, "This team has matches. Delete its matches first.");

  for (const p of players ?? []) await deletePhoto(supabase, p.photo_url);
  if (players?.length) await supabase.from("players").delete().in("id", players.map((p) => p.id));
  refresh();
}

async function addPlayer(formData: FormData) {
  "use server";
  const supabase = await requireAdmin();
  const teamId = String(formData.get("team_id") ?? "");
  const name = String(formData.get("full_name") ?? "").trim();
  if (!name) fail(PATH, "Player name is required.");

  const num = Number(formData.get("jersey_number"));
  const jersey = Number.isInteger(num) && num >= 0 && num < 100 ? num : null;

  let photoUrl: string | null = null;
  const file = formData.get("photo");
  if (file instanceof File && file.size > 0) {
    const up = await uploadPhoto(supabase, file, "players");
    if (up.error) fail(PATH, up.error);
    photoUrl = up.url ?? null;
  }

  const { error } = await supabase.from("players").insert({
    team_id: teamId,
    full_name: name,
    jersey_number: jersey,
    position: String(formData.get("position") ?? "").trim() || null,
    photo_url: photoUrl,
  });
  if (error) {
    await deletePhoto(supabase, photoUrl);
    fail(PATH, "Could not save the player.");
  }
  refresh();
}

async function deletePlayer(formData: FormData) {
  "use server";
  const supabase = await requireAdmin();
  const id = String(formData.get("id") ?? "");
  const { data: player } = await supabase.from("players").select("photo_url").eq("id", id).maybeSingle();
  await supabase.from("players").delete().eq("id", id);
  await deletePhoto(supabase, player?.photo_url);
  refresh();
}

type Team = {
  id: string;
  name_en: string;
  category: string;
  players: { id: string; full_name: string; jersey_number: number | null; position: string | null; photo_url: string | null }[];
};

export default async function AdminTeamsPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;
  const supabase = await requireAdmin();

  const { data } = await supabase
    .from("teams")
    .select("id, name_en, category, players(id, full_name, jersey_number, position, photo_url)")
    .order("name_en");
  const teams = (data ?? []) as unknown as Team[];

  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <h1 className="text-3xl font-extrabold text-lake">Teams & Players</h1>
      {error && <p className="mt-4 rounded bg-red-50 p-3 text-sm text-red-700">{error}</p>}

      <section className="mt-8 rounded-lg border border-sand p-6">
        <h2 className="text-xl font-bold text-lake">Add a team</h2>
        <form action={addTeam} className="mt-4 grid gap-4 md:grid-cols-2">
          <input name="name_en" required placeholder="Team name (English)" className={input} />
          <select name="category" required defaultValue="" className={input}>
            <option value="" disabled>Category</option>
            <option value="men">Men</option>
            <option value="women">Women</option>
            <option value="youth">Youth</option>
          </select>
          <input name="name_fa" dir="rtl" placeholder="نام تیم (دری)" className={input} />
          <input name="name_ps" dir="rtl" placeholder="د ټیم نوم (پښتو)" className={input} />
          <button className="rounded bg-hoop px-5 py-2 font-semibold text-night hover:opacity-90 md:col-span-2">
            Add team
          </button>
        </form>
      </section>

      <div className="mt-10 space-y-8">
        {teams.map((t) => (
          <section key={t.id} className="rounded-lg border border-sand p-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-lake">{t.name_en}</h2>
                <p className="text-xs uppercase text-night/60">{t.category}</p>
              </div>
              <form action={deleteTeam}>
                <input type="hidden" name="id" value={t.id} />
                <button className="text-sm font-semibold text-red-600 hover:underline">Delete team</button>
              </form>
            </div>

            <ul className="mt-4 space-y-2">
              {t.players.length === 0 && <li className="text-sm text-night/60">No players yet.</li>}
              {t.players.map((p) => (
                <li key={p.id} className="flex items-center justify-between gap-3 rounded bg-sand/30 p-2">
                  <div className="flex items-center gap-3">
                    {p.photo_url ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={p.photo_url} alt={p.full_name} className="h-12 w-12 rounded-full object-cover" />
                    ) : (
                      <div className="h-12 w-12 rounded-full bg-sand" />
                    )}
                    <span className="text-sm">
                      <strong>#{p.jersey_number ?? "-"}</strong> {p.full_name}
                      {p.position && <span className="text-night/60"> · {p.position}</span>}
                    </span>
                  </div>
                  <form action={deletePlayer}>
                    <input type="hidden" name="id" value={p.id} />
                    <button className="text-xs font-semibold text-red-600 hover:underline">Remove</button>
                  </form>
                </li>
              ))}
            </ul>

            <form action={addPlayer} className="mt-4 grid gap-3 border-t border-sand pt-4 md:grid-cols-4">
              <input type="hidden" name="team_id" value={t.id} />
              <input name="full_name" required placeholder="Player name" className={`${input} md:col-span-2`} />
              <input name="jersey_number" type="number" min={0} max={99} placeholder="No." className={input} />
              <input name="position" placeholder="Position" className={input} />
              <input name="photo" type="file" accept="image/jpeg,image/png,image/webp" className="text-sm md:col-span-3" />
              <button className="rounded bg-lake px-4 py-2 font-semibold text-white hover:opacity-90">Add player</button>
            </form>
          </section>
        ))}
      </div>
    </div>
  );
}
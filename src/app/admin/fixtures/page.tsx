import { revalidatePath } from "next/cache";
import { requireAdmin, fail } from "@/lib/admin";
import { kabulToIso, isoToKabulInput } from "@/lib/time";

export const dynamic = "force-dynamic";

const PATH = "/admin/fixtures";
const STATUSES = ["scheduled", "live", "finished", "postponed"];
const input = "w-full rounded border border-night/30 px-3 py-2";

function refresh() {
  revalidatePath("/fixtures");
  revalidatePath(PATH);
}

function toScore(v: FormDataEntryValue | null): number | null {
  const s = String(v ?? "").trim();
  if (s === "") return null;
  const n = Number(s);
  return Number.isInteger(n) && n >= 0 && n < 1000 ? n : null;
}

async function addMatch(formData: FormData) {
  "use server";
  const supabase = await requireAdmin();
  const home = String(formData.get("home") ?? "");
  const away = String(formData.get("away") ?? "");
  const date = kabulToIso(String(formData.get("date") ?? ""));
  if (!home || !away || home === away) fail(PATH, "Choose two different teams.");
  if (!date) fail(PATH, "Choose a valid date and time.");

  const { error } = await supabase.from("matches").insert({
    home_team_id: home,
    away_team_id: away,
    match_date: date,
    venue: String(formData.get("venue") ?? "").trim() || null,
    competition: String(formData.get("competition") ?? "").trim() || null,
  });
  if (error) fail(PATH, "Could not save the match.");
  refresh();
}

async function updateMatch(formData: FormData) {
  "use server";
  const supabase = await requireAdmin();
  const id = String(formData.get("id") ?? "");
  const date = kabulToIso(String(formData.get("date") ?? ""));
  const status = String(formData.get("status") ?? "");
  const homeScore = toScore(formData.get("home_score"));
  const awayScore = toScore(formData.get("away_score"));

  if (!date) fail(PATH, "Choose a valid date and time.");
  if (!STATUSES.includes(status)) fail(PATH, "Invalid status.");
  if (status === "finished" && (homeScore === null || awayScore === null))
    fail(PATH, "Enter both scores for a finished game.");

  const { error } = await supabase
    .from("matches")
    .update({
      match_date: date,
      venue: String(formData.get("venue") ?? "").trim() || null,
      status,
      home_score: homeScore,
      away_score: awayScore,
    })
    .eq("id", id);
  if (error) fail(PATH, "Could not update the match.");
  refresh();
}

async function deleteMatch(formData: FormData) {
  "use server";
  const supabase = await requireAdmin();
  await supabase.from("matches").delete().eq("id", String(formData.get("id") ?? ""));
  refresh();
}

type Match = {
  id: string;
  match_date: string;
  venue: string | null;
  competition: string | null;
  status: string;
  home_score: number | null;
  away_score: number | null;
  home: { name_en: string } | null;
  away: { name_en: string } | null;
};

export default async function AdminFixturesPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;
  const supabase = await requireAdmin();

  const { data: teams } = await supabase.from("teams").select("id, name_en").order("name_en");
  const { data } = await supabase
    .from("matches")
    .select(
      "id, match_date, venue, competition, status, home_score, away_score, home:teams!home_team_id(name_en), away:teams!away_team_id(name_en)"
    )
    .order("match_date", { ascending: false });
  const matches = (data ?? []) as unknown as Match[];

  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <h1 className="text-3xl font-extrabold text-lake">Fixtures</h1>
      {error && <p className="mt-4 rounded bg-red-50 p-3 text-sm text-red-700">{error}</p>}

      <section className="mt-8 rounded-lg border border-sand p-6">
        <h2 className="text-xl font-bold text-lake">Add a match</h2>
        {(teams ?? []).length < 2 ? (
          <p className="mt-3 text-sm text-night/70">Add at least two teams first (Teams & Players).</p>
        ) : (
          <form action={addMatch} className="mt-4 grid gap-4 md:grid-cols-2">
            <select name="home" required className={input} defaultValue="">
              <option value="" disabled>Home team</option>
              {teams!.map((t) => <option key={t.id} value={t.id}>{t.name_en}</option>)}
            </select>
            <select name="away" required className={input} defaultValue="">
              <option value="" disabled>Away team</option>
              {teams!.map((t) => <option key={t.id} value={t.id}>{t.name_en}</option>)}
            </select>
            <input name="date" type="datetime-local" required className={input} />
            <input name="venue" placeholder="Venue" className={input} />
            <input name="competition" placeholder="Competition (e.g. Provincial League)" className={`${input} md:col-span-2`} />
            <button className="rounded bg-hoop px-5 py-2 font-semibold text-night hover:opacity-90 md:col-span-2">
              Add match
            </button>
          </form>
        )}
        <p className="mt-3 text-xs text-night/60">Times are entered in Afghanistan time (UTC+4:30).</p>
      </section>

      <section className="mt-10 space-y-4">
        <h2 className="text-xl font-bold text-lake">All matches</h2>
        {matches.length === 0 && <p className="text-night/70">No matches yet.</p>}
        {matches.map((m) => (
          <div key={m.id} className="rounded-lg border border-sand p-4">
            <p className="font-bold text-lake">{m.home?.name_en} vs {m.away?.name_en}</p>
            {m.competition && <p className="text-xs text-night/60">{m.competition}</p>}

            <form action={updateMatch} className="mt-3 grid gap-3 md:grid-cols-3">
              <input type="hidden" name="id" value={m.id} />
              <input name="date" type="datetime-local" required defaultValue={isoToKabulInput(m.match_date)} className={input} />
              <input name="venue" placeholder="Venue" defaultValue={m.venue ?? ""} className={input} />
              <select name="status" defaultValue={m.status} className={input}>
                {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
              <input name="home_score" type="number" min={0} placeholder="Home score" defaultValue={m.home_score ?? ""} className={input} />
              <input name="away_score" type="number" min={0} placeholder="Away score" defaultValue={m.away_score ?? ""} className={input} />
              <button className="rounded bg-lake px-4 py-2 font-semibold text-white hover:opacity-90">Save</button>
            </form>

            <form action={deleteMatch} className="mt-2">
              <input type="hidden" name="id" value={m.id} />
              <button className="text-sm font-semibold text-red-600 hover:underline">Delete match</button>
            </form>
          </div>
        ))}
      </section>
    </div>
  );
}
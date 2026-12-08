
import PageHeader from "@/components/PageHeader";
import { supabase } from "@/lib/supabase";

export const revalidate = 60;

type Match = {
  id: string;
  match_date: string;
  venue: string | null;
  status: string;
  home_score: number | null;
  away_score: number | null;
  home: { name_en: string } | null;
  away: { name_en: string } | null;
};

export default async function FixturesPage() {
  const { data, error } = await supabase
    .from("matches")
    .select(
      "id, match_date, venue, status, home_score, away_score, home:teams!home_team_id(name_en), away:teams!away_team_id(name_en)"
    )
    .order("match_date");

  const matches = (data ?? []) as unknown as Match[];

  return (
    <>
      <PageHeader
        title="Fixtures & Results"
        subtitle="Upcoming games, scores and standings."
      />

      <div className="mx-auto max-w-6xl px-4 py-12">
        {error && (
          <p className="text-red-600">Could not load fixtures.</p>
        )}

        {!error && matches.length === 0 && (
          <p className="text-night/70">No matches scheduled yet.</p>
        )}

        <ul className="space-y-4">
          {matches.map((m) => (
            <li
              key={m.id}
              className="rounded-lg border border-sand p-4"
            >
              <p className="text-lg font-bold text-lake">
                {m.home?.name_en} vs {m.away?.name_en}
              </p>

              <p className="text-sm text-night/70">
                {new Date(m.match_date).toLocaleString("en-GB", {
                  timeZone: "Asia/Kabul",
                  dateStyle: "medium",
                  timeStyle: "short",
                })}{" "}
                · {m.venue} · {m.status}
              </p>

              {m.status === "finished" && (
                <p className="mt-1 font-semibold">
                  {m.home_score} - {m.away_score}
                </p>
              )}
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

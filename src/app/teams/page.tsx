
import PageHeader from "@/components/PageHeader";
import { supabase } from "@/lib/supabase";

export const revalidate = 60;

type Team = {
  id: string;
  name_en: string;
  category: "men" | "women" | "youth";
  players: {
    id: string;
    full_name: string;
    jersey_number: number | null;
    position: string | null;
    photo_url: string | null;
  }[];
};

const sections = [
  { key: "men", label: "Men's Teams" },
  { key: "women", label: "Women's Teams" },
  { key: "youth", label: "Youth Teams" },
] as const;

export default async function TeamsPage() {
  const { data, error } = await supabase
    .from("teams")
    .select(
      "id, name_en, category, players(id, full_name, jersey_number, position, photo_url)"
    )
    .order("name_en");

  const teams = (data ?? []) as unknown as Team[];

  return (
    <>
      <PageHeader
        title="Teams"
        subtitle="Meet the players and squads of Bamyan basketball."
      />

      <div className="mx-auto max-w-6xl space-y-12 px-4 py-12">
        {error && (
          <p className="text-red-600">Could not load teams.</p>
        )}

        {sections.map((s) => {
          const list = teams.filter((t) => t.category === s.key);

          if (list.length === 0) return null;

          return (
            <section key={s.key}>
              <h2 className="mb-4 text-2xl font-bold text-lake">
                {s.label}
              </h2>

              <div className="grid gap-6 md:grid-cols-3">
                {list.map((t) => (
                  <div
                    key={t.id}
                    className="rounded-lg bg-sand/50 p-6"
                  >
                    <h3 className="text-xl font-bold text-lake">
                      {t.name_en}
                    </h3>

                    {t.players.length === 0 ? (
                      <p className="mt-2 text-sm text-night/60">
                        Roster coming soon.
                      </p>
                    ) : (
                      <ul className="mt-3 space-y-1 text-sm">
                        {t.players.map((p) => (
                          <li key={p.id}>
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            {p.photo_url && (
                              <img
                                src={p.photo_url}
                                alt={p.full_name}
                                className="mr-2 inline-block h-8 w-8 rounded-full object-cover align-middle"
                              />
                            )}

                            <span className="font-semibold text-hoop">
                              #{p.jersey_number ?? "-"}
                            </span>{" "}
                            {p.full_name}

                            {p.position && (
                              <span className="text-night/60">
                                {" "}· {p.position}
                              </span>
                            )}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </>
  );
}

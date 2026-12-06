import PageHeader from "@/components/PageHeader";

const teams = [
  { name: "Men's Team", description: "Senior men's squad competing in provincial and national events." },
  { name: "Women's Team", description: "Senior women's squad representing Bamyan." },
  { name: "Youth Teams", description: "Development programs for young players." },
];

export default function TeamsPage() {
  return (
    <>
      <PageHeader title="Teams" subtitle="Meet the players and squads of Bamyan basketball." />
      <div className="mx-auto grid max-w-6xl gap-6 px-4 py-12 md:grid-cols-3">
        {teams.map((t) => (
          <div key={t.name} className="rounded-lg bg-sand/50 p-6">
            <h2 className="text-xl font-bold text-lake">{t.name}</h2>
            <p className="mt-2 text-night/80">{t.description}</p>
          </div>
        ))}
      </div>
    </>
  );
}
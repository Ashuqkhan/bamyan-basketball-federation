import PageHeader from "@/components/PageHeader";

export default function FixturesPage() {
  return (
    <>
      <PageHeader title="Fixtures & Results" subtitle="Upcoming games, scores and standings." />
      <div className="mx-auto max-w-6xl px-4 py-12">
        <p className="text-night/70">Coming soon. Fixtures will be loaded from the database.</p>
      </div>
    </>
  );
}
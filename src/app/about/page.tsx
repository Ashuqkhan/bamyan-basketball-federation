import PageHeader from "@/components/PageHeader";

export default function AboutPage() {
  return (
    <>
      <PageHeader title="About the Federation" subtitle="Our story, mission and the people behind Bamyan basketball." />
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 md:grid-cols-2">
        <div>
          <h2 className="text-2xl font-bold text-lake">Our mission</h2>
          <p className="mt-3 text-night/80">
            Placeholder: to develop basketball in Bamyan province by supporting players, coaches and
            clubs, and by creating opportunities for young people.
          </p>
        </div>
        <div>
          <h2 className="text-2xl font-bold text-lake">Our history</h2>
          <p className="mt-3 text-night/80">
            Placeholder: add the federation&apos;s founding story and key milestones here.
          </p>
        </div>
        <div className="md:col-span-2">
          <h2 className="text-2xl font-bold text-lake">Officials</h2>
          <p className="mt-3 text-night/80">Placeholder: names and roles of the board and staff.</p>
        </div>
      </div>
    </>
  );
}
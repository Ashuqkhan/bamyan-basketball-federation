export default function Home() {
  return (
    <section
      className="relative bg-cover bg-center text-white"
      style={{ backgroundImage: "url('/homebg.jpg')" }}
    >
      {/* Dark overlay so the text stays readable */}
      <div className="absolute inset-0 bg-lake/70" aria-hidden="true" />

      <div className="relative mx-auto max-w-6xl px-4 py-24 text-center md:py-36">
        <h1 className="text-4xl font-extrabold md:text-6xl">Bamyan Basketball Federation</h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-white/90">
          Building the future of basketball in Bamyan, one court and one champion at a time.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <a href="/fixtures" className="rounded bg-hoop px-6 py-3 font-semibold text-night hover:opacity-90">
            View Fixtures
          </a>
          <a href="/sponsors" className="rounded border border-white px-6 py-3 font-semibold hover:bg-white hover:text-lake">
            Become a Sponsor
          </a>
        </div>
      </div>
    </section>
  );
}
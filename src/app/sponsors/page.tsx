
import PageHeader from "@/components/PageHeader";

const reasons = [
  {
    title: "Reach a passionate community",
    text: "Connect your brand with fans, players and families across Bamyan.",
  },
  {
    title: "Support youth and sport",
    text: "Your sponsorship funds courts, equipment, coaching and tournaments.",
  },
  {
    title: "Visible partnership",
    text: "Your logo on our website, events and social channels.",
  },
];

export default function SponsorsPage() {
  return (
    <>
      <PageHeader
        title="Become a Sponsor"
        subtitle="Partner with the Bamyan Basketball Federation and help the game grow."
      />

      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid gap-6 md:grid-cols-3">
          {reasons.map((r) => (
            <div
              key={r.title}
              className="rounded-lg border border-sand p-6"
            >
              <h2 className="text-lg font-bold text-lake">
                {r.title}
              </h2>

              <p className="mt-2 text-night/80">
                {r.text}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-12 rounded-lg bg-lake p-8 text-center text-white">
          <h2 className="text-2xl font-bold">
            Interested in partnering with us?
          </h2>

          <p className="mt-2 text-white/80">
            Get in touch and we will send you our sponsorship information.
          </p>

          <a
            href="/contact?topic=sponsorship"
            className="mt-6 inline-block rounded bg-hoop px-6 py-3 font-semibold text-night hover:opacity-90"
          >
            Contact us
          </a>
        </div>
      </div>
    </>
  );
}

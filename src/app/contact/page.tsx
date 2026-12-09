import PageHeader from "@/components/PageHeader";
import { submitInquiry } from "@/app/actions/forms";

const input = "w-full rounded border border-night/30 px-3 py-2";

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ sent?: string; error?: string; topic?: string }>;
}) {
  const { sent, error, topic } = await searchParams;

  return (
    <>
      <PageHeader title="Contact" subtitle="Questions, media or sponsorship? Reach out to us." />
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 md:grid-cols-2">
        <div className="space-y-3 text-night/80">
          <p><strong className="text-lake">Location:</strong> Bamyan, Afghanistan</p>
          <p><strong className="text-lake">Email:</strong> info@example.com (placeholder)</p>
          <p><strong className="text-lake">Phone:</strong> +93 000 000 000 (placeholder)</p>
        </div>

        <div>
          {sent && (
            <p className="mb-4 rounded bg-green-50 p-3 text-sm text-green-800">
              Thank you! Your message was sent. We will reply soon.
            </p>
          )}
          {error && <p className="mb-4 rounded bg-red-50 p-3 text-sm text-red-700">{error}</p>}

          <form action={submitInquiry} className="space-y-4">
            {/* Honeypot: hidden from people */}
            <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true"
              className="absolute -left-[9999px]" />
            <input name="name" required maxLength={100} placeholder="Your name" className={input} />
            <input name="email" type="email" required maxLength={200} placeholder="Email" className={input} />
            <input name="organization" maxLength={150} placeholder="Company or organization (optional)" className={input} />
            <select name="topic" defaultValue={topic === "sponsorship" ? "sponsorship" : "general"} className={input}>
              <option value="general">General question</option>
              <option value="sponsorship">Sponsorship</option>
              <option value="media">Media</option>
            </select>
            <textarea name="message" required minLength={10} maxLength={2000} rows={6}
              placeholder="Your message" className={input} />
            <button className="rounded bg-hoop px-6 py-2 font-semibold text-night hover:opacity-90">
              Send message
            </button>
          </form>
        </div>
      </div>
    </>
  );
}
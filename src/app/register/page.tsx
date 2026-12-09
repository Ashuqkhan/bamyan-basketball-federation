import PageHeader from "@/components/PageHeader";
import { submitRegistration } from "@/app/actions/forms";

const input = "w-full rounded border border-night/30 px-3 py-2";

export default async function RegisterPage({
  searchParams,
}: {
  searchParams: Promise<{ sent?: string; error?: string }>;
}) {
  const { sent, error } = await searchParams;

  return (
    <>
      <PageHeader title="Register" subtitle="Players, coaches, referees and clubs: join the federation." />
      <div className="mx-auto max-w-xl px-4 py-12">
        {sent && (
          <p className="mb-4 rounded bg-green-50 p-3 text-sm text-green-800">
            Thank you! Your registration was received. The federation will contact you.
          </p>
        )}
        {error && <p className="mb-4 rounded bg-red-50 p-3 text-sm text-red-700">{error}</p>}

        <form action={submitRegistration} className="space-y-4">
          <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true"
            className="absolute -left-[9999px]" />
          <select name="type" required defaultValue="" className={input}>
            <option value="" disabled>I am registering as...</option>
            <option value="player">Player</option>
            <option value="coach">Coach</option>
            <option value="referee">Referee</option>
            <option value="club">Club</option>
          </select>
          <input name="full_name" required maxLength={100} placeholder="Full name (or club name)" className={input} />
          <input name="phone" type="tel" maxLength={30} placeholder="Phone (WhatsApp if possible)" className={input} />
          <input name="email" type="email" maxLength={200} placeholder="Email (optional if you gave a phone)" className={input} />
          <textarea name="message" rows={4} maxLength={2000}
            placeholder="Anything we should know: age group, experience, position..." className={input} />
          <label className="flex items-start gap-2 text-sm">
            <input type="checkbox" name="consent" required className="mt-1" />
            I agree that the federation may store this information to contact me about registration.
            If the player is under 18, a parent or guardian is submitting this form.
          </label>
          <button className="rounded bg-hoop px-6 py-2 font-semibold text-night hover:opacity-90">
            Submit registration
          </button>
        </form>
      </div>
    </>
  );
}
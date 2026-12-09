import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/admin";

export const dynamic = "force-dynamic";

const STATUSES = ["pending", "contacted", "approved", "rejected"];

async function setStatus(formData: FormData) {
  "use server";
  const supabase = await requireAdmin();
  const status = String(formData.get("status") ?? "");
  if (!STATUSES.includes(status)) return;
  await supabase.from("registrations").update({ status }).eq("id", String(formData.get("id") ?? ""));
  revalidatePath("/admin/inbox");
}

async function deleteRegistration(formData: FormData) {
  "use server";
  const supabase = await requireAdmin();
  await supabase.from("registrations").delete().eq("id", String(formData.get("id") ?? ""));
  revalidatePath("/admin/inbox");
}

async function deleteInquiry(formData: FormData) {
  "use server";
  const supabase = await requireAdmin();
  await supabase.from("inquiries").delete().eq("id", String(formData.get("id") ?? ""));
  revalidatePath("/admin/inbox");
}

const fmt = (iso: string) =>
  new Date(iso).toLocaleString("en-GB", { timeZone: "Asia/Kabul", dateStyle: "medium", timeStyle: "short" });

export default async function InboxPage() {
  const supabase = await requireAdmin();
  const { data: inquiries } = await supabase
    .from("inquiries").select("*").order("created_at", { ascending: false });
  const { data: registrations } = await supabase
    .from("registrations").select("*").order("created_at", { ascending: false });

  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <h1 className="text-3xl font-extrabold text-lake">Inbox</h1>

      <section className="mt-8">
        <h2 className="text-xl font-bold text-lake">Messages ({inquiries?.length ?? 0})</h2>
        <div className="mt-4 space-y-3">
          {(inquiries ?? []).length === 0 && <p className="text-night/70">No messages yet.</p>}
          {(inquiries ?? []).map((q) => (
            <div key={q.id} className="rounded-lg border border-sand p-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-semibold">
                    {q.name}
                    <span className={`ml-2 rounded px-2 py-0.5 text-xs ${q.topic === "sponsorship" ? "bg-hoop text-night" : "bg-sand"}`}>
                      {q.topic}
                    </span>
                  </p>
                  <p className="text-xs text-night/60">
                    {fmt(q.created_at)}{q.organization && ` · ${q.organization}`}
                  </p>
                </div>
                <form action={deleteInquiry}>
                  <input type="hidden" name="id" value={q.id} />
                  <button className="text-xs font-semibold text-red-600 hover:underline">Delete</button>
                </form>
              </div>
              <p className="mt-2 whitespace-pre-line text-sm text-night/80">{q.message}</p>
              <a href={`mailto:${q.email}`} className="mt-2 inline-block text-sm font-semibold text-hoop">
                Reply to {q.email}
              </a>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-xl font-bold text-lake">Registrations ({registrations?.length ?? 0})</h2>
        <div className="mt-4 space-y-3">
          {(registrations ?? []).length === 0 && <p className="text-night/70">No registrations yet.</p>}
          {(registrations ?? []).map((r) => (
            <div key={r.id} className="rounded-lg border border-sand p-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-semibold">
                    {r.full_name}
                    <span className="ml-2 rounded bg-sand px-2 py-0.5 text-xs uppercase">{r.type}</span>
                  </p>
                  <p className="text-xs text-night/60">
                    {fmt(r.created_at)}{r.phone && ` · ${r.phone}`}{r.email && ` · ${r.email}`}
                  </p>
                </div>
                <form action={deleteRegistration}>
                  <input type="hidden" name="id" value={r.id} />
                  <button className="text-xs font-semibold text-red-600 hover:underline">Delete</button>
                </form>
              </div>
              {r.message && <p className="mt-2 whitespace-pre-line text-sm text-night/80">{r.message}</p>}
              <form action={setStatus} className="mt-3 flex items-center gap-2">
                <input type="hidden" name="id" value={r.id} />
                <select name="status" defaultValue={r.status} className="rounded border border-night/30 px-2 py-1 text-sm">
                  {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
                <button className="rounded bg-lake px-3 py-1 text-sm font-semibold text-white">Update</button>
              </form>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
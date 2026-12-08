import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

async function login(formData: FormData) {
  "use server";
  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({
    email: String(formData.get("email") ?? ""),
    password: String(formData.get("password") ?? ""),
  });
  if (error) redirect("/admin/login?error=1");
  redirect("/admin");
}

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;

  return (
    <div className="mx-auto max-w-sm px-4 py-20">
      <h1 className="text-2xl font-bold text-lake">Admin login</h1>
      {error && <p className="mt-4 rounded bg-red-50 p-3 text-sm text-red-700">Wrong email or password.</p>}
      <form action={login} className="mt-6 space-y-4">
        <input name="email" type="email" required placeholder="Email" autoComplete="email"
          className="w-full rounded border border-night/30 px-3 py-2" />
        <input name="password" type="password" required placeholder="Password" autoComplete="current-password"
          className="w-full rounded border border-night/30 px-3 py-2" />
        <button type="submit" className="w-full rounded bg-lake px-4 py-2 font-semibold text-white hover:opacity-90">
          Log in
        </button>
      </form>
    </div>
  );
}
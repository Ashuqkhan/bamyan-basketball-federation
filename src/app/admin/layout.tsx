import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

const links = [
  { href: "/admin", label: "News" },
  { href: "/admin/fixtures", label: "Fixtures" },
  { href: "/admin/teams", label: "Teams & Players" },
  { href: "/admin/gallery", label: "Gallery" },
  { href: "/admin/inbox", label: "Inbox" },
];

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <>
      {user && (
        <nav className="border-b border-sand bg-sand/40">
          <div className="mx-auto flex max-w-4xl flex-wrap gap-4 px-4 py-3 text-sm font-semibold">
            {links.map((l) => (
              <Link key={l.href} href={l.href} className="text-lake hover:text-hoop">
                {l.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
      {children}
    </>
  );
}
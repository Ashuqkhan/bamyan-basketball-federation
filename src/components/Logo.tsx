import Link from "next/link";

export default function Logo() {
  return (
    <Link href="/" className="flex items-center gap-1 text-2xl font-extrabold tracking-tight text-white">
      BBF
      <span className="inline-block h-3 w-3 rounded-full bg-hoop" aria-hidden="true" />
    </Link>
  );
}
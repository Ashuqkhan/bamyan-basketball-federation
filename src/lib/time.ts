// "2026-12-20T15:30" typed in the form (Kabul time) -> UTC ISO string
export function kabulToIso(value: string): string | null {
  const v = value.length === 16 ? `${value}:00` : value;
  const d = new Date(`${v}+04:30`);
  return Number.isNaN(d.getTime()) ? null : d.toISOString();
}

// UTC ISO string from the database -> "2026-12-20T15:30" for the form
export function isoToKabulInput(iso: string): string {
  return new Date(iso)
    .toLocaleString("sv-SE", { timeZone: "Asia/Kabul" })
    .replace(" ", "T")
    .slice(0, 16);
}
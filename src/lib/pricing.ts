import { areaById } from "./areas";

// Rough price ranges in AED. Tune these with the owner's real prices.
const base: Record<string, [number, number]> = {
  studio: [450, 700], "1br": [700, 1000], "2br": [1000, 1500], "3br": [1600, 2300],
  "4br": [2300, 3200], "5br": [3200, 5000],
  "o-s": [1500, 2200], "o-m": [2500, 4000], "o-l": [4500, 7500], "o-xl": [8000, 14000],
  "s-1": [180, 300], "s-2": [300, 550], "s-3": [550, 850],
};
const extras: Record<string, [number, number]> = {
  packing: [250, 900], assembly: [150, 500], tv: [100, 250], ac: [150, 400], cleaning: [350, 900], storage: [300, 800],
};

export type QuoteInput = {
  type: string; size: string; from: string; to: string; floor: string; extras: string[];
};

export function estimate(q: QuoteInput): [number, number] {
  let [lo, hi] = base[q.size] ?? [450, 900];
  if (q.type === "villa") { lo *= 1.15; hi *= 1.2; }
  if (q.floor === "stairs") { lo *= 1.12; hi *= 1.2; }
  const km = Math.max(areaById(q.from)?.km ?? 0, areaById(q.to)?.km ?? 0);
  if (km > 0) { lo += 300 + km * 3; hi += 500 + km * 4.5; }
  for (const e of q.extras) { const r = extras[e]; if (r) { lo += r[0]; hi += r[1]; } }
  const round = (n: number) => Math.round(n / 50) * 50;
  return [round(lo), round(hi)];
}

/**
 * Lead submission hook. Today it only builds the WhatsApp message.
 * Later: insert into Supabase here, e.g.
 *   await supabase.from("leads").insert(payload)
 */
export async function submitLead(payload: Record<string, unknown>) {
  if (process.env.NODE_ENV !== "production") console.info("[lead]", payload);
  return { ok: true };
}

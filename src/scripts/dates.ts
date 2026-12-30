import { hours, closedDates, bookingWindowDays } from '../data/site';

/** Local YYYY-MM-DD, never UTC, so evenings in Nebraska don't roll over to tomorrow. */
export const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
export const parse = (s: string) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
export const addDays = (d: Date, n: number) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
export const lastDate = () => addDays(new Date(), bookingWindowDays);
export const clock = (m: number) => `${(Math.floor(m / 60) + 11) % 12 + 1}:${String(m % 60).padStart(2, '0')} ${m < 720 ? 'am' : 'pm'}`;
export const longDate = (s: string) => parse(s).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });

/** Stable pseudo-random number from 0 to 1 for a string. */
function noise(s: string) {
  let h = 2166136261;
  for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  h = Math.imul(h ^ (h >>> 15), 2246822507);
  return ((h ^ (h >>> 13)) >>> 0) / 2 ** 32;
}

export type Slot = { minutes: number; free: boolean };

/** Half-hour seatings, the last one an hour before close. Availability is mocked
    from the date and time, so the same slot always looks the same. Swap this
    function for a call to a booking service on a live site. */
export function slotsFor(date: string, party: number, now = new Date()): Slot[] {
  const day = parse(date), open = hours[day.getDay()];
  if (!open || closedDates.includes(date.slice(5))) return [];
  const today = iso(now), minute = now.getHours() * 60 + now.getMinutes();
  if (date < today) return [];
  const out: Slot[] = [];
  for (let m = open.open; m <= open.close - 60; m += 30) {
    if (date === today && m < minute + 30) continue;
    const busy = (m >= 1080 && m <= 1170 ? 0.35 : 0.1) + (day.getDay() >= 5 ? 0.15 : 0) + (party > 5 ? 0.15 : 0);
    out.push({ minutes: m, free: noise(`${date}/${m}`) > busy });
  }
  return out;
}

/** Pickup times every 15 minutes, from half an hour after opening until 15 minutes before close. */
export function pickupTimes(date: string, now = new Date()): number[] {
  const open = hours[parse(date).getDay()];
  if (!open || closedDates.includes(date.slice(5))) return [];
  const earliest = date === iso(now) ? now.getHours() * 60 + now.getMinutes() + 30 : 0;
  const out: number[] = [];
  for (let m = open.open + 30; m <= open.close - 15; m += 15) if (m >= earliest) out.push(m);
  return out;
}

export function nextOpenDate(from = new Date()) {
  for (let i = 0; i <= bookingWindowDays; i++) {
    const d = addDays(from, i);
    if (slotsFor(iso(d), 2, from).some((s) => s.free)) return d;
  }
  return from;
}

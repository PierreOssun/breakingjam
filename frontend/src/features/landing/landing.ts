// What the landing page derives from the jams: where "near you" is, the next jams there and the
// cards' countdowns. Pure, so it is tested without a page.
import { daysBetween, type Countdown } from "../jams/jamDetail";
import { COUNTRY_BOUNDS } from "../map/countryBounds";
import {
  type Bounds,
  centreOf,
  distanceKm,
  inBounds,
  isoDate,
  isPast,
  jamsLink,
  type MapJam,
  MAX_COUNTRIES,
} from "../map/jams";
import { NEAR_KM } from "../places/near";

type Point = { lng: number; lat: number };

/** How many cards "Next up near you" shows. */
export const NEXT_UP = 4;

/** Where "near you" is measured from: the position the visitor shares, else their country's
 * centre; null when neither is known. */
export function referencePoint(
  position: Point | null,
  country: string | null,
): Point | null {
  if (position) return position;
  const box = country ? COUNTRY_BOUNDS[country] : undefined;
  return box ? centreOf(box) : null;
}

const area = ([west, south, east, north]: Bounds) =>
  (east >= west ? east - west : east + 360 - west) * (north - south);

/** The country a shared position is in, as near as the countries' rough boxes tell: the
 * smallest box holding it; null at sea. */
export function countryAt(position: Point): string | null {
  const holding = Object.entries(COUNTRY_BOUNDS)
    .filter(([, box]) => inBounds(position, box))
    .sort(([, a], [, b]) => area(a) - area(b));
  return holding[0]?.[0] ?? null;
}

/** How near an upcoming jam brings its country onto the weekend chip, as for Mulhouse. */
const ACROSS_BORDER_KM = 75;

/**
 * The countries the weekend chip is about, at most three. Without a shared position, the IP's.
 * With one, the IP's first when its box holds the position (else the position's own, else the
 * IP's), then the countries of the upcoming jams within 75 km, nearest first: Mulhouse gets
 * France, Switzerland and Germany once Basel and Freiburg have jams.
 */
export function nearCountries(
  position: Point | null,
  country: string | null,
  jams: MapJam[],
): string[] {
  if (!position) return country ? [country] : [];
  const box = country ? COUNTRY_BOUNDS[country] : undefined;
  const home =
    box && inBounds(position, box) ? country : (countryAt(position) ?? country);
  const across = upcoming(jams)
    .filter((jam) => distanceKm(position, jam) <= ACROSS_BORDER_KM)
    .sort(nearestTo(position))
    .map((jam) => jam.country);
  const all = home ? [home, ...across] : across;
  return [...new Set(all)].slice(0, MAX_COUNTRIES);
}

/** "This weekend in <countries>": the weekend's jams there, or everywhere without any. */
export function weekendLink(countries: string[]): string {
  return jamsLink({ when: "weekend" }, countries);
}

const upcoming = (jams: MapJam[]) => jams.filter((jam) => !isPast(jam));
const soonestFirst = (a: MapJam, b: MapJam) =>
  a.starts_on.localeCompare(b.starts_on) || a.name.localeCompare(b.name);
const nearestTo = (from: Point) => (a: MapJam, b: MapJam) =>
  distanceKm(from, a) - distanceKm(from, b);
const isNear = (from: Point) => (jam: MapJam) =>
  distanceKm(from, jam) <= NEAR_KM;

/**
 * "Next up near you", soonest first: the soonest jams near `from`, topped up with the nearest
 * others when fewer are near; the soonest anywhere without a point.
 */
export function nextUp(jams: MapJam[], from: Point | null): MapJam[] {
  const next = upcoming(jams).sort(soonestFirst);
  if (!from) return next.slice(0, NEXT_UP);
  const near = next.filter(isNear(from)).slice(0, NEXT_UP);
  const others = next
    .filter((jam) => !near.includes(jam))
    .sort(nearestTo(from));
  return [...near, ...others].slice(0, NEXT_UP).sort(soonestFirst);
}

/** A card's countdown from the visitor's `today`: live, today, tomorrow, days under three
 * weeks, then whole weeks. */
export function cardCountdown(
  jam: Pick<MapJam, "phase" | "starts_on">,
  today: Date,
): Countdown {
  if (jam.phase === "live") return { key: "live" };
  const days = daysBetween(isoDate(today), jam.starts_on);
  if (days <= 0) return { key: "today" };
  if (days === 1) return { key: "tomorrow" };
  if (days < 21) return { key: "days", count: days };
  return { key: "weeks", count: Math.floor(days / 7) };
}

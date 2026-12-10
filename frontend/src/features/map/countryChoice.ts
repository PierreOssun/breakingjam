// What the jam list's country picker offers: counts, nearby suggestions, groups and search.
// Pure, so it is tested without a page.
import { countryName, countryOptions } from "../../lib/countries";
import { NEIGHBOURS } from "../../lib/neighbours";
import { fold, type MapJam } from "./jams";

/** Jams per country code. */
export type Counts = Record<string, number>;

/** How many of `jams` each country has. */
export function countsOf(jams: Pick<MapJam, "country">[]): Counts {
  const counts: Counts = {};
  for (const jam of jams) counts[jam.country] = (counts[jam.country] ?? 0) + 1;
  return counts;
}

/** Most jams first, then by name in `language`. */
function byJams(counts: Counts, language: string) {
  return (a: string, b: string) =>
    (counts[b] ?? 0) - (counts[a] ?? 0) ||
    countryName(a, language).localeCompare(countryName(b, language), language);
}

/**
 * "Nearby": the land neighbours of the chosen countries (of `home`, the visitor's, when none is
 * chosen) that aren't chosen and have a jam, most jams first.
 */
export function nearby(
  chosen: string[],
  home: string | null,
  counts: Counts,
  language: string,
): string[] {
  const around = chosen.length > 0 ? chosen : home ? [home] : [];
  const neighbours = new Set(around.flatMap((code) => NEIGHBOURS[code] ?? []));
  return [...neighbours]
    .filter((code) => !chosen.includes(code) && (counts[code] ?? 0) > 0)
    .sort(byJams(counts, language));
}

/** "Countries with jams": every country with a jam but those in `shown`, most jams first. */
export function withJams(
  shown: string[],
  counts: Counts,
  language: string,
): string[] {
  return Object.keys(counts)
    .filter((code) => !shown.includes(code) && (counts[code] ?? 0) > 0)
    .sort(byJams(counts, language));
}

/** A group of the picker, as it is titled. */
export type PickerGroup = {
  key: "selected" | "nearby" | "withJams";
  codes: string[];
};

/** The picker's groups before any search: Selected, Nearby (up to five), Countries with jams. */
export function pickerGroups(
  chosen: string[],
  home: string | null,
  counts: Counts,
  language: string,
): PickerGroup[] {
  const near = nearby(chosen, home, counts, language).slice(0, 5);
  return [
    { key: "selected", codes: chosen },
    { key: "nearby", codes: near },
    {
      key: "withJams",
      codes: withJams([...chosen, ...near], counts, language),
    },
  ];
}

/** `groups` with the countries chosen since they were settled (through a search) added to
 * Selected, so a ticked country never goes missing from the list. */
export function withChosen(
  groups: PickerGroup[],
  chosen: string[],
): PickerGroup[] {
  const listed = groups.flatMap((group) => group.codes);
  const late = chosen.filter((code) => !listed.includes(code));
  return groups.map((group) =>
    group.key === "selected"
      ? { ...group, codes: [...group.codes, ...late] }
      : group,
  );
}

/** Every country whose name, in `language` or English, or code holds `query`, accents aside. */
export function searchCountries(query: string, language: string): string[] {
  const asked = fold(query.trim());
  if (!asked) return [];
  return countryOptions(language)
    .filter(
      ([code, name]) =>
        fold(name).includes(asked) ||
        fold(countryName(code, "en")).includes(asked) ||
        code.toLowerCase() === asked,
    )
    .map(([code]) => code);
}

/** The jams a choice shows: those of its countries, or `total` with none chosen. */
export function jamsFor(chosen: string[], counts: Counts, total: number) {
  if (chosen.length === 0) return total;
  return chosen.reduce((sum, code) => sum + (counts[code] ?? 0), 0);
}

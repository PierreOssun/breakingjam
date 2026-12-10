import { useMemo, useState } from "react";
import { useSearchParams } from "react-router";
import { useTranslation } from "react-i18next";
import { Button } from "../components/Button";
import { InlineEmpty } from "../components/InlineEmpty";
import { JamRow } from "../components/JamRow";
import { VideosChip } from "../components/VideosChip";
import { RowsSkeleton } from "../components/Skeleton";
import { TextField } from "../components/TextField";
import { countsOf } from "../features/map/countryChoice";
import { CountryFilter } from "../features/map/CountryFilter";
import { FilterChips } from "../features/map/FilterChips";
import {
  countriesOf,
  filtersOf,
  inCountries,
  jamPath,
  narrow,
  writeCountries,
  writeFilters,
} from "../features/map/jams";
import { useMapJams } from "../features/map/queries";
import { useSearchText } from "../lib/useSearchText";

const PAGE = 30;

/** `/jams`, "Jams": every jam as a list, searched and filtered like the map (DESIGN.md §6). */
export function JamsPage() {
  const { t, i18n } = useTranslation();
  // Matches as you type; the URL gets the search once typing pauses.
  const [text, setText] = useSearchText();
  // The filters live in the URL too (`?when=weekend&battles=one_v_one&countries=CH,FR`), so the
  // landing's quick filters and shared links open on them.
  const [params, setParams] = useSearchParams();
  const filters = useMemo(() => filtersOf(params), [params]);
  const countries = useMemo(() => countriesOf(params), [params]);
  const [shown, setShown] = useState(PAGE);
  const write = (change: (params: URLSearchParams) => void) => {
    setParams(
      (params) => {
        change(params);
        return params;
      },
      { replace: true },
    );
    setShown(PAGE);
  };
  const jams = useMapJams();
  // Every filter but the countries: the picker counts each country's jams in it.
  const others = useMemo(
    () =>
      narrow(jams.data ?? [], filters, text.trim(), i18n.language, new Date()),
    [jams.data, filters, text, i18n.language],
  );
  const counts = useMemo(() => countsOf(others), [others]);
  const matching = useMemo(
    () => others.filter((jam) => inCountries(jam, countries)),
    [others, countries],
  );

  return (
    <section className="mx-auto flex max-w-prose flex-col gap-6 px-4 py-10 md:px-6 lg:py-20">
      <title>{`${t("pages.jams")} · BreakingJam`}</title>
      <h1 className="font-display text-display-lg lg:text-display-xl">
        {t("pages.jams")}
      </h1>
      <TextField
        type="search"
        label={t("map.search")}
        placeholder={t("map.searchPlaceholder")}
        autoComplete="off"
        value={text}
        onChange={(event) => {
          setText(event.target.value);
          setShown(PAGE);
        }}
      />
      <FilterChips
        filters={filters}
        onChange={(next) => write((params) => writeFilters(params, next))}
        variant="panel"
      />
      <CountryFilter
        countries={countries}
        onChange={(next) => write((params) => writeCountries(params, next))}
        counts={counts}
        total={others.length}
      />
      {jams.isPending && <RowsSkeleton rows={6} />}
      {jams.isError && (
        <p role="alert" className="text-body-sm text-danger">
          {t("map.loadError")}
        </p>
      )}
      {jams.isSuccess && (
        <p role="status" className="text-body-sm text-muted">
          {t("jams.count", { count: matching.length })}
        </p>
      )}
      {jams.isSuccess && matching.length === 0 && (
        <InlineEmpty>{t("jams.empty")}</InlineEmpty>
      )}
      <ul aria-label={t("pages.jams")}>
        {matching.slice(0, shown).map((jam) => (
          <li key={jam.id}>
            <JamRow
              jam={jam}
              to={jamPath(jam)}
              trailing={jam.has_videos && <VideosChip on="row" />}
            />
          </li>
        ))}
      </ul>
      {matching.length > shown && (
        <Button variant="secondary" onClick={() => setShown(shown + PAGE)}>
          {t("jams.showMore")}
        </Button>
      )}
    </section>
  );
}

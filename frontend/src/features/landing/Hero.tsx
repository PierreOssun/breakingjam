import { CalendarBlank, MapTrifold } from "@phosphor-icons/react";
import { Fragment } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router";
import { Flag } from "../../components/Flag";
import { HeroSearch } from "../../components/HeroSearch";
import { Skeleton } from "../../components/Skeleton";
import type { LngLat } from "../../lib/position";
import { useMediaQuery } from "../../lib/useMediaQuery";
import { useMapJams, useVisitorCountry } from "../map/queries";
import { HeroTiles } from "./HeroTiles";
import { nearCountries, weekendLink } from "./landing";

/**
 * The landing's hero (DESIGN.md §6 Landing), centred: title, search, the Map and
 * weekend chips, then the dancer and organiser tiles.
 */
export function Hero({ position }: { position: LngLat | null }) {
  const { t } = useTranslation();
  const wide = useMediaQuery("(min-width: 1024px)");
  const country = useVisitorCountry();
  const jams = useMapJams();
  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden
        className="rings top-1/2 left-1/2 size-[560px] -translate-1/2 lg:size-[1120px]"
      />
      <div className="relative mx-auto flex max-w-content flex-col items-center px-4 pt-10 pb-12 md:px-6 lg:px-8 lg:pt-20 lg:pb-24">
        <h1 className="text-center font-display text-[32px] leading-[38px] font-extrabold text-balance lg:text-[60px] lg:leading-[64px]">
          {t("landing.heading")}
        </h1>
        <div className="mt-6 flex w-full justify-center lg:mt-9">
          <HeroSearch
            size="landing"
            label={t("landing.search")}
            placeholder={t(
              wide
                ? "landing.searchPlaceholder"
                : "landing.searchPlaceholderShort",
            )}
            submit={t("landing.searchSubmit")}
            to="/search"
          />
        </div>
        <QuickFilters
          countries={
            country.isPending
              ? null
              : nearCountries(position, country.data ?? null, jams.data ?? [])
          }
        />
        <HeroTiles />
      </div>
    </section>
  );
}

const CHIP =
  "inline-flex h-11 min-w-0 items-center justify-center gap-1.5 rounded-full border border-border bg-surface px-4 text-[14px] font-bold whitespace-nowrap text-text transition-colors duration-fast hover:bg-surface-raised max-[399px]:gap-1 max-[399px]:px-3 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-focus focus-visible:outline-solid";

/** Map and "This weekend in <flags>" (§4.40): the weekend chip fills the row below lg, both keep
 * their width and centre from lg. `null` while the visitor's country loads. */
function QuickFilters({ countries }: { countries: string[] | null }) {
  const { t } = useTranslation();
  return (
    <nav
      aria-label={t("landing.quickFilters")}
      className="mt-4 flex w-full gap-2 lg:mt-5 lg:w-auto lg:justify-center"
    >
      <Link to="/map" className={`${CHIP} shrink-0`}>
        <span aria-hidden className="text-primary-text">
          <MapTrifold size={15} weight="bold" />
        </span>
        {t("landing.map")}
      </Link>
      {countries ? (
        <Link
          to={weekendLink(countries)}
          className={`${CHIP} flex-1 lg:flex-none`}
        >
          <CalendarIcon />
          {countries.length > 0 ? (
            <>
              {/* French and German change the preposition with the country: the flags stand
                  without one there. */}
              <span className="truncate">{t("landing.weekendIn")}</span>
              {/* Several overlap a little, so three still fit next to the German words. */}
              <span className="flex shrink-0 -space-x-1.5 max-[359px]:-space-x-2.5">
                {countries.map((code) => (
                  <Fragment key={code}>
                    {" "}
                    <Flag code={code} />
                  </Fragment>
                ))}
              </span>
            </>
          ) : (
            t("map.weekend")
          )}
        </Link>
      ) : (
        // Its place, until the country is known: a tap now would lead to the whole world.
        <span aria-hidden className={`${CHIP} flex-1 lg:flex-none`}>
          <CalendarIcon />
          <span className="truncate">{t("landing.weekendIn")}</span>
          <Skeleton className="h-[14px] w-5 rounded-[3px]" />
        </span>
      )}
    </nav>
  );
}

/** Below 360px the German words and the flags need the icon's room. */
function CalendarIcon() {
  return (
    <span aria-hidden className="text-primary-text max-[359px]:hidden">
      <CalendarBlank size={15} weight="bold" />
    </span>
  );
}

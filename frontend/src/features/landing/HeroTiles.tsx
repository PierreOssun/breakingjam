import { ArrowRight } from "@phosphor-icons/react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router";
import { useMe } from "../auth/useMe";

/** The tiles' own colours, the same in both themes (DESIGN.md §4.41). */
const TONES = {
  dancer: {
    tile: "bg-[#002FA7] shadow-[0_12px_28px_rgb(0_47_167/0.3)]",
    ink: "text-[#002FA7]",
  },
  organiser: {
    tile: "bg-[linear-gradient(135deg,#4326C9,#6D3AF5)] shadow-[0_12px_28px_rgb(109_58_245/0.32)]",
    ink: "text-[#4326C9]",
  },
};

type TileText = {
  label: string;
  title: string;
  action: string;
};

/** "Dancer?" and "Organiser?" side by side: as wide as the search from lg, the column below. */
export function HeroTiles() {
  const { t } = useTranslation();
  return (
    <div className="mt-6 grid w-full grid-cols-2 gap-2.5 lg:mt-8 lg:max-w-[760px] lg:gap-4">
      <DancerTile />
      <Tile
        to="/org/jams/new"
        tone="organiser"
        badge={t("landing.tiles.free")}
        text={{
          label: t("landing.tiles.organiser"),
          title: t("nav.registerJam"),
          action: t("landing.tiles.start"),
        }}
      />
    </div>
  );
}

/** Sign up when logged out; the account's page once it has one, else the dancer search. */
function DancerTile() {
  const { t } = useTranslation();
  const me = useMe();
  // Its colour alone until the account is known: a dancer must not see Sign up first.
  if (me.isPending)
    return (
      <span aria-hidden className={`${TONES.dancer.tile} rounded-[20px]`} />
    );
  const dancer = me.data?.dancer;
  if (dancer)
    return (
      <Tile
        to={`/dancers/${dancer.id}`}
        tone="dancer"
        text={{
          label: t("landing.tiles.dancerKnown"),
          title: dancer.dancer_name,
          action: t("landing.tiles.open"),
        }}
      />
    );
  const account = me.data != null;
  return (
    <Tile
      to={account ? "/dancers" : "/register"}
      tone="dancer"
      text={{
        label: t("landing.tiles.dancer"),
        title: t("landing.tiles.getPage"),
        action: account ? t("landing.tiles.search") : t("nav.signUp"),
      }}
    />
  );
}

/** One tile, one link: label, title, then a white pill on the tile's foot. */
function Tile({
  to,
  tone,
  badge,
  text,
}: {
  to: string;
  tone: keyof typeof TONES;
  badge?: string;
  text: TileText;
}) {
  const { tile, ink } = TONES[tone];
  // The spaces keep the link's name in words; a flex column doesn't render them.
  return (
    <Link
      to={to}
      className={`${tile} flex min-w-0 flex-col rounded-[20px] px-3.5 pt-4 pb-3.5 text-on-primary max-[359px]:px-3 transition-[filter] duration-fast hover:brightness-110 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-focus focus-visible:outline-solid lg:p-[22px]`}
    >
      <span className="flex min-h-[22px] flex-wrap items-center justify-between gap-x-2 gap-y-1">
        <span className="text-[11px] leading-4 font-extrabold tracking-[.1em] text-on-primary/85 uppercase">
          {text.label}
        </span>{" "}
        {badge && (
          <span
            className={`${ink} inline-flex h-[22px] items-center rounded-full bg-on-primary px-2 text-[11px] font-extrabold tracking-[.06em] uppercase`}
          >
            {badge}
          </span>
        )}
      </span>{" "}
      <span className="mt-2 font-display text-[17px] leading-[22px] font-extrabold break-words lg:text-[22px] lg:leading-[28px]">
        {text.title}
      </span>{" "}
      {/* Narrow phones tighten the pill, and below 360px it drops its arrow, so "Registrieren"
          still fits. */}
      <span className="mt-auto pt-3.5">
        <span
          className={`${ink} inline-flex h-9 max-w-full items-center gap-1.5 rounded-full bg-on-primary px-4 text-[14px] font-extrabold max-[399px]:gap-1 max-[399px]:px-3 max-[399px]:text-[13px]`}
        >
          <span className="truncate">{text.action}</span>
          <ArrowRight
            size={16}
            weight="bold"
            aria-hidden
            className="shrink-0 max-[359px]:hidden"
          />
        </span>
      </span>
    </Link>
  );
}

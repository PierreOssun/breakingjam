import { MagnifyingGlass } from "@phosphor-icons/react";
import {
  type ComponentProps,
  type ReactNode,
  type RefObject,
  useCallback,
  useId,
  useLayoutEffect,
  useState,
} from "react";
import { useTranslation } from "react-i18next";
import { Button } from "../../components/Button";
import { Dialog } from "../../components/Dialog";
import { Flag } from "../../components/Flag";
import { useDialogEvents, useModal } from "../../components/useModal";
import { countryName } from "../../lib/countries";
import { useMediaQuery } from "../../lib/useMediaQuery";
import {
  type Counts,
  jamsFor,
  pickerGroups,
  searchCountries,
  withChosen,
} from "./countryChoice";
import { MAX_COUNTRIES } from "./jams";

/** What both shapes of the picker show and change. */
type PickerProps = {
  chosen: string[];
  counts: Counts;
  /** The visitor's country: "Nearby" starts from it when none is chosen. */
  home: string | null;
};

/** The chosen countries with `code` ticked or unticked; never more than three. */
function toggled(chosen: string[], code: string): string[] {
  if (chosen.includes(code)) return chosen.filter((c) => c !== code);
  return chosen.length < MAX_COUNTRIES ? [...chosen, code] : chosen;
}

/** "2 of 3", announced when it changes. */
export function CountryCounter({ count }: { count: number }) {
  const { t } = useTranslation();
  return (
    <span aria-live="polite" className="text-body-sm text-muted">
      {count > 0 && t("jams.countries.count", { count, max: MAX_COUNTRIES })}
    </span>
  );
}

/** The picker in the screen's shape (DESIGN.md §6 Jams): a sheet below lg, a popover from lg. */
export function CountryPicker({
  total,
  anchor,
  onChange,
  onApply,
  onClose,
  ...picker
}: PickerProps & {
  /** Jams for the other filters, whatever the country: the sheet's "Show n" with none ticked. */
  total: number;
  /** "+ Add", which the popover hangs from. */
  anchor: RefObject<HTMLElement | null>;
  /** The popover's ticks, at once. */
  onChange: (chosen: string[]) => void;
  /** The sheet's ticks, through "Show n jams", which closes it. */
  onApply: (chosen: string[]) => void;
  onClose: () => void;
}) {
  const wide = useMediaQuery("(min-width: 1024px)");
  return wide ? (
    <CountryPopover
      {...picker}
      anchor={anchor}
      onChange={onChange}
      onClose={onClose}
    />
  ) : (
    <CountrySheet
      {...picker}
      total={total}
      onApply={onApply}
      onClose={onClose}
    />
  );
}

/**
 * Below lg: a bottom sheet whose ticks apply only on "Show n jams"; closing it any other way
 * drops them. Focus starts on the close button, so no keyboard covers the list.
 */
function CountrySheet({
  chosen,
  counts,
  home,
  total,
  onApply,
  onClose,
}: PickerProps & {
  total: number;
  onApply: (chosen: string[]) => void;
  onClose: () => void;
}) {
  const { t } = useTranslation();
  const [draft, setDraft] = useState(chosen);
  const [query, setQuery] = useState("");
  return (
    <Dialog
      title={t("jams.countries.title")}
      aside={<CountryCounter count={draft.length} />}
      size="list"
      onClose={onClose}
      footer={
        <SheetFooter
          count={jamsFor(draft, counts, total)}
          onClear={() => setDraft([])}
          onShow={() => onApply(draft)}
        />
      }
    >
      <div className="flex min-h-0 flex-1 flex-col gap-3">
        <CountrySearch value={query} onChange={setQuery} />
        <CountryList
          chosen={draft}
          counts={counts}
          home={home}
          query={query}
          onToggle={(code) => setDraft(toggled(draft, code))}
        />
      </div>
    </Dialog>
  );
}

/** Clear, and "Show n jams" for the ticks. */
function SheetFooter({
  count,
  onClear,
  onShow,
}: {
  count: number;
  onClear: () => void;
  onShow: () => void;
}) {
  const { t } = useTranslation();
  return (
    <>
      <Button variant="secondary" className="flex-1" onClick={onClear}>
        {t("map.clear")}
      </Button>
      <Button className="flex-[2]" onClick={onShow}>
        {t("map.showJams", { count })}
      </Button>
    </>
  );
}

/**
 * From lg: a popover under "+ Add", 340px wide. Each tick applies at once; Esc or a click
 * outside closes it. The focus starts in the search.
 */
function CountryPopover({
  chosen,
  counts,
  home,
  anchor,
  onChange,
  onClose,
}: PickerProps & {
  anchor: RefObject<HTMLElement | null>;
  onChange: (chosen: string[]) => void;
  onClose: () => void;
}) {
  const [query, setQuery] = useState("");
  // The ticks pile up here: the URL they go to shows them a render later, too late for a quick
  // second tick.
  const [picked, setPicked] = useState(chosen);
  const toggle = (code: string) => {
    const next = toggled(picked, code);
    setPicked(next);
    onChange(next);
  };
  return (
    <Popover anchor={anchor} count={picked.length} onClose={onClose}>
      <CountrySearch value={query} onChange={setQuery} data-autofocus />
      <CountryList
        chosen={picked}
        counts={counts}
        home={home}
        query={query}
        onToggle={toggle}
      />
    </Popover>
  );
}

/** The popover's box under `anchor`: "Add a country" and the counter, then `children`. */
function Popover({
  anchor,
  count,
  onClose,
  children,
}: {
  anchor: RefObject<HTMLElement | null>;
  count: number;
  onClose: () => void;
  children: ReactNode;
}) {
  const { t } = useTranslation();
  const ref = useModal();
  const events = useDialogEvents(onClose, () => ref.current?.close());
  const titleId = useId();
  const spot = useSpotUnder(anchor, ref);
  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      {...events}
      style={{ ...spot, right: "auto", bottom: "auto" }}
      className="fixed m-0 w-[340px] flex-col overflow-hidden rounded-lg border border-border-strong bg-surface-raised p-0 text-text shadow-lg backdrop:bg-transparent open:flex"
    >
      <div className="flex min-h-0 flex-1 flex-col gap-3 px-4 pt-4">
        <div className="flex items-baseline justify-between gap-3">
          <h2 id={titleId} className="font-bold">
            {t("jams.countries.addTitle")}
          </h2>
          <CountryCounter count={count} />
        </div>
        {children}
      </div>
    </dialog>
  );
}

/** The popover's tallest. */
const POPOVER_HEIGHT = 480;
const GAP = 8;

/**
 * Where the popover goes: under `anchor`, left edges aligned; above it when only there it fits;
 * else on the roomier side, shortened to fit. Placed again after each render (a tick adds a chip
 * before "+ Add"), when its content resizes, and on scrolling and resizing the page.
 */
function useSpotUnder(
  anchor: RefObject<HTMLElement | null>,
  popover: RefObject<HTMLElement | null>,
) {
  const [spot, setSpot] = useState({
    top: 0,
    left: 0,
    maxHeight: POPOVER_HEIGHT,
  });
  const place = useCallback(() => {
    const box = anchor.current?.getBoundingClientRect();
    const element = popover.current;
    if (!box || !element) return;
    const next = spotFor(box, element);
    setSpot((spot) =>
      spot.top === next.top &&
      spot.left === next.left &&
      spot.maxHeight === next.maxHeight
        ? spot
        : next,
    );
  }, [anchor, popover]);
  useLayoutEffect(place);
  useLayoutEffect(() => {
    const element = popover.current;
    // The list scrolling inside the popover moves nothing.
    const onScroll = (event: Event) => {
      if (!(event.target instanceof Node && element?.contains(event.target)))
        place();
    };
    const resized =
      typeof ResizeObserver === "undefined" ? null : new ResizeObserver(place);
    if (element) resized?.observe(element);
    window.addEventListener("resize", place);
    window.addEventListener("scroll", onScroll, true);
    return () => {
      resized?.disconnect();
      window.removeEventListener("resize", place);
      window.removeEventListener("scroll", onScroll, true);
    };
  }, [place, popover]);
  return spot;
}

/** The popover's place next to `box`, from its height uncut (its list fully shown). */
function spotFor(box: DOMRect, element: HTMLElement) {
  const list = element.querySelector<HTMLElement>("[data-list]");
  const uncut = list
    ? element.offsetHeight - list.clientHeight + list.scrollHeight
    : element.offsetHeight;
  const height = Math.min(POPOVER_HEIGHT, uncut);
  const below = window.innerHeight - box.bottom - 2 * GAP;
  const above = box.top - 2 * GAP;
  const up = height > below && (height <= above || above > below);
  const maxHeight = Math.min(POPOVER_HEIGHT, up ? above : below);
  return {
    top: up ? box.top - GAP - Math.min(height, maxHeight) : box.bottom + GAP,
    left: Math.max(
      GAP,
      Math.min(box.left, window.innerWidth - element.offsetWidth - GAP),
    ),
    maxHeight,
  };
}

/** "Search a country"; the caller's attributes go on the field (`data-autofocus` from lg). */
function CountrySearch({
  value,
  onChange,
  ...field
}: Omit<ComponentProps<"input">, "onChange"> & {
  value: string;
  onChange: (value: string) => void;
}) {
  const { t } = useTranslation();
  return (
    <div className="relative">
      <MagnifyingGlass
        size={18}
        weight="bold"
        aria-hidden
        className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-muted"
      />
      <input
        {...field}
        type="search"
        aria-label={t("jams.countries.search")}
        placeholder={t("jams.countries.search")}
        autoComplete="off"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="h-12 w-full rounded-md border border-border-strong bg-surface pr-3.5 pl-10 text-body text-text placeholder:text-muted focus-visible:border-text"
      />
    </div>
  );
}

/**
 * Selected, Nearby and Countries with jams, settled when the picker opens: a tick flips its box
 * and the row stays put. A search replaces the groups with every matching country, those
 * without a jam too. At three chosen, the others are disabled.
 */
function CountryList({
  chosen,
  counts,
  home,
  query,
  onToggle,
}: PickerProps & { query: string; onToggle: (code: string) => void }) {
  const { t, i18n } = useTranslation();
  const [groups] = useState(() =>
    pickerGroups(chosen, home, counts, i18n.language),
  );
  const full = chosen.length >= MAX_COUNTRIES;
  const row = (code: string) => (
    <CountryRow
      key={code}
      code={code}
      count={counts[code] ?? 0}
      on={chosen.includes(code)}
      disabled={full && !chosen.includes(code)}
      onToggle={() => onToggle(code)}
    />
  );
  return (
    <>
      {full && <FullNote />}
      <div data-list className="-mx-1 min-h-0 flex-1 overflow-y-auto px-1 pb-4">
        {query.trim() ? (
          <Found codes={searchCountries(query, i18n.language)} row={row} />
        ) : (
          withChosen(groups, chosen).map(
            ({ key, codes }) =>
              codes.length > 0 && (
                <Group key={key} title={t(`jams.countries.${key}`)}>
                  {codes.map(row)}
                </Group>
              ),
          )
        )}
      </div>
    </>
  );
}

/** Why the unticked rows are disabled. */
function FullNote() {
  const { t } = useTranslation();
  return (
    <p className="text-body-sm text-muted">
      {t("jams.countries.full", { count: MAX_COUNTRIES })}
    </p>
  );
}

/** A search's countries, or "No country found". */
function Found({
  codes,
  row,
}: {
  codes: string[];
  row: (code: string) => ReactNode;
}) {
  const { t } = useTranslation();
  if (codes.length > 0) return codes.map(row);
  return (
    <p className="py-4 text-body-sm text-muted">{t("jams.countries.none")}</p>
  );
}

function Group({ title, children }: { title: string; children: ReactNode }) {
  const id = useId();
  return (
    <section aria-labelledby={id} className="pt-3 first:pt-0">
      <h3 id={id} className="pb-1 text-label text-muted uppercase">
        {title}
      </h3>
      {children}
    </section>
  );
}

/** One country, the whole 52px row a checkbox: flag, name, "n jams", the box. */
function CountryRow({
  code,
  count,
  on,
  disabled,
  onToggle,
}: {
  code: string;
  count: number;
  on: boolean;
  disabled: boolean;
  onToggle: () => void;
}) {
  const { t, i18n } = useTranslation();
  return (
    <label
      className={`flex h-13 items-center gap-3 border-b border-border last:border-b-0 ${disabled ? "opacity-45" : "cursor-pointer"}`}
    >
      {/* The name follows: the flag's own would say it twice. */}
      <span aria-hidden className="flex">
        <Flag code={code} />
      </span>
      <span className="min-w-0 flex-1 truncate font-semibold">
        {countryName(code, i18n.language)}
      </span>
      <span className="shrink-0 text-body-sm text-muted">
        {t("jams.count", { count })}
      </span>
      <input
        type="checkbox"
        checked={on}
        disabled={disabled}
        onChange={onToggle}
        className="size-5 shrink-0 cursor-pointer accent-primary disabled:cursor-not-allowed"
      />
    </label>
  );
}

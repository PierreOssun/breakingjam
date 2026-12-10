import { Globe, Plus } from "@phosphor-icons/react";
import {
  type ReactNode,
  type RefObject,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";
import { useTranslation } from "react-i18next";
import { Flag } from "../../components/Flag";
import { RemovableChip } from "../../components/RemovableChip";
import { countryName } from "../../lib/countries";
import { type Counts, nearby } from "./countryChoice";
import { CountryCounter, CountryPicker } from "./CountryPicker";
import { MAX_COUNTRIES } from "./jams";
import { useVisitorCountry } from "./queries";

const CHIP =
  "inline-flex h-11 max-w-full items-center gap-2 rounded-full text-[15px] font-bold";

/** Buttons that may come and go with the countries. */
type Buttons = RefObject<(HTMLButtonElement | null)[]>;

type CountryFilterProps = {
  countries: string[];
  onChange: (countries: string[]) => void;
  /** Jams per country for the other filters, whatever the countries. */
  counts: Counts;
  total: number;
};

/**
 * The jam list's countries (DESIGN.md §6 Jams): the chosen ones as chips, "+ Add" opening the
 * picker, and "Nearby" suggestions a tap adds. Up to three.
 */
export function CountryFilter({
  countries,
  onChange,
  counts,
  total,
}: CountryFilterProps) {
  const { i18n } = useTranslation();
  const home = useVisitorCountry().data ?? null;
  const [open, setOpen] = useState(false);
  const labelId = useId();
  const focus = useCountryFocus(countries, onChange);
  const full = countries.length >= MAX_COUNTRIES;
  const suggestions = nearby(countries, home, counts, i18n.language);
  const close = (next: string[]) => {
    setOpen(false);
    focus.change(next, focus.addElseLastChip);
  };
  return (
    <div role="group" aria-labelledby={labelId} className="flex flex-col gap-2">
      <CountryHeader id={labelId} count={countries.length} />
      <ChosenChips
        countries={countries}
        removes={focus.removes}
        onRemove={(index) =>
          focus.change(
            countries.filter((_, i) => i !== index),
            focus.afterRemove(index),
          )
        }
      >
        {/* Kept while the popover is open: it hangs from it, even once three are ticked. */}
        {(!full || open) && (
          <AddChip ref={focus.add} onClick={() => setOpen(true)} />
        )}
      </ChosenChips>
      <Nearby
        codes={full ? [] : suggestions.slice(0, 3)}
        buttons={focus.suggested}
        onAdd={(code, index) =>
          focus.change([...countries, code], focus.afterAdd(index))
        }
      />
      {open && (
        <CountryPicker
          chosen={countries}
          counts={counts}
          home={home}
          total={total}
          anchor={focus.add}
          onChange={onChange}
          onApply={close}
          onClose={() => close(countries)}
        />
      )}
    </div>
  );
}

/** "Countries", and "2 of 3" on the right. */
function CountryHeader({ id, count }: { id: string; count: number }) {
  const { t } = useTranslation();
  return (
    <div className="flex items-baseline justify-between gap-3">
      <span id={id} className="text-label text-text uppercase">
        {t("jams.countries.title")}
      </span>
      <CountryCounter count={count} />
    </div>
  );
}

/** Where the focus may go, best first: the first still on the page takes it. */
type Targets = () => (HTMLElement | null)[];

/**
 * The buttons that come and go with the countries, and `change`, which also moves the focus to
 * one of them once the page shows the change: the URL changes in a transition, so renders
 * before it don't count.
 */
function useCountryFocus(
  countries: string[],
  onChange: (countries: string[]) => void,
) {
  const add = useRef<HTMLButtonElement>(null);
  const removes: Buttons = useRef([]);
  const suggested: Buttons = useRef([]);
  const pending = useRef<{ expected: string; targets: Targets } | null>(null);
  /** "+ Add", else the last chip's ✕: three chosen hide "+ Add". */
  const addElseLastChip = () => [
    add.current,
    ...[...removes.current].reverse(),
  ];
  useEffect(() => {
    if (pending.current?.expected !== countries.join()) return;
    const { targets } = pending.current;
    pending.current = null;
    targets()
      .find((element) => element?.isConnected)
      ?.focus();
  });
  return {
    add,
    removes,
    suggested,
    addElseLastChip,
    /** After removing a chip: the ✕ now in its place (the next chip's), else "+ Add". */
    afterRemove: (index: number) => () => [
      removes.current[index] ?? null,
      ...addElseLastChip(),
    ],
    /** After a Nearby add: the next suggestion, now in its place, else the one before. */
    afterAdd: (index: number) => () => [
      suggested.current[index] ?? null,
      suggested.current[index - 1] ?? null,
      ...addElseLastChip(),
    ],
    change: (next: string[], targets: Targets) => {
      pending.current = { expected: next.join(), targets };
      onChange(next);
    },
  };
}

/** The dashed "+ Add" that opens the picker. */
function AddChip({
  ref,
  onClick,
}: {
  ref: RefObject<HTMLButtonElement | null>;
  onClick: () => void;
}) {
  const { t } = useTranslation();
  return (
    <li>
      <button
        ref={ref}
        type="button"
        aria-haspopup="dialog"
        onClick={onClick}
        className={`${CHIP} cursor-pointer border-[1.5px] border-dashed border-border-strong px-4 hover:bg-surface-raised`}
      >
        <Plus size={16} weight="bold" aria-hidden />
        {t("jams.countries.add")}
      </button>
    </li>
  );
}

/** The chosen countries in the order added, each with its ✕; "All countries" without any. */
function ChosenChips({
  countries,
  removes,
  onRemove,
  children,
}: {
  countries: string[];
  removes: Buttons;
  onRemove: (index: number) => void;
  /** After the chips: "+ Add". */
  children: ReactNode;
}) {
  const { i18n } = useTranslation();
  return (
    <ul className="flex flex-wrap gap-2">
      {countries.length === 0 && <AllCountries />}
      {countries.map((code, index) => {
        const name = countryName(code, i18n.language);
        return (
          <li key={code} className="max-w-full">
            <RemovableChip
              name={name}
              look="chosen"
              buttonRef={(element) => {
                removes.current[index] = element;
              }}
              onRemove={() => onRemove(index)}
            >
              {/* The name follows: the flag's own would say it twice. */}
              <span aria-hidden className="flex shrink-0">
                <Flag code={code} />
              </span>
              <span className="max-w-[180px] truncate">{name}</span>
            </RemovableChip>
          </li>
        );
      })}
      {children}
    </ul>
  );
}

/** In place of the chips while none is chosen. */
function AllCountries() {
  const { t } = useTranslation();
  return (
    <li className={`${CHIP} bg-text px-4 text-bg`}>
      <Globe size={18} weight="bold" aria-hidden />
      {t("jams.countries.all")}
    </li>
  );
}

/** "Nearby" and up to three countries a tap adds; one line that scrolls sideways on phones.
 * Nothing without any. */
function Nearby({
  codes,
  buttons,
  onAdd,
}: {
  codes: string[];
  buttons: Buttons;
  onAdd: (code: string, index: number) => void;
}) {
  const { t } = useTranslation();
  const id = useId();
  if (codes.length === 0) return null;
  return (
    <div className="flex min-w-0 items-center gap-2">
      <span id={id} className="shrink-0 text-body-sm text-muted">
        {t("jams.countries.nearby")}
      </span>
      {/* Room above and below for the chips' 44px tap areas, which a scrolling row clips. */}
      <ul
        aria-labelledby={id}
        className="flex min-w-0 gap-2 overflow-x-auto py-1 [scrollbar-width:none]"
      >
        {codes.map((code, index) => (
          <li key={code} className="shrink-0">
            <NearbyChip
              code={code}
              buttonRef={(element) => {
                buttons.current[index] = element;
              }}
              onAdd={() => onAdd(code, index)}
            />
          </li>
        ))}
      </ul>
    </div>
  );
}

/** "+ <flag> Germany", 36px in a 44px tap area. */
function NearbyChip({
  code,
  buttonRef,
  onAdd,
}: {
  code: string;
  buttonRef: (element: HTMLButtonElement | null) => void;
  onAdd: () => void;
}) {
  const { t, i18n } = useTranslation();
  const name = countryName(code, i18n.language);
  return (
    <button
      ref={buttonRef}
      type="button"
      aria-label={t("jams.countries.addOne", { name })}
      onClick={onAdd}
      className="relative inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full border border-border bg-surface px-3 text-[13px] font-bold whitespace-nowrap after:absolute after:inset-x-0 after:-inset-y-1 after:content-[''] hover:bg-surface-raised"
    >
      <Plus size={14} weight="bold" aria-hidden className="text-primary-text" />
      <span aria-hidden className="flex">
        <Flag code={code} />
      </span>
      {name}
    </button>
  );
}

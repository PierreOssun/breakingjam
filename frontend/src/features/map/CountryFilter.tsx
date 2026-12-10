import { useTranslation } from "react-i18next";
import { CountrySelect } from "../../components/CountrySelect";
import { Flag } from "../../components/Flag";
import { RemovableChip } from "../../components/RemovableChip";
import { countryName } from "../../lib/countries";
import { MAX_COUNTRIES } from "./jams";

/** The jam list's countries (DESIGN.md §6 Jams): a select that adds one, up to three, then
 * each chosen country as a chip that removes it. Full, the select stays usable (disabling it
 * would drop the focus) and a pick does nothing. */
export function CountryFilter({
  countries,
  onChange,
}: {
  countries: string[];
  onChange: (countries: string[]) => void;
}) {
  const { t, i18n } = useTranslation();
  const full = countries.length >= MAX_COUNTRIES;
  return (
    <div className="flex flex-col gap-2">
      <CountrySelect
        label={t("jams.countries")}
        blank={t("jams.addCountry")}
        hint={
          full ? t("jams.countriesFull", { count: MAX_COUNTRIES }) : undefined
        }
        value=""
        onChange={(event) => {
          const code = event.target.value;
          if (code && !full && !countries.includes(code))
            onChange([...countries, code]);
        }}
      />
      {countries.length > 0 && (
        <ul className="flex flex-wrap gap-2">
          {countries.map((code) => {
            const name = countryName(code, i18n.language);
            return (
              <li key={code}>
                <RemovableChip
                  name={name}
                  onRemove={() => onChange(countries.filter((c) => c !== code))}
                >
                  {/* The name follows: the flag's own would repeat it. */}
                  <span aria-hidden>
                    <Flag code={code} />
                  </span>
                  <span className="truncate">{name}</span>
                </RemovableChip>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

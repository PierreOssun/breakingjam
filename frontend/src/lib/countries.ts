import { localeOf } from "./dates";

// One namer per language: building one costs far more than asking it, and lists sort by name.
const namers = new Map<string, Intl.DisplayNames>();

/** "France" for `FR` in English, "Frankreich" in German; the code itself if unknown. */
export function countryName(code: string, language: string): string {
  try {
    let namer = namers.get(language);
    if (!namer) {
      namer = new Intl.DisplayNames([localeOf(language)], { type: "region" });
      namers.set(language, namer);
    }
    return namer.of(code) ?? code;
  } catch {
    return code;
  }
}

/** The ISO 3166-1 code for an unknown region: a dancer whose country nobody found. */
export const UNKNOWN_COUNTRY = "ZZ";

// ISO 3166-1 alpha-2, plus XK (Kosovo, user-assigned but in common use).
const CODES =
  "AD AE AF AG AI AL AM AO AQ AR AS AT AU AW AX AZ BA BB BD BE BF BG BH BI BJ BL BM BN BO BQ BR BS BT BV BW BY BZ CA CC CD CF CG CH CI CK CL CM CN CO CR CU CV CW CX CY CZ DE DJ DK DM DO DZ EC EE EG EH ER ES ET FI FJ FK FM FO FR GA GB GD GE GF GG GH GI GL GM GN GP GQ GR GS GT GU GW GY HK HM HN HR HT HU ID IE IL IM IN IO IQ IR IS IT JE JM JO JP KE KG KH KI KM KN KP KR KW KY KZ LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MF MG MH MK ML MM MN MO MP MQ MR MS MT MU MV MW MX MY MZ NA NC NE NF NG NI NL NO NP NR NU NZ OM PA PE PF PG PH PK PL PM PN PR PS PT PW PY QA RE RO RS RU RW SA SB SC SD SE SG SH SI SJ SK SL SM SN SO SR SS ST SV SX SY SZ TC TD TF TG TH TJ TK TL TM TN TO TR TT TV TW TZ UA UG UM US UY UZ VA VC VE VG VI VN VU WF WS XK YE YT ZA ZM ZW".split(
    " ",
  );

/** Every country as `[code, name]`, sorted by name in the UI language: select options. */
export function countryOptions(language: string): [string, string][] {
  const collator = new Intl.Collator(localeOf(language));
  return CODES.map((code): [string, string] => [
    code,
    countryName(code, language),
  ]).sort((a, b) => collator.compare(a[1], b[1]));
}

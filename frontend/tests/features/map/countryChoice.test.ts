import {
  countsOf,
  jamsFor,
  nearby,
  pickerGroups,
  searchCountries,
  withChosen,
  withJams,
} from "../../../src/features/map/countryChoice";

const counts = { FR: 6, DE: 5, AT: 2, IT: 1, CH: 1, BE: 1, ES: 1, JP: 3 };

describe("countryChoice", () => {
  it("counts the jams of each country", () => {
    expect(
      countsOf([{ country: "FR" }, { country: "CH" }, { country: "FR" }]),
    ).toEqual({ FR: 2, CH: 1 });
  });

  it("suggests the neighbours with jams, most jams first", () => {
    // Switzerland's neighbours with a jam; Liechtenstein has none.
    expect(nearby(["CH"], null, counts, "en")).toEqual([
      "FR",
      "DE",
      "AT",
      "IT",
    ]);
    // Two chosen: the neighbours of both, never a chosen one; ties by name.
    expect(nearby(["CH", "FR"], null, counts, "en")).toEqual([
      "DE",
      "AT",
      "BE",
      "IT",
      "ES",
    ]);
    // None chosen: the neighbours of the visitor's country.
    expect(nearby([], "AT", counts, "en")).toEqual(["DE", "IT", "CH"]);
    expect(nearby([], null, counts, "en")).toEqual([]);
  });

  it("lists the other countries with jams by count, then by name", () => {
    expect(withJams(["FR", "DE"], counts, "en")).toEqual([
      "JP",
      "AT",
      "BE",
      "IT",
      "ES",
      "CH",
    ]);
  });

  it("groups the picker: the chosen, up to five nearby, then the rest with jams", () => {
    expect(pickerGroups(["CH"], null, counts, "en")).toEqual([
      { key: "selected", codes: ["CH"] },
      { key: "nearby", codes: ["FR", "DE", "AT", "IT"] },
      { key: "withJams", codes: ["JP", "BE", "ES"] },
    ]);
  });

  it("adds the countries a search ticked to Selected, never twice", () => {
    const groups = pickerGroups(["CH"], null, counts, "en");
    // France is listed already; Norway, ticked through a search, is not.
    expect(withChosen(groups, ["CH", "FR", "NO"])[0]).toEqual({
      key: "selected",
      codes: ["CH", "NO"],
    });
    expect(withChosen(groups, ["CH"])).toEqual(groups);
  });

  it("finds countries by name in the reader's language or English, or by code", () => {
    expect(searchCountries("allem", "fr")).toEqual(["DE"]);
    expect(searchCountries("germ", "fr")).toEqual(["DE"]);
    expect(searchCountries("ch", "fr")).toContain("CH");
    expect(searchCountries("etats", "fr")).toContain("US");
    expect(searchCountries("zzzz", "en")).toEqual([]);
    expect(searchCountries("  ", "en")).toEqual([]);
  });

  it("counts the jams a choice shows", () => {
    expect(jamsFor(["CH", "FR"], counts, 30)).toBe(7);
    expect(jamsFor([], counts, 30)).toBe(30);
  });
});

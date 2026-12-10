import {
  askedView,
  type MapJam,
  NO_FILTERS,
  boundsOf,
  byDate,
  chipsOf,
  clusterLabel,
  countriesOf,
  distanceKm,
  filtersOf,
  firstView,
  inBounds,
  inCountries,
  jamsLink,
  jamsOf,
  matchesFilters,
  mapViewAt,
  mapViewOf,
  matchesSearch,
  narrow,
  onMap,
  otherJams,
  rangeOf,
  withChips,
  writeCountries,
  writeFilters,
  writeMapView,
} from "../../../src/features/map/jams";

function jam(overrides: Partial<MapJam> = {}): MapJam {
  return {
    id: "j",
    name: "Zurich Toprock Jam",
    slug: "zurich-toprock-jam",
    starts_on: "2026-10-17",
    ends_on: "2026-10-17",
    status: "published",
    phase: "upcoming",
    city: "Zürich",
    country: "CH",
    battles: ["1v1 Bboy"],
    categories: ["one_v_one"],
    has_videos: false,
    lng: 8.54,
    lat: 47.37,
    ...overrides,
  };
}

// Months are 0-based in the Date constructor: 9 is October.
const thursday = new Date(2026, 9, 15);
const saturday = new Date(2026, 9, 17);
const sunday = new Date(2026, 9, 18);

describe("map jams", () => {
  it("flattens the GeoJSON, soonest first", () => {
    const point = (name: string, startsOn: string, lng: number) => ({
      type: "Feature",
      geometry: { type: "Point", coordinates: [lng, 1] },
      properties: { ...jam({ name, starts_on: startsOn }) },
    });
    const jams = jamsOf({
      type: "FeatureCollection",
      features: [point("B", "2026-11-01", 2), point("A", "2026-10-01", 3)],
    } as never);
    expect(jams.map((j) => [j.name, j.lng, j.lat])).toEqual([
      ["A", 3, 1],
      ["B", 2, 1],
    ]);
  });

  it("reads 'this weekend' from any day of the week", () => {
    expect(rangeOf("weekend", thursday)).toEqual(["2026-10-17", "2026-10-18"]);
    expect(rangeOf("weekend", saturday)).toEqual(["2026-10-17", "2026-10-18"]);
    expect(rangeOf("weekend", sunday)).toEqual(["2026-10-18", "2026-10-18"]);
    expect(rangeOf("month", thursday)).toEqual(["2026-10-15", "2026-11-14"]);
  });

  it("filters by time and by any of the chosen categories", () => {
    const weekend = { ...NO_FILTERS, when: "weekend" as const };
    expect(matchesFilters(jam(), weekend, thursday)).toBe(true);
    expect(
      matchesFilters(
        jam({ starts_on: "2026-10-24", ends_on: "2026-10-24" }),
        weekend,
        thursday,
      ),
    ).toBe(false);
    // A jam running Friday to Saturday still counts for the weekend.
    expect(
      matchesFilters(
        jam({ starts_on: "2026-10-16", ends_on: "2026-10-17" }),
        weekend,
        thursday,
      ),
    ).toBe(true);

    const crewOrKids = {
      ...NO_FILTERS,
      categories: ["crew" as const, "kids" as const],
    };
    expect(matchesFilters(jam(), crewOrKids, thursday)).toBe(false);
    expect(
      matchesFilters(
        jam({ categories: ["one_v_one", "kids"] }),
        crewOrKids,
        thursday,
      ),
    ).toBe(true);
    expect(matchesFilters(jam(), NO_FILTERS, thursday)).toBe(true);
  });

  it("keeps the jams over by their own calendar for 'past jams'", () => {
    const past = { ...NO_FILTERS, when: "past" as const };
    expect(matchesFilters(jam({ phase: "past" }), past, sunday)).toBe(true);
    expect(matchesFilters(jam({ phase: "live" }), past, saturday)).toBe(false);
  });

  it("orders upcoming jams soonest first, then past ones most recent first", () => {
    const named = (name: string, day: string, phase: MapJam["phase"]) =>
      jam({ name, starts_on: day, ends_on: day, phase });
    const jams = [
      named("old", "2026-10-01", "past"),
      named("later", "2026-11-01", "upcoming"),
      named("recent", "2026-10-17", "past"),
      named("soon", "2026-10-20", "upcoming"),
    ];
    expect(jams.sort(byDate()).map((j) => j.name)).toEqual([
      "soon",
      "later",
      "recent",
      "old",
    ]);
  });

  it("narrows to upcoming jams, unless 'past jams' or a search looks further", () => {
    const named = (name: string, day: string, phase: MapJam["phase"]) =>
      jam({ id: name, name, starts_on: day, ends_on: day, phase });
    const jams = [
      named("Old Zurich", "2026-10-01", "past"),
      named("New Zurich", "2026-10-20", "upcoming"),
    ];
    const names = (filters = NO_FILTERS, search = "") =>
      narrow(jams, filters, search, "en", sunday).map((j) => j.name);

    expect(names()).toEqual(["New Zurich"]);
    expect(names({ ...NO_FILTERS, when: "past" })).toEqual(["Old Zurich"]);
    // A search looks through every jam, upcoming first.
    expect(names(NO_FILTERS, "zurich")).toEqual(["New Zurich", "Old Zurich"]);
  });

  it("shows on the map the jams of its dates, past ones only with 'Past jams', a search alike", () => {
    const named = (
      name: string,
      from: string,
      to: string,
      phase: MapJam["phase"],
    ) => jam({ id: name, name, starts_on: from, ends_on: to, phase });
    const jams = [
      named("Old Zurich", "2026-10-01", "2026-10-01", "past"),
      named("Long Zurich", "2026-10-16", "2026-10-25", "live"),
      named("New Zurich", "2026-11-20", "2026-11-20", "upcoming"),
      named("Far Zurich", "2028-01-01", "2028-01-01", "upcoming"),
    ];
    const view = mapViewAt(sunday);
    const names = (v = view, search = "") =>
      onMap(jams, v, search, "en").map((j) => j.name);

    // A year from today: not the jam beyond it.
    expect(names()).toEqual(["Long Zurich", "New Zurich"]);
    // Started before From, still running in the range.
    const november = { from: "2026-10-20", to: "2026-11-30" };
    expect(names({ ...view, range: november })).toEqual([
      "Long Zurich",
      "New Zurich",
    ]);
    expect(
      names({ ...view, range: { from: "2026-10-26", to: "2026-11-01" } }),
    ).toEqual([]);
    // A search follows the range: no past jam without the chip.
    expect(names(view, "zurich")).toEqual(["Long Zurich", "New Zurich"]);
    expect(names({ ...view, past: true }, "zurich")).toEqual(["Old Zurich"]);
  });

  it("turns the map's chips into its view: This weekend sets the dates", () => {
    const view = mapViewAt(thursday);
    const weekend = { from: "2026-10-17", to: "2026-10-18" };

    const onWeekend = withChips(
      view,
      { when: "weekend", categories: [] },
      thursday,
    );
    expect(onWeekend.range).toEqual(weekend);
    expect(chipsOf(onWeekend, thursday).when).toBe("weekend");
    // Off again: back to the default dates.
    expect(withChips(onWeekend, NO_FILTERS, thursday)).toEqual(view);

    // Past jams keeps the dates for when it goes off.
    const custom = { ...view, range: { from: "2026-11-01", to: "2026-12-01" } };
    const past = withChips(
      custom,
      { when: "past", categories: ["kids"] },
      thursday,
    );
    expect(past).toEqual({ ...custom, past: true, categories: ["kids"] });
    expect(
      withChips(past, { when: null, categories: ["kids"] }, thursday).range,
    ).toEqual(custom.range);
  });

  it("keeps the map's view in its URL", () => {
    const params = new URLSearchParams("q=zurich");
    const view = {
      past: false,
      categories: ["kids" as const],
      range: { from: "2026-10-15", to: "2027-01-15" },
    };
    writeMapView(params, view, thursday);
    expect(params.toString()).toBe(
      "q=zurich&battles=kids&from=2026-10-15&to=2027-01-15",
    );
    expect(mapViewOf(params, thursday)).toEqual(view);

    writeMapView(params, { ...mapViewAt(thursday), past: true }, thursday);
    expect(params.toString()).toBe("q=zurich&when=past");
    // /jams's "Next 30 days" means nothing on the map.
    expect(mapViewOf(new URLSearchParams("when=month"), thursday)).toEqual(
      mapViewAt(thursday),
    );
  });

  it("searches name, city and country, ignoring case and accents", () => {
    expect(matchesSearch(jam(), "zurich", "en")).toBe(true);
    expect(matchesSearch(jam(), "TOPROCK zur", "en")).toBe(true);
    expect(matchesSearch(jam(), "switzerland", "en")).toBe(true);
    expect(matchesSearch(jam(), "suisse", "fr")).toBe(true);
    expect(matchesSearch(jam(), "ch", "en")).toBe(true);
    expect(matchesSearch(jam(), "berlin", "en")).toBe(false);
    expect(matchesSearch(jam(), "   ", "en")).toBe(true);
  });

  it("knows which jams are in view, across the antimeridian too", () => {
    expect(inBounds(jam(), [5, 45, 10, 48])).toBe(true);
    expect(inBounds(jam(), [9, 45, 10, 48])).toBe(false);
    expect(inBounds({ lng: 179, lat: 0 }, [170, -10, -170, 10])).toBe(true);
    expect(inBounds({ lng: -175, lat: 0 }, [170, -10, -170, 10])).toBe(true);
    expect(inBounds({ lng: 0, lat: 0 }, [170, -10, -170, 10])).toBe(false);
    expect(
      boundsOf([
        { lng: 2, lat: 48 },
        { lng: 13, lat: 52 },
      ]),
    ).toEqual([2, 48, 13, 52]);
    expect(boundsOf([])).toBeNull();
  });

  it("starts on the visitor's country, widened to its nearest jams when it has none", () => {
    const zurich = { lng: 8.54, lat: 47.37 };
    const paris = { lng: 2.35, lat: 48.86 };
    const berlin = { lng: 13.4, lat: 52.52 };
    const seoul = { lng: 126.98, lat: 37.57 };
    const jams = [zurich, paris, berlin, seoul];
    expect(firstView(jams, null)).toEqual([2.35, 37.57, 126.98, 52.52]);
    expect(firstView(jams, "ZZ")).toEqual([2.35, 37.57, 126.98, 52.52]);
    expect(firstView(jams, "CH")).toEqual([5.9, 45.8, 10.5, 47.8]);
    // No jam in Austria: its box and the three nearest jams, not Seoul.
    expect(firstView(jams, "AT")).toEqual([2.35, 46.3, 17.2, 52.52]);
    expect(firstView([], "AT")).toEqual([9.5, 46.3, 17.2, 49.1]);
  });

  it("narrows the jam list to up to three countries, kept in the URL", () => {
    expect(jamsLink({ when: "weekend" }, ["CH", "DE", "FR"])).toBe(
      "/jams?when=weekend&countries=CH,DE,FR",
    );
    // Codes only, each once, three at most.
    expect(
      countriesOf(new URLSearchParams("countries=CH,ch,Suisse,CH,DE,FR,IT")),
    ).toEqual(["CH", "DE", "FR"]);
    expect(countriesOf(new URLSearchParams(""))).toEqual([]);

    const params = new URLSearchParams("q=zurich&countries=CH");
    writeCountries(params, []);
    expect(params.toString()).toBe("q=zurich");

    expect(inCountries(jam({ country: "FR" }), ["CH", "FR"])).toBe(true);
    expect(inCountries(jam({ country: "IT" }), ["CH", "FR"])).toBe(false);
    expect(inCountries(jam({ country: "IT" }), [])).toBe(true);
  });

  it("reads and writes the /jams filters in the URL", () => {
    expect(jamsLink({ when: "weekend" })).toBe("/jams?when=weekend");
    expect(jamsLink({ categories: ["one_v_one", "kids"] })).toBe(
      "/jams?battles=one_v_one,kids",
    );
    expect(jamsLink({})).toBe("/jams");
    expect(
      filtersOf(new URLSearchParams("q=zurich&when=past&battles=kids,bgirl")),
    ).toEqual({ when: "past", categories: ["bgirl", "kids"] });
    // Unknown values are dropped, not guessed.
    expect(
      filtersOf(new URLSearchParams("when=soon&battles=breaking,two_v_two")),
    ).toEqual({ when: null, categories: ["two_v_two"] });

    const params = new URLSearchParams("q=zurich&when=past");
    writeFilters(params, { when: null, categories: ["crew"] });
    expect(params.toString()).toBe("q=zurich&battles=crew");
  });

  it("writes cluster counts the DESIGN.md way", () => {
    expect([2, 99, 100, 123, 999, 1000, 2400].map(clusterLabel)).toEqual([
      "2",
      "99",
      "100+",
      "120+",
      "990+",
      "1k+",
      "2k+",
    ]);
  });

  it("measures distance on the globe", () => {
    // Paris to Zurich: 487.88 km by an independent haversine computation.
    expect(
      distanceKm({ lat: 48.8566, lng: 2.3522 }, { lat: 47.3769, lng: 8.5417 }),
    ).toBeCloseTo(487.88, 1);
  });
});

describe("more jams coming up", () => {
  const zurich = jam({ id: "here" });
  const basel = jam({
    id: "basel",
    lng: 7.59,
    lat: 47.56,
    starts_on: "2026-11-20",
    ends_on: "2026-11-20",
  });
  const paris = jam({
    id: "paris",
    lng: 2.35,
    lat: 48.86,
    starts_on: "2026-10-30",
    ends_on: "2026-10-30",
  });
  const past = jam({
    id: "past",
    lng: 8.5,
    lat: 47.4,
    starts_on: "2026-09-01",
    ends_on: "2026-09-01",
    phase: "past",
  });

  it("lists other upcoming jams, the nearest first", () => {
    const all = [paris, zurich, past, basel];
    expect(otherJams(all, zurich).map((j) => j.id)).toEqual(["basel", "paris"]);
  });

  it("falls back to the soonest without a pin", () => {
    const all = [paris, zurich, past, basel];
    const unpinned = { id: "here", lng: null, lat: null };
    expect(otherJams(all, unpinned).map((j) => j.id)).toEqual([
      "paris",
      "basel",
    ]);
  });

  it("shows at most four", () => {
    const many = Array.from({ length: 6 }, (_, i) => jam({ id: `j${i}` }));
    expect(otherJams(many, zurich)).toHaveLength(4);
  });
});

describe("the view a link asks for", () => {
  const view = (search: string) => askedView(new URLSearchParams(search));

  it("frames the bounds of ?fit=, else centres on ?lat=&lng=", () => {
    expect(view("lat=47.75&lng=7.33&fit=2.35,45.76,8.54,48.86")).toEqual({
      bounds: [2.35, 45.76, 8.54, 48.86],
    });
    expect(view("lat=47.75&lng=7.33")).toEqual({ lng: 7.33, lat: 47.75 });
  });

  it("ignores what is missing or out of range", () => {
    expect(view("")).toBeNull();
    expect(view("q=paris")).toBeNull();
    expect(view("lat=&lng=")).toBeNull();
    expect(view("lat=95&lng=7")).toBeNull();
    // A broken fit falls back to the point.
    expect(view("lat=47&lng=7&fit=1,2,3")).toEqual({ lng: 7, lat: 47 });
    expect(view("fit=0,50,1,40")).toBeNull();
  });
});

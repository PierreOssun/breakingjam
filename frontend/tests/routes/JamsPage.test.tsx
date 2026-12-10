import { screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { LOGGED_OUT, mockApi, renderApp } from "../support/app";
import { freezeToday, geojson, jamFeature } from "../support/jams";

const JAMS = geojson(
  jamFeature(1, "Zurich Toprock Jam", { day: "2030-05-01" }),
  jamFeature(2, "Seoul Power Moves", { country: "KR" }),
  jamFeature(3, "Paris Old School", { country: "FR", day: "2020-05-01" }),
);

const list = async () =>
  within(await screen.findByRole("list", { name: "Jams" }));

describe("JamsPage", () => {
  beforeEach(() => freezeToday());

  it("lists the upcoming jams soonest first, and the past ones on request", async () => {
    mockApi({
      "GET /api/auth/me": LOGGED_OUT,
      "GET /api/events.geojson": JAMS,
    });
    renderApp("/jams");

    expect(
      await screen.findByRole("heading", { level: 1, name: "Jams" }),
    ).toBeInTheDocument();
    await waitFor(async () =>
      expect((await list()).getAllByRole("link")).toHaveLength(2),
    );
    // Soonest first: Zurich in May, then Seoul in June.
    expect(
      (await list())
        .getAllByRole("link")
        .map((link) => link.getAttribute("href")),
    ).toEqual(["/jams/zurich-toprock-jam-1", "/jams/seoul-power-moves-2"]);
    expect(screen.getByRole("status")).toHaveTextContent("2 jams");

    await userEvent.click(screen.getByRole("button", { name: "Past jams" }));
    expect((await list()).getByRole("link")).toHaveAttribute(
      "href",
      "/jams/paris-old-school-3",
    );
  });

  it("opens on the filters a link asks for, and keeps them in the URL", async () => {
    mockApi({
      "GET /api/auth/me": LOGGED_OUT,
      "GET /api/events.geojson": geojson(
        jamFeature(1, "Solo Jam", { categories: ["one_v_one"] }),
        jamFeature(2, "Duo Jam", { categories: ["two_v_two"] }),
      ),
    });
    const router = renderApp("/jams?battles=one_v_one");

    await waitFor(async () =>
      expect(
        (await list()).getAllByRole("link").map((link) => link.textContent),
      ).toEqual([expect.stringContaining("Solo Jam")]),
    );
    expect(screen.getByRole("button", { name: "1v1" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );

    await userEvent.click(screen.getByRole("button", { name: "2v2" }));
    expect(router.state.location.search).toBe("?battles=one_v_one%2Ctwo_v_two");
    expect((await list()).getAllByRole("link")).toHaveLength(2);
  });

  const COUNTRY_JAMS = geojson(
    jamFeature(1, "Zurich Toprock Jam"),
    jamFeature(2, "Lyon Footwork Fest", { country: "FR" }),
    jamFeature(3, "Paris Cypher", { country: "FR" }),
    jamFeature(4, "Berlin Battle", { country: "DE" }),
    jamFeature(5, "Vienna Vibes", { country: "AT" }),
    jamFeature(6, "Paris Old School", { country: "FR", day: "2020-05-01" }),
  );
  const countriesApi = (country: string | null = null) =>
    mockApi({
      "GET /api/auth/me": LOGGED_OUT,
      "GET /api/geo": { status: 200, body: { country } },
      "GET /api/events.geojson": COUNTRY_JAMS,
    });
  const countries = () =>
    within(screen.getByRole("group", { name: "Countries" }));
  const shownJams = async () =>
    (await list())
      .getAllByRole("link")
      .map((link) => link.getAttribute("href"));

  it("shows the chosen countries as chips, and removes one from its ✕", async () => {
    countriesApi();
    const router = renderApp("/jams?countries=CH,FR");

    await waitFor(async () => expect(await shownJams()).toHaveLength(3));
    expect(countries().getByText("2 of 3")).toBeInTheDocument();

    await userEvent.click(
      countries().getByRole("button", { name: "Remove Switzerland" }),
    );
    expect(router.state.location.search).toBe("?countries=FR");
    // The focus goes to the next chip's ✕.
    expect(
      countries().getByRole("button", { name: "Remove France" }),
    ).toHaveFocus();

    await userEvent.click(
      countries().getByRole("button", { name: "Remove France" }),
    );
    expect(router.state.location.search).toBe("");
    expect(countries().getByText("All countries")).toBeInTheDocument();
    expect(countries().getByRole("button", { name: "Add" })).toHaveFocus();
    expect(await shownJams()).toHaveLength(5);
  });

  it("adds a nearby country in one tap; at three, + Add and Nearby go", async () => {
    countriesApi("CH");
    const router = renderApp("/jams");

    // None chosen: around the visitor's country, most jams first.
    const nearby = await screen.findByRole("list", { name: "Nearby" });
    expect(
      within(nearby)
        .getAllByRole("button")
        .map((button) => button.getAttribute("aria-label")),
    ).toEqual(["Add France", "Add Austria", "Add Germany"]);

    within(nearby).getByRole("button", { name: "Add France" }).focus();
    await userEvent.keyboard("{Enter}");
    expect(router.state.location.search).toBe("?countries=FR");
    // The button is gone with its country: the focus goes to the suggestion now in its
    // place, France's neighbours being the suggestions now.
    await waitFor(() =>
      expect(screen.getByRole("button", { name: "Add Germany" })).toHaveFocus(),
    );
    await userEvent.click(
      screen.getByRole("button", { name: "Add Switzerland" }),
    );
    await userEvent.click(screen.getByRole("button", { name: "Add Germany" }));

    expect(router.state.location.search).toBe("?countries=FR%2CCH%2CDE");
    expect(countries().getByText("3 of 3")).toBeInTheDocument();
    expect(countries().queryByRole("button", { name: "Add" })).toBeNull();
    expect(screen.queryByRole("list", { name: "Nearby" })).toBeNull();
  });

  it("picks in a sheet on phones, applied only by Show n jams", async () => {
    countriesApi();
    const router = renderApp("/jams?countries=CH");
    await waitFor(async () => expect(await shownJams()).toHaveLength(1));

    await userEvent.click(countries().getByRole("button", { name: "Add" }));
    let sheet = within(screen.getByRole("dialog", { name: "Countries" }));
    expect(
      within(sheet.getByRole("region", { name: "Selected" })).getByRole(
        "checkbox",
        { name: /Switzerland/ },
      ),
    ).toBeChecked();
    await userEvent.click(sheet.getByRole("checkbox", { name: /France/ }));
    expect(sheet.getByText("2 of 3")).toBeInTheDocument();
    // Closed without Show: nothing changes.
    await userEvent.click(sheet.getByRole("button", { name: "Close" }));
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(router.state.location.search).toBe("?countries=CH");

    await userEvent.click(countries().getByRole("button", { name: "Add" }));
    sheet = within(screen.getByRole("dialog", { name: "Countries" }));
    const nearby = within(sheet.getByRole("region", { name: "Nearby" }));
    const france = nearby.getByRole("checkbox", { name: /France/ });
    expect(france).not.toBeChecked();
    await userEvent.click(france);
    // Ticked, it stays in its row, which keeps the focus: no group moves under the pointer.
    expect(france).toBeChecked();
    expect(france).toBeInTheDocument();
    expect(nearby.getByRole("checkbox", { name: /France/ })).toBe(france);
    await userEvent.click(sheet.getByRole("button", { name: "Show 3 jams" }));

    expect(router.state.location.search).toBe("?countries=CH%2CFR");
    expect(await shownJams()).toHaveLength(3);
    await waitFor(() =>
      expect(countries().getByRole("button", { name: "Add" })).toHaveFocus(),
    );
  });

  it("gives the focus to the last chip when the sheet fills the three", async () => {
    countriesApi();
    renderApp("/jams?countries=CH");
    await waitFor(async () => expect(await shownJams()).toHaveLength(1));

    await userEvent.click(countries().getByRole("button", { name: "Add" }));
    const sheet = within(screen.getByRole("dialog", { name: "Countries" }));
    await userEvent.click(sheet.getByRole("checkbox", { name: /France/ }));
    await userEvent.click(sheet.getByRole("checkbox", { name: /Germany/ }));
    await userEvent.click(sheet.getByRole("button", { name: "Show 4 jams" }));

    // "+ Add" is gone at three: the last chip's ✕ takes the focus, not the page.
    await waitFor(() =>
      expect(
        countries().getByRole("button", { name: "Remove Germany" }),
      ).toHaveFocus(),
    );
    expect(countries().queryByRole("button", { name: "Add" })).toBeNull();
  });

  it("disables the other countries at three, and searches every country", async () => {
    countriesApi();
    renderApp("/jams?countries=CH,FR");
    await waitFor(async () => expect(await shownJams()).toHaveLength(3));
    await userEvent.click(countries().getByRole("button", { name: "Add" }));
    const sheet = within(screen.getByRole("dialog", { name: "Countries" }));

    await userEvent.click(sheet.getByRole("checkbox", { name: /Germany/ }));
    expect(
      sheet.getByText("3 countries max. Remove one to add another."),
    ).toBeInTheDocument();
    expect(sheet.getByRole("checkbox", { name: /Austria/ })).toBeDisabled();
    await userEvent.click(sheet.getByRole("button", { name: "Clear" }));
    expect(sheet.getByRole("button", { name: "Show 5 jams" })).toBeEnabled();

    // A search looks through every country, those without a jam too.
    const search = sheet.getByRole("searchbox", { name: "Search a country" });
    expect(search).not.toHaveFocus();
    await userEvent.type(search, "jap");
    expect(sheet.getByRole("checkbox", { name: "Japan 0 jams" })).toBeEnabled();
    await userEvent.clear(search);
    await userEvent.type(search, "xyz");
    expect(sheet.getByText("No country found")).toBeInTheDocument();
  });

  it("counts each country's jams for the other filters", async () => {
    countriesApi();
    renderApp("/jams?when=past");
    await waitFor(async () => expect(await shownJams()).toHaveLength(1));

    await userEvent.click(countries().getByRole("button", { name: "Add" }));
    const sheet = within(screen.getByRole("dialog", { name: "Countries" }));
    // Only France has a past jam.
    const listed = within(
      sheet.getByRole("region", { name: "Countries with jams" }),
    ).getAllByRole("checkbox");
    expect(listed.map((box) => box.closest("label")?.textContent)).toEqual([
      "France1 jam",
    ]);
  });

  it("applies each tick at once in a popover from lg, and gives the focus back", async () => {
    vi.stubGlobal("matchMedia", (query: string) => ({
      matches: query === "(min-width: 1024px)",
      media: query,
      addEventListener: () => undefined,
      removeEventListener: () => undefined,
    }));
    countriesApi();
    const router = renderApp("/jams?countries=CH");
    await waitFor(async () => expect(await shownJams()).toHaveLength(1));
    const add = countries().getByRole("button", { name: "Add" });

    await userEvent.click(add);
    const popover = screen.getByRole("dialog", { name: "Add a country" });
    await waitFor(() =>
      expect(
        within(popover).getByRole("searchbox", { name: "Search a country" }),
      ).toHaveFocus(),
    );
    // Two ticks in a row, before the URL shows the first: both stay.
    await userEvent.click(
      within(popover).getByRole("checkbox", { name: /France/ }),
    );
    await userEvent.click(
      within(popover).getByRole("checkbox", { name: /Germany/ }),
    );
    expect(router.state.location.search).toBe("?countries=CH%2CFR%2CDE");
    expect(await shownJams()).toHaveLength(4);

    // A click inside, even on its margins, keeps it open.
    await userEvent.click(
      within(popover).getByRole("heading", { name: "Add a country" }),
    );
    await userEvent.click(popover.firstElementChild!);
    expect(popover).toHaveAttribute("open");
    // A click outside reaches the dialog itself, around its box.
    await userEvent.click(popover);
    expect(screen.queryByRole("dialog")).toBeNull();
    // Three chosen hide "+ Add": the focus goes to the last chip's ✕.
    await waitFor(() =>
      expect(
        countries().getByRole("button", { name: "Remove Germany" }),
      ).toHaveFocus(),
    );
  });

  it("marks only the jams with videos, and links them to their battles", async () => {
    mockApi({
      "GET /api/auth/me": LOGGED_OUT,
      "GET /api/events.geojson": geojson(
        jamFeature(1, "DPC Jam", { day: "2020-10-25", hasVideos: true }),
        jamFeature(2, "Quiet Jam", { day: "2020-10-18" }),
      ),
    });
    renderApp("/jams");
    await userEvent.click(
      await screen.findByRole("button", { name: "Past jams" }),
    );

    const filmed = (await list()).getByRole("link", { name: /DPC Jam/ });
    expect(filmed).toHaveAttribute("href", "/jams/dpc-jam-1#battles");
    expect(within(filmed).getByText("Videos available")).toBeInTheDocument();
    const quiet = (await list()).getByRole("link", { name: /Quiet Jam/ });
    expect(quiet).toHaveAttribute("href", "/jams/quiet-jam-2");
    expect(within(quiet).queryByText("Videos available")).toBeNull();
  });

  it("searches through every jam and keeps the words in the URL", async () => {
    mockApi({
      "GET /api/auth/me": LOGGED_OUT,
      "GET /api/events.geojson": JAMS,
    });
    const router = renderApp("/jams");

    await userEvent.type(
      await screen.findByRole("searchbox", { name: "Search jams" }),
      "paris",
    );

    await waitFor(async () =>
      expect((await list()).getByRole("link")).toHaveTextContent(
        "Paris Old School",
      ),
    );
    // The URL catches up once typing pauses.
    await waitFor(() => expect(router.state.location.search).toBe("?q=paris"));
  });

  it("shows thirty at a time", async () => {
    const many = Array.from({ length: 31 }, (_, i) =>
      jamFeature(i + 10, `Jam ${i + 10}`),
    );
    mockApi({
      "GET /api/auth/me": LOGGED_OUT,
      "GET /api/events.geojson": geojson(...many),
    });
    renderApp("/jams");

    await waitFor(async () =>
      expect((await list()).getAllByRole("link")).toHaveLength(30),
    );
    await userEvent.click(screen.getByRole("button", { name: "Show more" }));
    expect((await list()).getAllByRole("link")).toHaveLength(31);
  });
});

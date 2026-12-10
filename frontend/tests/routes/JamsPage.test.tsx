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

  it("narrows to up to three countries, from the link and the select", async () => {
    mockApi({
      "GET /api/auth/me": LOGGED_OUT,
      "GET /api/events.geojson": geojson(
        jamFeature(1, "Zurich Toprock Jam"),
        jamFeature(2, "Lyon Footwork Fest", { country: "FR" }),
        jamFeature(3, "Seoul Power Moves", { country: "KR" }),
        jamFeature(4, "Berlin Battle", { country: "DE" }),
      ),
    });
    const router = renderApp("/jams?countries=CH,FR");
    // Same day: by name.
    const shown = async () =>
      (await list())
        .getAllByRole("link")
        .map((link) => link.getAttribute("href"));

    await waitFor(async () =>
      expect(await shown()).toEqual([
        "/jams/lyon-footwork-fest-2",
        "/jams/zurich-toprock-jam-1",
      ]),
    );

    const select = screen.getByRole("combobox", { name: "Countries" });
    await userEvent.selectOptions(select, "DE");
    expect(router.state.location.search).toBe("?countries=CH%2CFR%2CDE");
    expect(await shown()).toHaveLength(3);
    // Three is the most: a fourth pick does nothing, and the select keeps the focus.
    expect(screen.getByText("Up to 3 countries.")).toBeInTheDocument();
    await userEvent.selectOptions(select, "KR");
    expect(router.state.location.search).toBe("?countries=CH%2CFR%2CDE");
    expect(select).toHaveFocus();

    await userEvent.click(
      screen.getByRole("button", { name: "Remove Switzerland" }),
    );
    expect(router.state.location.search).toBe("?countries=FR%2CDE");
    expect(await shown()).toEqual([
      "/jams/berlin-battle-4",
      "/jams/lyon-footwork-fest-2",
    ]);
    expect(screen.queryByText("Up to 3 countries.")).toBeNull();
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

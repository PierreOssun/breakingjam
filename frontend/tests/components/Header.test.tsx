import { screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import i18n from "../../src/i18n";
import {
  LIL_G,
  LOGGED_OUT,
  bodyOf,
  calls,
  mockApi,
  renderApp,
} from "../support/app";

/** The page header, once the (possibly lazy) route has rendered. */
async function header() {
  return within(await screen.findByRole("banner"));
}

describe("Header", () => {
  it("leads home from the J mark and wordmark; the footer has the round logo", async () => {
    mockApi({ "GET /api/auth/me": LOGGED_OUT });
    renderApp("/");
    const home = (await header()).getByRole("link", {
      name: "BreakingJam home",
    });

    expect(home).toHaveAttribute("href", "/");
    expect(home.querySelector("img")).toHaveAttribute("src", "/favicon.svg");
    const footer = within(screen.getByRole("contentinfo"));
    expect(
      footer
        .getByRole("link", { name: "BreakingJam home" })
        .querySelector("img"),
    ).toHaveAttribute("src", "/jam-logo.svg");
    expect(footer.getByRole("link", { name: "Instagram" })).toHaveAttribute(
      "href",
      "https://instagram.com/breaking.jam",
    );
  });

  it("switches language from the listbox and remembers it", async () => {
    mockApi({ "GET /api/auth/me": LOGGED_OUT });
    renderApp("/");

    await userEvent.click(
      await (
        await header()
      ).findByRole("button", { name: "Language: English" }),
    );
    await userEvent.click(screen.getByRole("option", { name: "Français" }));

    expect(
      await (await header()).findByRole("link", { name: "Danseurs" }),
    ).toBeInTheDocument();
    expect(document.documentElement.lang).toBe("fr");
    expect(localStorage.getItem("bj.lang")).toBe("fr");
  });

  it("keeps the language on the account, for the emails it gets", async () => {
    const fetch = mockApi({
      "GET /api/auth/me": { status: 200, body: LIL_G },
      "PUT /api/auth/language": { status: 204 },
    });
    renderApp("/");

    await userEvent.click(
      await (
        await header()
      ).findByRole("button", { name: "Language: English" }),
    );
    await userEvent.click(screen.getByRole("option", { name: "Deutsch" }));

    expect(await bodyOf(fetch, "PUT /api/auth/language")).toEqual({
      language: "de",
    });
  });

  it("gives an account that never said the site's language", async () => {
    await i18n.changeLanguage("fr");
    const fetch = mockApi({
      "GET /api/auth/me": { status: 200, body: { ...LIL_G, language: null } },
      "PUT /api/auth/language": { status: 204 },
    });
    renderApp("/");

    await waitFor(() =>
      expect(calls(fetch)).toContain("PUT /api/auth/language"),
    );
    expect(await bodyOf(fetch, "PUT /api/auth/language")).toEqual({
      language: "fr",
    });
  });

  it("leaves accounts alone when logged out", async () => {
    const fetch = mockApi({ "GET /api/auth/me": LOGGED_OUT });
    renderApp("/");

    await userEvent.click(
      await (
        await header()
      ).findByRole("button", { name: "Language: English" }),
    );
    await userEvent.click(screen.getByRole("option", { name: "Français" }));

    await (await header()).findByRole("link", { name: "Danseurs" });
    expect(calls(fetch)).not.toContain("PUT /api/auth/language");
  });

  it("works from the keyboard", async () => {
    mockApi({ "GET /api/auth/me": LOGGED_OUT });
    renderApp("/");
    const button = await (
      await header()
    ).findByRole("button", {
      name: "Language: English",
    });

    await userEvent.click(button);
    expect(screen.getByRole("option", { name: "English" })).toHaveFocus();
    await userEvent.keyboard("{ArrowDown}{ArrowDown}{Enter}");

    expect(
      await (await header()).findByRole("link", { name: "Tänzer" }),
    ).toBeInTheDocument();
    expect(
      (await header()).getByRole("button", { name: "Sprache: Deutsch" }),
    ).toHaveFocus();

    await userEvent.click(
      (await header()).getByRole("button", { name: "Sprache: Deutsch" }),
    );
    await userEvent.keyboard("{Escape}");
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
  });

  it("offers log in, then log out once logged in", async () => {
    const fetch = mockApi({
      "GET /api/auth/me": {
        status: 200,
        body: { ...LIL_G, role: "organizer" },
      },
      "POST /api/auth/logout": { status: 204 },
    });
    const router = renderApp("/jams/paris-cypher-3f9a1c");
    // Logged in, the account menu holds My jams and Log out.
    await userEvent.click(
      await (
        await header()
      ).findByRole("button", { name: "Account menu, Lil G" }),
    );
    const menu = within(screen.getByRole("menu", { name: "Account" }));
    expect(menu.queryByRole("menuitem", { name: "Admin" })).toBeNull();
    await userEvent.click(menu.getByRole("menuitem", { name: "My jams" }));
    await waitFor(() =>
      expect(router.state.location.pathname).toBe("/org/jams"),
    );

    await userEvent.click(
      await (
        await header()
      ).findByRole("button", { name: "Account menu, Lil G" }),
    );
    await userEvent.keyboard("{End}{Enter}");

    expect(
      await (await header()).findByRole("link", { name: "Log in" }),
    ).toBeInTheDocument();
    expect(calls(fetch)).toContain("POST /api/auth/logout");
  });

  it("shows the three nav links, then language and log in; Register a jam is on the landing", async () => {
    mockApi({ "GET /api/auth/me": LOGGED_OUT });
    renderApp("/");
    const bar = await header();

    const nav = within(bar.getByRole("navigation", { name: "Menu" }));
    expect(
      nav.getAllByRole("link").map((link) => link.getAttribute("href")),
    ).toEqual(["/map", "/jams", "/dancers"]);
    expect(nav.getByRole("link", { name: "Map" })).toBeInTheDocument();
    expect(nav.getByRole("link", { name: "Jams" })).toBeInTheDocument();
    expect(nav.getByRole("link", { name: "Dancers" })).toBeInTheDocument();
    expect(
      await bar.findByRole("link", { name: "Log in" }),
    ).toBeInTheDocument();
    expect(bar.queryByRole("link", { name: "Register a jam" })).toBeNull();
    expect(bar.queryByRole("link", { name: "My jams" })).toBeNull();
  });

  it("offers Sign up to logged-out visitors, back to the page they were on", async () => {
    mockApi({ "GET /api/auth/me": LOGGED_OUT });
    renderApp("/jams/paris-cypher-3f9a1c");

    expect(
      await (await header()).findByRole("link", { name: "Sign up" }),
    ).toHaveAttribute("href", "/register?next=%2Fjams%2Fparis-cypher-3f9a1c");
  });

  it("passes the return page on from log in to sign up", async () => {
    mockApi({ "GET /api/auth/me": LOGGED_OUT });
    renderApp("/login?next=%2Fmap");

    expect(
      await (await header()).findByRole("link", { name: "Sign up" }),
    ).toHaveAttribute("href", "/register?next=%2Fmap");
  });

  it("passes the return page on from the code entry and the password reset", async () => {
    mockApi({ "GET /api/auth/me": LOGGED_OUT });
    renderApp("/forgot-password?next=%2Fjams%2Fx");

    expect(
      await (await header()).findByRole("link", { name: "Sign up" }),
    ).toHaveAttribute("href", "/register?next=%2Fjams%2Fx");
  });

  it("skips the welcome step a code entry carries when logging in", async () => {
    mockApi({ "GET /api/auth/me": LOGGED_OUT });
    renderApp(
      `/verify-email?next=${encodeURIComponent("/welcome?next=/jams/x")}`,
    );

    expect(
      await (await header()).findByRole("link", { name: "Log in" }),
    ).toHaveAttribute("href", "/login?next=%2Fjams%2Fx");
  });

  it("keeps Sign up, Log in and the language in the menu sheet", async () => {
    mockApi({ "GET /api/auth/me": LOGGED_OUT });
    renderApp("/");

    await userEvent.click(
      await (await header()).findByRole("button", { name: "Open menu" }),
    );
    const sheet = within(screen.getByRole("dialog", { name: "Menu" }));
    expect(sheet.getByRole("link", { name: "Log in" })).toBeInTheDocument();
    expect(sheet.getByRole("link", { name: "Sign up" })).toHaveAttribute(
      "href",
      "/register?next=%2F",
    );
    await userEvent.click(
      sheet.getByRole("button", { name: "Language: English" }),
    );
    await userEvent.click(sheet.getByRole("option", { name: "Deutsch" }));
    expect(
      await sheet.findByRole("link", { name: "Registrieren" }),
    ).toBeInTheDocument();
  });

  it("has no Sign up for an account", async () => {
    mockApi({ "GET /api/auth/me": { status: 200, body: LIL_G } });
    renderApp("/");

    await (await header()).findByRole("button", { name: "Account menu" });
    expect(
      screen.queryByRole("link", { name: "Sign up", hidden: true }),
    ).toBeNull();
  });

  it("sends the log-in link back to the current page", async () => {
    mockApi({ "GET /api/auth/me": LOGGED_OUT });
    renderApp("/jams/paris-cypher-3f9a1c");

    const login = await (await header()).findByRole("link", { name: "Log in" });
    expect(login).toHaveAttribute(
      "href",
      "/login?next=%2Fjams%2Fparis-cypher-3f9a1c",
    );
  });
});

describe("routing", () => {
  it("sends logged-out organisers to log in, then back", async () => {
    mockApi({ "GET /api/auth/me": LOGGED_OUT });
    const router = renderApp("/org/jams/new");

    expect(
      await screen.findByRole("heading", { name: "Log in" }),
    ).toBeInTheDocument();
    await waitFor(() =>
      expect(router.state.location.search).toBe("?next=%2Forg%2Fjams%2Fnew"),
    );
  });

  it("has a not-found page", async () => {
    mockApi({ "GET /api/auth/me": LOGGED_OUT });
    renderApp("/nowhere");

    expect(
      await screen.findByRole("heading", { name: "Page not found" }),
    ).toBeInTheDocument();
  });
});

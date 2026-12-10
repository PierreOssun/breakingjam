# BreakingJam — DESIGN.md

v1 · dark first · Tailwind CSS v4 · Mockups: the "BreakingJam — design system" Design canvas (style guide + 6 screens)

---

## 1. Brand direction

BreakingJam should look like a jam late at night: ink-black floor, Klein blue and violet light, and one wide, heavy headline face that sounds like the MC. The energy comes from big type, tight layouts and confident colour. It never comes from effects. Everything else behaves like a well-made tool: you can scan it in two seconds, tap it with one thumb, and nothing decorative slows down finding or publishing a jam.

**We are not:** corporate (no stock photos, no blue-grey SaaS dashboards) · neon-gamer (no glows, gradients or RGB) · retro-90s pastiche (no graffiti fonts, boombox clip-art, tilted stickers or drop-shadow cartoons).

---

## 2. Design tokens

### 2.1 Colour

The default theme is dark. Light is the same token set with other values. Klein blue `#002FA7` is the brand primary. On ink it's too dark to see, so dark mode uses **Klein, lifted** `#2F5BFF`.

| Token | Dark | Light | Use |
|---|---|---|---|
| `bg` | `#0B0D14` | `#F4F6FB` | Page background |
| `surface` | `#141826` | `#FFFFFF` | Cards, inputs, panels |
| `surface-raised` | `#1C2133` | `#EBEEF6` | Popups, sheets, menus, toasts, hover fills |
| `border` | `#283048` | `#D7DCE8` | Decorative dividers, card outlines |
| `border-strong` | `#6B7391` | `#7D86A0` | Input/control outlines (≥3:1) |
| `text` | `#F3F5FA` | `#0B0D14` | Body and headings |
| `muted` | `#A3AAC2` | `#555D75` | Secondary text, captions, placeholders |
| `primary` | `#2F5BFF` | `#002FA7` | Primary buttons, markers, brand pill (fill only) |
| `primary-hover` | `#2850F0` | `#1A44C2` | Hover/pressed fill for primary |
| `primary-text` | `#8FAAFF` | `#002FA7` | Dates, links, counts, active nav: blue *as text* |
| `on-primary` | `#FFFFFF` | `#FFFFFF` | Text/icons on `primary` or `accent` fills |
| `accent` | `#6D3AF5` | `#6D3AF5` | Violet: fills for highlight pills and "New/Today" tags |
| `accent-text` | `#B49BFF` | `#6D3AF5` | Violet as text, "registration closed" badge |
| `danger` | `#FF5C6C` | `#B91C1C` | Errors, cancelled |
| `success` | `#2FD67F` | `#0F6E3B` | Published, success toasts |
| `focus` | `#B49BFF` | `#6D3AF5` | Focus ring |

Measured contrast (dark, on `bg`): text 17.8:1 · muted 8.4 · primary-text 8.7 · accent-text 8.4 · danger 6.5 · success 10.2 · white on primary 5.2 · white on accent 5.9 · border-strong 4.1.
Light, on `bg`: text 18.0 · muted 6.1 · primary 9.9 (white on it 10.7) · accent 5.4 · danger 6.0 · success 5.9 · border-strong 3.4.

### 2.2 Type scale

| Token | Size / line height | Family · weight | Tracking | Use |
|---|---|---|---|---|
| `display-3xl` | 64 / 68 | Unbounded 800 | −0.02em | Desktop hero only |
| `display-2xl` | 48 / 54 | Unbounded 800 | −0.02em | Desktop jam title |
| `display-xl` | 40 / 46 | Unbounded 800 | −0.02em | Mobile hero, desktop section titles |
| `display-lg` | 32 / 38 | Unbounded 800 | −0.02em | Mobile page titles |
| `display-md` | 24 / 30 | Unbounded 800 | −0.01em | Section titles, step numbers |
| `display-sm` | 20 / 26 | Unbounded 700 | −0.01em | Card and popup titles |
| `display-xs` | 16 / 22 | Unbounded 700 | 0 | List-row titles, wordmark (mobile) |
| `title` | 20 / 28 | Manrope 700 | 0 | Sub-heads in body |
| `body-lg` | 18 / 28 | Manrope 500 | 0 | Intros, pitch |
| `body` | 16 / 24 | Manrope 500 | 0 | Default; input text (never smaller, so iOS won't zoom) |
| `body-sm` | 14 / 20 | Manrope 500 | 0 | Meta lines, buttons-sm |
| `label` | 13 / 16 | Manrope 700, UPPERCASE | 0.06em | Dates, field labels, overlines |
| `caption` | 12 / 16 | Manrope 600 | 0 | Helper text, badges (UPPERCASE, 700, 0.04em) |

Weights used: Unbounded 500, 700, 800 · Manrope 500, 600, 700, 800 (both are variable fonts, so every weight is one file).

### 2.3 Spacing, radii, borders, shadows

- **Spacing (4px base):** 0, 2, 4, 6, 8, 12, 16, 20, 24, 32, 40, 44, 48, 56, 64, 80, 96 px.
- **Radii:** `sm` 8 (date tags in dense UI) · `md` 12 (inputs, selects, flyer thumbnails, map control groups) · `lg` 20 (cards, popups, toasts, menus, map previews) · `xl` 28 (bottom-sheet top corners) · `full` (all buttons, chips, badges, icon buttons, markers, wordmark pill).
- **Border widths:** 1 (cards, inputs, dividers) · 2 (buttons, markers, clusters) · 3 (focus outline only).
- **Shadows:** `sm` floating controls on the map · `md` sticky bars · `lg` popups, sheets, menus, toasts. Cards on a page have **no shadow**, only a border.

### 2.4 Paste-ready Tailwind config

The app runs Tailwind v4: the tokens it uses are the `@theme` of `frontend/src/styles/index.css`, as hex values, and spacing is Tailwind's default 4px scale. The v3 config below is the original hand-over, kept for reference; nothing pastes it any more.

Put the CSS variables in your global stylesheet. Dark is the default. Light applies through `[data-theme="light"]`, or through the OS setting when the user hasn't chosen.

```css
:root {
  --color-bg: 11 13 20;           --color-surface: 20 24 38;      --color-surface-raised: 28 33 51;
  --color-border: 40 48 72;       --color-border-strong: 107 115 145;
  --color-text: 243 245 250;      --color-muted: 163 170 194;
  --color-primary: 47 91 255;     --color-primary-hover: 40 80 240; --color-primary-text: 143 170 255;
  --color-on-primary: 255 255 255;
  --color-accent: 109 58 245;     --color-accent-text: 180 155 255;
  --color-danger: 255 92 108;     --color-success: 47 214 127;    --color-focus: 180 155 255;
  --shadow-a: 0.55;               --scrim: rgb(5 6 10 / 0.72);
  color-scheme: dark;
}
[data-theme="light"] {
  --color-bg: 244 246 251;        --color-surface: 255 255 255;   --color-surface-raised: 235 238 246;
  --color-border: 215 220 232;    --color-border-strong: 125 134 160;
  --color-text: 11 13 20;         --color-muted: 85 93 117;
  --color-primary: 0 47 167;      --color-primary-hover: 26 68 194; --color-primary-text: 0 47 167;
  --color-on-primary: 255 255 255;
  --color-accent: 109 58 245;     --color-accent-text: 109 58 245;
  --color-danger: 185 28 28;      --color-success: 15 110 59;     --color-focus: 109 58 245;
  --shadow-a: 0.14;               --scrim: rgb(11 13 20 / 0.45);
  color-scheme: light;
}
@media (prefers-color-scheme: light) { :root:not([data-theme="dark"]) { /* same values as [data-theme="light"] */ } }
```

```json
{
  "theme": {
    "screens": { "sm": "640px", "md": "768px", "lg": "1024px", "xl": "1280px" },
    "spacing": {
      "0": "0px", "0.5": "2px", "1": "4px", "1.5": "6px", "2": "8px", "3": "12px", "4": "16px",
      "5": "20px", "6": "24px", "8": "32px", "10": "40px", "11": "44px", "12": "48px",
      "14": "56px", "16": "64px", "20": "80px", "24": "96px"
    },
    "borderRadius": { "none": "0px", "sm": "8px", "md": "12px", "lg": "20px", "xl": "28px", "full": "9999px" },
    "borderWidth": { "0": "0px", "DEFAULT": "1px", "2": "2px", "3": "3px" },
    "extend": {
      "colors": {
        "bg": "rgb(var(--color-bg) / <alpha-value>)",
        "surface": "rgb(var(--color-surface) / <alpha-value>)",
        "surface-raised": "rgb(var(--color-surface-raised) / <alpha-value>)",
        "border": "rgb(var(--color-border) / <alpha-value>)",
        "border-strong": "rgb(var(--color-border-strong) / <alpha-value>)",
        "text": "rgb(var(--color-text) / <alpha-value>)",
        "muted": "rgb(var(--color-muted) / <alpha-value>)",
        "primary": "rgb(var(--color-primary) / <alpha-value>)",
        "primary-hover": "rgb(var(--color-primary-hover) / <alpha-value>)",
        "primary-text": "rgb(var(--color-primary-text) / <alpha-value>)",
        "on-primary": "rgb(var(--color-on-primary) / <alpha-value>)",
        "accent": "rgb(var(--color-accent) / <alpha-value>)",
        "accent-text": "rgb(var(--color-accent-text) / <alpha-value>)",
        "danger": "rgb(var(--color-danger) / <alpha-value>)",
        "success": "rgb(var(--color-success) / <alpha-value>)",
        "focus": "rgb(var(--color-focus) / <alpha-value>)",
        "scrim": "var(--scrim)"
      },
      "fontFamily": {
        "display": ["Unbounded", "Arial Black", "Helvetica Neue", "system-ui", "sans-serif"],
        "body": ["Manrope", "ui-sans-serif", "system-ui", "-apple-system", "Segoe UI", "Roboto", "Arial", "sans-serif"],
        "mono": ["ui-monospace", "SF Mono", "Cascadia Mono", "Roboto Mono", "Menlo", "Consolas", "monospace"]
      },
      "fontSize": {
        "display-3xl": ["64px", { "lineHeight": "68px", "letterSpacing": "-0.02em", "fontWeight": "800" }],
        "display-2xl": ["48px", { "lineHeight": "54px", "letterSpacing": "-0.02em", "fontWeight": "800" }],
        "display-xl":  ["40px", { "lineHeight": "46px", "letterSpacing": "-0.02em", "fontWeight": "800" }],
        "display-lg":  ["32px", { "lineHeight": "38px", "letterSpacing": "-0.02em", "fontWeight": "800" }],
        "display-md":  ["24px", { "lineHeight": "30px", "letterSpacing": "-0.01em", "fontWeight": "800" }],
        "display-sm":  ["20px", { "lineHeight": "26px", "letterSpacing": "-0.01em", "fontWeight": "700" }],
        "display-xs":  ["16px", { "lineHeight": "22px", "letterSpacing": "0em", "fontWeight": "700" }],
        "title":   ["20px", { "lineHeight": "28px", "fontWeight": "700" }],
        "body-lg": ["18px", { "lineHeight": "28px", "fontWeight": "500" }],
        "body":    ["16px", { "lineHeight": "24px", "fontWeight": "500" }],
        "body-sm": ["14px", { "lineHeight": "20px", "fontWeight": "500" }],
        "label":   ["13px", { "lineHeight": "16px", "letterSpacing": "0.06em", "fontWeight": "700" }],
        "caption": ["12px", { "lineHeight": "16px", "fontWeight": "600" }],
        "stat":    ["22px", { "lineHeight": "28px", "letterSpacing": "-0.02em", "fontWeight": "800" }],
        "code-xl": ["36px", { "lineHeight": "44px", "letterSpacing": "0.12em", "fontWeight": "700" }]
      },
      "boxShadow": {
        "sm": "0 1px 2px rgb(0 0 0 / var(--shadow-a))",
        "md": "0 4px 12px rgb(0 0 0 / var(--shadow-a))",
        "lg": "0 12px 32px rgb(0 0 0 / var(--shadow-a))",
        "selected": "0 0 0 4px rgb(var(--color-primary) / 0.45)"
      },
      "outlineWidth": { "3": "3px" },
      "maxWidth": { "content": "1200px", "prose": "640px", "popup": "320px", "toast": "400px" },
      "height": { "header": "56px", "header-lg": "64px" },
      "transitionDuration": { "fast": "120ms", "base": "180ms" }
    }
  }
}
```

---

## 3. Typography pairing

- **Display: [Unbounded](https://fonts.google.com/specimen/Unbounded)** (Google Fonts, OFL, variable). It's wide and heavy, so it reads as streetwear and stays legible on a phone. Use it for headings and the wordmark only, at 16px or larger, in sentence case. Never use it for body text, buttons or labels.
  Fallback: `Unbounded, "Arial Black", "Helvetica Neue", system-ui, sans-serif`
- **Text: [Manrope](https://fonts.google.com/specimen/Manrope)** (Google Fonts, OFL, variable). A calm geometric grotesque that stays readable at 12–14px on dark backgrounds. Use it for everything else, including buttons and labels.
  Fallback: `Manrope, ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif`
- Load: self-hosted, with `@fontsource-variable/unbounded` and `@fontsource-variable/manrope` (the site's content security policy allows no font host).
- **Mono** (verification codes only): the system stack `ui-monospace, "SF Mono", "Cascadia Mono", "Roboto Mono", Menlo, Consolas, monospace`. No extra font download.
- **Non-Latin jam names** (JA, KO, ZH and others): append the matching Noto Sans family to both stacks for that locale. Check script coverage on Google Fonts before launch, and never let the browser synthesise bold.

---

## 4. Components

All interactive elements have a hit area of at least 44×44, show the focus ring from §8 on `:focus-visible`, and use `transition-colors duration-fast`.

### 4.1 Button

Base: `inline-flex items-center justify-center gap-2 rounded-full border-2 font-body font-bold whitespace-nowrap transition-colors duration-fast focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-focus disabled:opacity-40 disabled:cursor-not-allowed`

| Size | Classes | Use |
|---|---|---|
| sm | `h-11 px-[18px] text-body-sm` | Header, popups, inline |
| md (default) | `h-12 px-6 text-body` | Forms, sheets |
| lg | `h-14 px-8 text-[18px]` | Hero CTAs, sticky bottom CTA |
| icon | `size-11 p-0` + `aria-label` | Close, share, menu, map controls |

| Variant | Default | Hover | Pressed |
|---|---|---|---|
| **Primary** | `bg-primary border-primary text-on-primary` | `bg-primary-hover border-primary-hover` | `active:translate-y-px` |
| **Secondary** | `bg-transparent border-text text-text` | `hover:bg-text hover:text-bg` | same as hover |
| **Ghost** | `bg-transparent border-transparent text-text` | `hover:bg-surface-raised` | `active:bg-border` |

- **Focus:** a 3px `focus` outline, offset 2px, on every variant.
- **Disabled:** 40% opacity, `cursor-not-allowed`, no hover change. Use a real `disabled` attribute, or `aria-disabled` when it needs a tooltip.
- **Loading:** keep the label and the width (`min-w` set to the width at rest). Swap the leading icon for Phosphor `CircleNotch` with `animate-spin`, change the label to the progressive form ("Saving…"), set `aria-busy="true"`, block clicks, and keep the colour unchanged.
- Use at most one primary button per view region (one exception: the verify modal's **Done**, §6). Icons go before the label (`Plus`, `MagnifyingGlass`), and an arrow goes after it only for "go to" actions (`View jam →`).

### 4.2 Text input, select, date

- **Field stack:** `label` (`text-label uppercase text-text mb-2`, always visible, never placeholder-only) → control → helper (`text-caption text-muted mt-2`) or error (`text-caption font-bold text-danger mt-2` with `WarningCircle` 14px, linked by `aria-describedby`).
- **Control:** `h-12 w-full rounded-md border border-border-strong bg-surface px-3.5 text-body text-text placeholder:text-muted`
  - Focus: `focus-visible:border-text focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-focus`
  - Error: `aria-invalid="true"` → `border-danger`. Validate on blur, re-validate on input.
  - Disabled: `opacity-40 cursor-not-allowed`. Read-only: `bg-surface-raised border-border`.
- **Select:** native `<select>` with `appearance-none pr-10`, plus a `CaretDown` 20px absolutely positioned at `right-3`, `pointer-events-none`. Never build a custom select in v1, because the native picker is best on phones.
- **Date:** native `<input type="date">` (and `type="time"` next to it). Give it a `CalendarBlank` icon on the right. `color-scheme` comes from the theme, so the OS picker matches. Show dates in the locale format.
- **Search** (map) is the one pill-shaped field: `rounded-full h-12 pl-11` with `MagnifyingGlass` on the left.

### 4.3 Card

- Shell: `rounded-lg border border-border bg-surface overflow-hidden`. The whole card is one `<a>`.
  - Hover: `hover:border-border-strong`. Focus: ring on the card.
  - No shadow. No tilt.
- **Grid card** (landing, desktop lists): flyer at the top, `aspect-[4/5] object-cover`. Then the body, `p-4 flex flex-col gap-2`:
  1. date `text-label uppercase text-primary-text`
  2. title `font-display text-display-sm line-clamp-2`
  3. city `text-body-sm text-muted`
  4. status badge
- **Row card** (mobile lists, map side panel): `flex gap-3 p-3`. The flyer is `w-16 h-20` (or `w-20 h-[100px]` on the landing page), `rounded-md`, with the same text stack as the grid card and a `display-xs` title.
  - Selected row: `border-primary-text bg-surface-raised`, plus `aria-current="true"`.
- **No flyer image:** render the **generated flyer** (4.24) at the same size. There is no empty placeholder.
- **Videos available** *(M28)*: when a battle of a live or past jam has a video (`has_videos` from the API; upcoming jams never have it), the preview says so, and the whole preview opens the jam at its battles (`/jams/{slug}#battles`). The chip is never a link of its own.
  - On a grid card's flyer: `absolute bottom-3 left-3 h-7 px-2.5 rounded-full bg-[#0B0D14]/72 backdrop-blur text-white text-[12px] font-extrabold`, a filled `Play` 12px, then "Videos available" ("Vidéos disponibles").
  - On a Next up card (landing, about 230px wide): not over the flyer, where it hid the flyer's city or battles, but as the "▶ Videos" row chip after the countdown, under the flyer (Nov 2026).
  - On a row card's or the map popup's thumbnail (64–72px wide, too narrow for the words): the same glass as a 24px circle at `bottom-1.5 left-1.5` with the `Play` icon alone, named "Videos available" for screen readers.
  - In a jam list row (§4.14, `/jams` and search): a `h-7 px-2.5 rounded-full border border-border bg-surface text-[12px] font-extrabold` chip in the trailing slot, `Play` 12px in `text-primary-text`, then "Videos".
  ```
  [ flyer                    ]
  [                          ]
  [ ▶ Videos available       ]   ← bottom-left of the flyer
    SAT 25 OCT
    DPC Jam 2025
    🇨🇭 Zurich
  ```
- **Next up card** (landing v4, §6): `rounded-[20px] border bg-surface overflow-hidden`, the whole card a link to the jam. The 4:5 flyer, then a slim footer `px-3 py-2.5` holding the countdown chip (§4.30). No distance.
  - **Generated flyer:** nothing between the flyer and the footer, as the flyer already prints the date, name, city and categories; the name, dates and city stay in the link for screen readers.
  - **Uploaded flyer:** the date, name (`display-xs`, 2 lines) and city lines under it, `px-3 pt-3`, as the image may not be readable at this size.
  - **Registration closed** sits in the countdown row under the flyer, after the countdown chip; the row starts right under a generated flyer, so one that wraps leaves no gap on its neighbours (Nov 2026: over the flyer it covered the generated flyer's BreakingJam mark).
- Public cards show a status badge only when it's exceptional: **Live now** (the countdown chip of §4.30, while today is one of the jam's days; M26), Registration closed (before the jam) or Cancelled. Never show Published.

### 4.4 Map popup

- **≥ lg, anchored:** `w-[320px] rounded-lg border border-border-strong bg-surface-raised shadow-lg p-4 flex flex-col gap-3`.
  - It has a 10px caret pointing down and sits 8px above the top of the marker. Auto-pan the map so the whole popup is visible.
  - Contents, in order:
    1. Close button (icon button, `absolute top-1 right-1`)
    2. A row with the flyer thumbnail (`w-[72px] h-[90px] rounded-md`) next to date `label`, title `display-sm` (2 lines max) and city `body-sm muted`
    3. Status badge and categories (`caption muted`, joined with " · ")
    4. Primary sm full-width **View jam →**
- **< lg, bottom sheet:** `fixed inset-x-0 bottom-0 rounded-t-xl border-t border-border-strong bg-surface-raised shadow-lg px-4 pt-2 pb-[max(16px,env(safe-area-inset-bottom))]`, with a 36×4 `bg-border-strong` handle and a maximum height of 50dvh. The content matches the popup, and adds the distance after the city. Actions are a primary **View jam** (`flex-1`) and a secondary icon **Share**.
- **Behaviour:**
  - `role="dialog"`, labelled by the title.
  - On open, focus moves to the title; on close, it returns to the marker.
  - Close with ✕, Esc, a tap on the map, or a swipe down on the sheet.
  - Only one popup can be open at a time.

### 4.5 Status badge

Base: `inline-flex items-center gap-1.5 h-6 px-2.5 rounded-full border text-caption font-bold uppercase tracking-[0.04em]` with a 14px icon. The text label is always visible, and colour is never the only cue.

| State | Classes | Icon | Shown to |
|---|---|---|---|
| Draft | `border-dashed border-border-strong text-muted` | `PencilSimple` | Organiser only |
| In review | `border-primary-text text-primary-text bg-primary/[.12]` | `HourglassMedium` | Organiser and admins only |
| Published | `border-success text-success bg-success/[.12]` | filled 8px dot | Everyone |
| Registration closed | `border-accent-text text-accent-text bg-accent/[.15]` | `Lock` | Everyone |
| Past (announced, its days over; M26) | `border-border text-muted bg-surface-raised` | `Check` | Everyone |
| Cancelled | `border-danger text-danger bg-danger/[.12]` | `X` | Everyone (hidden from the map by default) |

### 4.6 Header with language switch

- `sticky top-0 z-40 h-header lg:h-header-lg bg-bg border-b border-border`, with the content inside the content container. On the map page it is not sticky. It's simply the first row.
- **Home link:** the **logo mark plus the wordmark**, `flex items-center gap-2 lg:gap-2.5`, `aria-label="BreakingJam home"`, linking to `/`. The same on every page, including the map and jam pages.
  - **Mark:** the Bounce "J" (`frontend/public/favicon.svg`, J only, as §10 requires below 48px), `size-8` on mobile and `size-9` from `lg`, decorative (`alt=""`).
  - **Wordmark:** `font-display font-extrabold` at 16px (mobile) or 18px (desktop), "Breaking" plus "Jam" in a `bg-primary text-on-primary rounded-full px-[.35em]` pill.
- **≥ xl** (below that, French and German labels or a long name don't fit), left to right:
  1. Home link (mark + wordmark)
  2. Nav: ghost sm links **Map** (`/map`), **Jams** (`/jams`), **Dancers** (`/dancers`); French **Carte**, **Jams**, **Danseurs**. Page titles and `<h1>`s use the same words. The active link gets `aria-current="page"` and a 2px `primary-text` underline inset at the bottom.
  3. Spacer
  4. Language switch: ghost sm with `Globe` + ISO code + `CaretDown`
  5. Account: ghost sm muted **Log in** then a primary sm **Sign up** (44px) when logged out; when logged in, the **avatar button** opening the account menu (§4.34)
  - **Sign up** and **Log in** carry the current page as `?next=`, so the visitor comes back to it. From log in, sign up, the code entry and the password reset, their own `next` passes on instead, without the welcome step.
  - **Register a jam** is not in the bar: it sits in the landing hero (§4.41, §6), and in the menu sheets below `xl`.
- **Avatar button** (logged in, ≥ xl): a 44px round button, `rounded-full border border-border bg-surface`, hover `bg-surface-raised`, open `border-border-strong`, with the visible focus ring. It holds only the dancer page's avatar (36px, `rounded-[11px]`), else a `User` icon in a `bg-surface-raised` square of the same size, 4px from the button's edge. Without a visible name, its accessible name is "Account menu, <name>" and its `title` is the name: the dancer name, else the account's name or its email's local part. `aria-haspopup="menu"`, `aria-expanded`.
- **Review dot:** for an admin with items to review, a 10px `bg-primary` dot at the button's top-right with a 2px `bg` ring, so "N to review" (§4.34) still gets noticed with the menu closed. Decorative, hidden from assistive tech: the badge in the menu says the count.
- **Below 360px** (iPhone SE and the like) the bar tightens so the menu button stays on screen: 4px gaps, the wordmark at 15px, and the language switch shows the code alone (no `Globe`, `px-2`, 44px wide).
- **< xl, logged out:** the home link, then a primary **Sign up** (40px high, `px-4`; `px-3` below 360px), then a menu icon button. Below 400px the home link is the J mark alone: the words don't fit next to "Registrieren". The menu opens a full-height sheet with the three nav links (`h-14 text-title`), then Log in and Sign up, then the language switch as a row of the same height (`Globe`, the language's name, `CaretDown`), and a full-width primary **Register a jam**.
- **< xl, logged in:** the menu icon button becomes the **avatar button**: the 40px avatar (`rounded-[12px]`) or the `User` square, in a 44px target, named "Account menu". It opens the account menu as a top sheet (§4.34).
- **Language menu:**
  - Menu box: `w-[200px] rounded-lg border border-border-strong bg-surface-raised shadow-lg p-1`, `role="listbox"`.
  - Options: `h-11 px-3 rounded-md`, each named in its own language with its own `lang` attribute (English, Français, Deutsch).
  - The current option gets `bg-surface font-bold` and a `Check` in `primary-text`.
  - Arrow keys move between options, Enter selects and Esc closes.
  - Switching keeps the path (routes carry no language prefix) and is remembered in `localStorage`.

### 4.7 Empty state

- `mx-auto max-w-sm py-12 px-6 flex flex-col items-center gap-4 text-center`, inside a card on content pages or in the side panel or sheet on the map.
- Icon: a 72px circle (`rounded-full border border-border-strong`) with an inner ring 10px inside it (record grooves) and a 28px Phosphor icon in `text-muted`.
  - `MapPin` on the map, `CalendarBlank` for lists, `Ticket` for organiser drafts.
- Title `display-sm`, then body `body-sm text-muted` (max 2 lines), then at most one secondary and one ghost action.
- Copy is short and direct, with no exclamation marks. Example: "No jams here yet / Zoom out or clear your filters. Running one? Put it on the map." with **Clear filters** and **Register a jam**.

### 4.8 Toast

- **Position:** < lg `fixed inset-x-4 bottom-4`, raised above any sticky CTA bar · ≥ lg `fixed bottom-6 right-6 w-toast`.
- **Shell:** `flex items-center gap-3 rounded-lg border border-border-strong bg-surface-raised shadow-lg py-3 pl-4 pr-2`. Inside:
  1. 22px icon: `CheckCircle` in success, `WarningCircle` in danger, or `Info` in primary-text
  2. message `body-sm font-bold flex-1`
  3. optional ghost sm action ("View", "Undo", "Retry")
  4. icon close button
- **Behaviour:**
  - Success and info toasts use `role="status"` and dismiss after 5 s. The timer pauses on hover or focus.
  - Errors use `role="alert"` and stay until dismissed.
  - Only one toast shows at a time; the rest queue.
  - Enter animation: 8px slide-up plus fade over 180ms. With reduced motion, fade only.

### 4.9 Modal / sheet *(added for the dancer page)*

One component that changes shape by viewport.

- **< lg, bottom sheet:**
  - `fixed inset-x-0 bottom-0 rounded-t-xl border-t border-border-strong bg-surface-raised shadow-lg` with a 36×4 handle.
  - Short content (e.g. verify): height is auto, `px-4 pb-[max(28px,env(safe-area-inset-bottom))]`.
  - Lists (e.g. the jam list's countries): 85% of the screen, a fixed height so a search narrowing the list doesn't drop the field under the keyboard; the list scrolls inside; a counter may sit beside the title, and the footer may hold its own buttons.
  - Forms (e.g. edit): `top-10`, three parts: header (title + close), a body that scrolls, and a footer that sticks (`border-t`, ghost **Cancel** `flex-1` + primary **Save** `flex-[2]`).
- **≥ lg, centered dialog:**
  - `fixed left-1/2 -translate-x-1/2 top-[12vh] rounded-lg border border-border-strong bg-surface-raised shadow-lg p-6`.
  - Width: `w-[480px]` for short dialogs, `w-[560px]` for forms, max height `80vh` with the body scrolling.
  - Actions sit right-aligned in a row: ghost, then secondary, then primary last.
- **Scrim:** `fixed inset-0 bg-scrim`.
- **Both shapes:**
  - Title `display-md` with `id` used for `aria-labelledby`, plus an icon **Close** button at `top-3 right-3`.
  - `role="dialog" aria-modal="true"`.
  - Focus is trapped inside; it starts on the first field (forms) or the primary action (short dialogs) and returns to the trigger on close.
  - Close with Esc, the scrim (a press and a release both on it: a drag from inside, selecting text, doesn't close), or a swipe down on the sheet. Forms with unsaved edits confirm before closing.

### 4.10 Flag chip

- `inline-flex items-center gap-1.5 h-7 pl-[7px] pr-2.5 rounded-full border border-border bg-bg text-caption font-extrabold tracking-[0.04em]` containing a flag plus the ISO alpha-2 code ("FR").
- Flag images: [`flag-icons`](https://github.com/lipis/flag-icons) 4:3 SVGs at 20×14, `rounded-[3px]`, with a 1px `ring-black/20`. Never use emoji flags, because Windows shows them as letters.
- The flag has `aria-label` set to the country name.
- **Unknown country** (`ZZ`): a Phosphor `Globe` in the flag's place, and no code in the chip.
- Show at most 2 per dancer.
- Not interactive. A flag sits next to a name, never inside an avatar.
- In list rows, use the bare 16×11 flag before the city, with no chip.

### 4.11 Meta tag and role tag

- **Meta tag** (category: "1v1 Bboy", "2v2", "Kids 1v1"): `inline-flex items-center h-6 px-2.5 rounded-full border border-border text-caption font-bold text-muted`. Sentence case and not interactive, which is what distinguishes it from status badges (uppercase).
- **Role tag** (shown only when the dancer isn't competing: "Judge", "DJ", "MC", "Host"): the same shape with `border-accent-text text-accent-text bg-accent/[.14]`. It always follows the category tag.

### 4.12 Link chip

- For crews and other tappable entities: `relative inline-flex items-center h-9 px-3.5 rounded-full border border-border-strong text-body-sm font-bold text-text`.
- The hit area is extended to 44px with `after:absolute after:-inset-1 after:content-['']`.
- Hover: `hover:bg-surface-raised`. Focus: ring.
- Links to the crew page.
- **Dancer chip:** the same chip linking to the dancer page, with the 28px avatar (`size-7 rounded-[8px]`, §4.16) at `pl-1 gap-2`. Used for every competitor and lineup member on a jam page. For the jam's organiser it ends with a 28px "Remove …" icon button.
  - A battle's entries and each lineup group are one **wrapping row** of chips (`flex flex-wrap gap-2`), never a chip per full-width row. A team shows its name, then its members' chips.
  - A podium place (1st–3rd, §4.13) sits inside the chip after the name, as the result badge at `h-6 px-2`.
  - A deleted dancer keeps their place on the jam page: the same chip without the link or the hover, since the page is gone.
- **Add chip** (organiser only): the same shape with `border-dashed`, a `Plus` 16 and a label ("Add a dancer", "Add a judge"…).

### 4.13 Result badge

- Base: `inline-flex items-center justify-center min-w-[60px] h-7 px-2.5 rounded-full text-caption font-extrabold shrink-0`. It sits right-aligned in a past-jam row.
  - **1st / 2nd / 3rd:** `bg-primary text-on-primary`
  - **Top 8 / Top 16:** `border-[1.5px] border-primary-text text-primary-text`
  - **Prelims:** `border border-border text-muted`
- If the result is unknown, show nothing (no "—").
- Labels are fixed strings, localised: 1st, 2nd, 3rd, Top 8, Top 16, Prelims. Never show win/loss, scores or points.

### 4.14 Jam list row + year label

- **Row** (`<a>`, the whole row is tappable): `flex items-center gap-3.5 -mx-3 px-3 py-3 min-h-[76px] border-b border-border`, hover `bg-surface`; the 12px inset gives the hover fill room around the date block and the trailing item while the text stays in line with the page. Left to right:
  1. **Date block:** `w-[52px] h-14 rounded-md border border-border bg-surface flex flex-col items-center justify-center`. The day is in Unbounded 800 18/22; the short month is in `text-[11px] font-extrabold uppercase tracking-[0.06em] text-primary-text`.
  2. **Body** (`flex-1 min-w-0 flex flex-col gap-1`): the jam name in `text-body font-extrabold truncate`; flag and city in `text-[13px] leading-[18px] text-muted`; then the meta tag and an optional role tag.
  3. **Per battle** (Nov 2026: one row per jam, a line per battle or role): the battle tag, the role tag, then the result badge and the **▶ Video** pill (§4.37) once there are any, live jams included.
- **Order:** upcoming rows are soonest first; past rows are most recent first.
- **Year label:** `sticky top-0 z-[2] bg-bg flex items-center gap-3 pt-3 pb-2`, with the year in `font-display text-display-xs` followed by a 1px `bg-border` line that fills the rest of the width.
  - On the page, use `top-14` on mobile and `lg:top-16` so it sits under the header.
- **Paging:** show 10 rows, then a full-width secondary **Show more (n)** that loads 20 more.

### 4.15 Stats strip

- `grid grid-cols-4 gap-px bg-border border border-border rounded-lg overflow-hidden`.
- Each cell: `bg-surface py-3 px-1.5 flex flex-col items-center`, with the number in `font-display text-stat` and the label in `text-caption text-muted`. Labels are singular or plural to match the number.
- At ≥ lg in the left column, use `grid-cols-2`.
- Remove the strip entirely when every value is 0. Never show "0 · 0 · 0 · 0".
- Allowed stats only: jams, countries, years active, podiums.

### 4.16 Avatar + verified tick

- **Avatar:** `size-24 rounded-[28px] overflow-hidden border border-border` (`size-28 rounded-[32px]` in the ≥ lg left column, `size-[72px] rounded-[22px]` in forms, `size-[52px] rounded-[16px]` in person rows). It's a rounded square, so it never reads as a map marker or a social profile bubble.
  - **Generated (default): pixel 2D-HD bust.** Pixel art with modern lighting on top. See the "Pixel avatar" artboard. The app draws it in `features/dancers/avatar.ts`, held pixel for pixel to the reference generator's golden avatars.
    - **Sprite:** a 32×32 grid rendered as SVG with `shape-rendering="crispEdges"`, or a PNG at 8× with `image-rendering: pixelated`. Never smooth the scaling.
    - **Drawing rules:**
      - A 1px ink (`#0B0D14`) outline around the silhouette.
      - Skin features (nose, mouth, chin line, ears) drawn with a darker skin tone, not black.
      - Cel shading with 2 tones per material, lit from the top-left. Hair gets a 1px diagonal highlight streak.
      - Anime eyes: a 4px lash line, 2×2 iris with a white catch-light, angled brows.
      - A 1px rim light in the backdrop's light tint on the right silhouette edge.
    - **HD layer**, on top of the pixels:
      - Soft radial glow from the top-left, white at 22% opacity.
      - Bottom vignette, black at 35% opacity.
      - This and the builder's stage (§4.44) are the only places gradients are allowed in the product, with the two landing exceptions of §9.
    - **Parts** (Nov 2026 rework; each a slot of the stored spec, the first value its default):
      - **Skin:** light, tan, medium, deep.
      - **Hair (18):** spiky · manga spikes · side sweep · buzz · mohawk · flat top · afro · locs · top bun · long · bangs · bob · ponytail · high ponytail · twin tails · braids · puffs · space buns.
      - **Hair colour:** black, brown, bleached, red, pink, blue, violet.
      - **Headwear:** none · headband · bandana · bucket hat · hood up · cap · beanie. A slot of its own: a cap or a beanie takes the hair's place (the cap worn backwards over long hair).
      - **Accent:** white, red, blue, violet, black. Colours the headwear, mask, face paint, trims, hair ties and beads.
      - **Brows:** calm, fierce. **Mouth:** smirk, grin.
      - **Face:** none · shades · plaster · scar · mask · face paint.
      - **Outfit:** hoodie · track jacket · tank top · jersey · bomber, in ink, white, blue, violet or red.
      - **Extras:** none, headphones, chain.
      - **Details** (optional, combinable): lash flicks · lip tint `#B4475F` · hoop earrings (silver).
      - **Stage:** Klein, violet, ink, night, crimson or white, with one effect drawn under the sprite: pixel "record" rings · speed lines · halftone · aura · city (its lighter pixels at 55% opacity).
    - **Seeding:** parts are seeded from the dancer id, so the avatar is stable. Anyone who can edit the dancer can change the parts in the avatar builder (§4.44; skin tone especially should never stay a random guess once someone cares).
      - No part is tied to a gender, and the schema has no gender field.
      - The seed picks evenly across the 13 looks there were before the rework (ten hair styles, and a cap, a beanie or a backwards cap worn in the hoodie's colour), so no avatar changed when the new parts arrived, and turns each detail on with a 1-in-3 chance. The new parts are only ever chosen.
      - A dancer the curated data (`data/dancers.toml`) names as a bgirl gets a long or tied-up style with lash flicks (lip tint 1 in 2, hoops 1 in 3); one it names as a bboy gets a short or covered style without details. It is stored as an ordinary choice, so it can be changed like any other; entering a battle never changes a look.
    - Reference implementation: `milestones/avatar-rework/avatar-generator.py` (`make()`), with its golden avatars in `avatar-fixtures.json` and the twelve fighter presets in `fighter-presets.json`.
    - Never draw a flag, text, logo, or any existing character into the sprite.
  - **Photo (verified owners only):** `object-cover`, same mask.
  - `alt` is the dancer name.
- **Verified tick:** a 24px seal in `primary` with a white check, `role="img" aria-label="Verified"`, placed right after the name. It's the only mark allowed; there is no "pro", rank or popularity marker.

### 4.17 Identity card (the share unit)

- `relative overflow-hidden rounded-[28px] border border-border bg-surface p-5 flex flex-col gap-3`, with one `.rings` (300px) bleeding off the top-right.
- Contents, top to bottom:
  1. avatar; on a dancer page, the **Edit avatar** button for whoever may edit it (below)
  2. name `font-display text-display-lg` + tick + flag chips + the city, when set (`MapPin` 16 + `text-body-sm font-bold text-muted`), to the right of the flags (`flex flex-wrap items-center gap-2`; chips and city wrap under long names)
  3. titles, when the dancer has said (M25): `label uppercase text-primary-text`, joined with " · " ("BGIRL · DJ"); nothing when none are set, never a guess
  4. aliases `text-body-sm font-semibold text-muted` ("aka …", joined with " · ")
  5. Instagram handle: Phosphor `InstagramLogo` 20 + `@handle` in `text-body font-extrabold text-text`, 44px min height. It opens `https://instagram.com/<handle>`, which the OS hands to the app. A dancer who hid it shows none; they (and the team) still see it, with `EyeSlash` 14 + "Hidden: only you and the BreakingJam team see it." in `text-caption text-muted` under it.
- **Edit avatar** *(Nov 2026)*: on a dancer page, whoever sees **Edit profile** gets the avatar as one `<button type="button">` named "Edit avatar", which opens the avatar builder (§4.44) directly, not the edit sheet.
  - Badge: a 36px `rounded-full bg-primary` circle with a 16px `PencilSimple` in `text-on-primary`, `border-[3px] border-surface shadow-sm`, hanging 8px off the avatar's bottom-right corner (`absolute -right-2 -bottom-2`). Decoration inside the button, not a second one; the same size at every width.
  - While the builder's code loads, the badge's pencil is a spinning `CircleNotch` (touch screens have no cursor to show the wait).
  - Hover (pointers that can hover) and keyboard focus: a `rgb(11 13 20 / 0.62)` overlay on the avatar, with a 20px pencil over "Edit avatar" in 13px/800 `text-on-primary`; focus also shows the §8 ring, following the avatar's corners. Touch screens get no overlay: the badge is the affordance.
  - Everyone else sees the plain avatar: no badge, no pointer, not focusable. The badge is absolutely placed, so the card lays out the same with and without it.
- It has to look complete when cropped on its own (screenshots). Nothing inside it depends on the page around it.
- The **OG image** for a dancer page would render this same card at 1200×630 *(not built: only jams have a share image)*.

### 4.18 Pending pill

- `inline-flex items-center gap-2.5 h-11 pl-4 pr-1.5 rounded-full border-[1.5px] border-dashed border-accent-text text-accent-text bg-accent/10 text-body-sm font-extrabold`.
- Contents: `Clock` icon, "Verification pending", then the code inside a nested pill (`h-8 px-3 rounded-full bg-bg text-text font-mono font-bold tracking-[0.08em]`).
- It's a `<button>` that opens the verify modal again, with the same code (a modal closed by Esc or a tap outside comes back from here).
- Below it: `text-caption text-muted` "We check by hand, usually within a day."

### 4.19 Code display

- `flex flex-col items-center gap-1.5 p-[18px] rounded-lg border-[1.5px] border-dashed border-border-strong bg-bg`.
- Contents: a caption ("Your code"), then the code in `font-mono text-code-xl`.
- Codes use the format `BJ-` + 4 characters from `23456789ABCDEFGHJKMNPQRSTUVWXYZ` (no 0/O/1/I/L), and are selectable.

### 4.20 Form extras

- **Chip input** (aliases):
  - Container: the input shell with `min-h-12 h-auto flex-wrap gap-1.5 p-2`.
  - Chips: `h-8 pl-3 pr-1 rounded-full bg-surface-raised border border-border text-body-sm font-bold`, each with a 28px icon button labelled "Remove …".
  - Enter or comma adds an alias; Backspace on an empty input removes the last chip. Max 5 aliases.
  - Helper text: "Enter or comma adds an alias."
- **Prefixed input** (Instagram): the input shell with a leading `@` in `text-muted font-bold`. Strip a pasted `@` or full URL down to the handle.
- **Textarea** (bio): the input shell with `min-h-24 py-3 resize-none`, and a right-aligned `caption` counter "n / 160" that turns `text-danger` past the limit.
- **Optional label:** append "optional" in `normal-case tracking-normal font-semibold text-muted` to the field label. Never mark required fields with an asterisk.

### 4.21 Inline notice

- `flex gap-2.5 items-start rounded-md bg-surface-raised px-3.5 py-3 text-[13px] leading-[18px] text-muted`, with an 18px `Info` icon.
- Use it for one-line context inside forms and dialogs: "Edits by the community are logged." and "Someone else has already asked to verify this profile…".
- It's not an alert, so it has no colour fill. The icon takes `accent-text` only when the notice changes what the user should do.

### 4.22 Empty state, inline (lists)

- For an empty section inside a page: `rounded-lg border border-dashed border-border-strong px-[18px] py-4 text-body-sm text-muted`.
- One sentence, no icon, no illustration, no button.
- Copy: "No upcoming jams." · "No past jams on record yet — organisers add results after the jam."
- The illustrated empty state (4.7) stays for whole-screen emptiness (map, organiser dashboard).

### 4.23 Add-field affordance

- For an optional field the viewer could fill in, e.g. "Add Instagram": `inline-flex items-center gap-2 min-h-11 text-body-sm font-bold text-muted`, with a `Plus` icon and the label underlined by a `1.5px dashed border-strong`.
- It opens the edit sheet focused on that field.
- Show it only to logged-in users. Visitors see nothing in that spot.

### 4.24 Generated flyer

Every jam gets a 4:5 poster built from its own data: the palette's background with a soft HD glow, and the jam's details set in type. No pixel art (decided after M15); the share image keeps the pixel rings and floor, without a dancer. It's used wherever a flyer appears: the jam page hero, cards, popup and list thumbnails, and the share image. An uploaded flyer (§4.28) replaces it, and the generated one stays as the fallback and the OG image. See the "Generated flyer" artboard; `generated-flyer-reference.py` is a reference implementation that outputs SVG.

- **Inputs:** name, date (weekday, day, month), start time, city, country code, categories. Nothing else.
- **Rendering:** a single SVG with `viewBox="0 0 400 500"`, `preserveAspectRatio="xMidYMid slice"` and `shape-rendering="crispEdges"`. It scales to any size.
  - Render it server-side (Rust: build the SVG string; `resvg` for PNG/OG).
  - Text is real `<text>` in Unbounded and Manrope; embed the fonts when rasterising.
  - Accessibility: `role="img"` with `aria-label="Generated flyer: <name>, <date>, <city>"`.
- **Seed:** `h = sha1(jam.id)`.
  - Palette = `["klein","violet","ink"][h % 3]`.
  - Stable forever, with no randomness at render time.
- **Palettes** (theme-independent, the same in dark and light UI; rings and floor colour the share image only):

| | bg | rings | text | sub | floor |
|---|---|---|---|---|---|
| klein | `#002FA7` | `#1440BE` | `#FFFFFF` | `#C7D4FF` | `#5F80E6` |
| violet | `#6D3AF5` | `#7C4FFF` | `#FFFFFF` | `#E6DDFF` | `#A88CFF` |
| ink | `#0B0D14` | `#182038` | `#F3F5FA` | `#8FAAFF` | `#2A3A72` |

- **Layers, back to front** (400×500 units):
  1. Background fill.
  2. **HD layer:**
     - Radial glow at (25%, 20%): white from 16% to 0%.
     - Bottom vignette from 55% down: black from 0% to 45%.
  3. **Type:**
     - Weekday in Manrope 800 16, tracking 2, colour `sub`, at (28, 54).
     - Day in Unbounded 800 72 at (24, 124).
     - Month in Unbounded 800 28 at (28, 160).
     - Time in Manrope 700 15, `sub`, at (28, 188).
     - "BREAKINGJAM" in Manrope 800 11, tracking 2, right-aligned at (372, 46).
     - **Name:** Unbounded 800, line height 1.08, last baseline at y = 420.
     - City and country in Manrope 800 17 at y = 452.
     - Categories, uppercase, in Manrope 700 12, tracking 1.4, `sub`, at y = 478.
- **Name fit:**
  - Width 344. Assume an average glyph width of 0.8em for Unbounded.
  - Try 46, then 40, then 34 px over at most 3 lines, then 28 and 24 px over at most 4 lines.
  - The block must stay in the lower part, below y = 282 (at most 126 units from the first cap height to the last baseline).
  - If the last line is ≤ 3 characters, pull the previous word down.
  - Use an ellipsis only when 4 lines at 24 px still overflow.
- **Compact** (any render ≤ 120px wide): background, weekday, day and month only. No name, city or categories, and `aria-hidden` (the row next to it carries the text).
- **Cancelled:** a band rotated −12° across the centre in `#D8354A`, with "CANCELLED" in Unbounded 800 30 white. Other statuses don't touch the flyer.
- **Share image:** the same seed and palette in 1200×630, with the pixel rings and floor the flyer doesn't have.
  - **Pixel record rings:** 12-unit cells whose centre lies within 6 units of the radii 90, 150, 210, 270, 330 and 390 around (940, 260).
  - **Floor:** dashes 12×6 every 24 units at y = 520.
  - Bottom vignette from 60% down: black from 0% to 40%.
  - Text sits on the left: date line, name at 84 → 50 px over ≤ 3 lines, city, then categories + "BREAKINGJAM.COM".
- **On the jam page:** the flyer is the hero exactly as an uploaded flyer is (mobile full-bleed 375×469; desktop left column, `rounded-lg`). The `<h1>` and fact rows stay below it, so the layout is the same with either.

### 4.25 Person list row ("Dancers")

- **Page** `/dancers`: the `max-w-prose` column, the `font-display` H1 "Dancers", then a search field (label "Name, alias or @handle", hint "Bboys, bgirls, DJs, MCs, judges.").
  - Typing searches after a 250 ms pause and keeps `?q=` in the URL, so back and shared links return to the same results.
  - A blank search lists everyone, notable dancers first.
- **Row** (`<a>` to the dancer page, the whole row tappable): the jam row's shape (§4.14), `flex items-center gap-3.5 py-3 min-h-[76px] border-b border-border`:
  1. The avatar at `size-[52px] rounded-[16px]` (§4.16), decorative here (`aria-hidden`).
  2. Body: the name in `text-body font-extrabold truncate` with the verified tick after it; then the bare flags (up to 2), the city and the crews (`City · Crew, Crew`) in `text-[13px] leading-[18px] text-muted`.
- **Paging:** 20 rows, then a full-width secondary **Show more** for the next 20.
- **No match:** the inline empty state (§4.22), "No one matches “…”."

### 4.26 Hero search

- **Desktop:** `flex items-center gap-2.5 h-[60px] pl-5 pr-1.5 rounded-full border border-border-strong bg-surface shadow-lg`.
  - `MagnifyingGlass` 20 in muted.
  - Input in `text-body`, with a muted placeholder.
  - An inline primary sm button at the end.
- **Mobile:** `h-14`, with no inline button; the CTAs sit below.
- **Hero search (landing):** the same pill, bigger, centred in the hero (§6).
  - **Desktop:** `max-w-[760px] h-[72px] pl-6 pr-[7px] gap-3.5`, `MagnifyingGlass` 24, input at 20px.
  - **Mobile:** full width, `h-[60px]`, input at 16px.
  - **Submit:** the round J Bounce logo (`favicon.svg`) as the button, 58px on desktop and 50px on mobile, `aria-label="Search"`. Hover scales it to 1.04; focus gets the standard ring.
  - **Placeholder:** "Jam, city, battle, bgirl, bboy, DJ…" on desktop, "Jam, city, battle, dancer…" on mobile.
- **Behaviour:**
  - The landing search submits to `/search?q=`, which lists matching jams and people (§6).
  - No typeahead yet.

### 4.27 Map preview

*Not on the landing: a map card was tried in landing v4 and left out, as too much for the hero. Kept as the spec for a future map teaser.*

- **Container:** `relative rounded-[28px] border border-border overflow-hidden bg-surface-raised`; the whole card one link to `/map?fit=<its bounds>`. The map page's MapLibre style, not interactive, decorative, loaded lazily over a placeholder of its size.
- **Overlays:** top-left chip `h-9 px-3.5 rounded-full bg-bg border border-border shadow-md text-[13px] font-extrabold` with an 8px `success` dot and "N jams near you"; bottom-right a primary 40px pill **Open the map →**.

### 4.28 Flyer upload and crop *(M19)*

Mockups: the "Flyer Upload" canvas (mobile sheet, desktop dialog, field states; https://claude.ai/artifact/26hnHfNDk6NGqUF2aMkB3i).

- **Field:** its own "Flyer" section in the jam editor, after Details.
  - **Empty:** a dashed drop target, `rounded-md border-2 border-dashed border-border-strong bg-surface px-4 py-6`, centred. Inside: `UploadSimple` 28 in `primary-text`, "Upload a flyer" in `body` bold, and "PNG or JPEG, up to 20 MB. Portrait 4:5 fits best." in `caption muted`.
    - It is a button that opens the file picker (the file input itself stays hidden), and it also takes a dropped file.
    - Under it: "Until you add one, the jam uses a flyer made from its details."
  - **Uploaded:** the card-size image at 120×150 `rounded-md border border-border`. Beside it, a secondary sm **Replace flyer** (`UploadSimple`) and a ghost sm **Remove flyer** (`Trash`). Under it: "Shown on the jam page, cards and the map. Remove it to go back to the generated flyer."
  - **Error:** the drop target's border turns `danger`, and the field error of §4.2 replaces the helper: not a PNG or JPEG, over 20 MB, under 540 × 675 px, or unreadable.
- **On the jam page**, for whoever may edit the jam (its organiser, the BreakingJam team, admins): right under the flyer, a secondary sm **Upload a flyer**, or **Replace flyer** and a ghost sm **Remove flyer** once there is one. They open the same picker and crop dialog as the editor, and a file problem shows under them as the field error. Below lg the row takes the content's side padding, as the flyer is full-bleed.
- **Crop dialog:** §4.9 in its `form` shape (a sheet below lg, a 560px dialog from lg), titled "Crop your flyer". In order:
  1. **Crop area:** full-bleed in the sheet, `h-[382px] bg-bg`. The image sits under a fixed 280×350 frame with a 2px `text` border, and the `scrim` covers what's outside the frame.
     - Drag to move, pinch to zoom. Arrow keys move the image 16px, `+` and `-` zoom. The cursor is `grab`, `grabbing` while dragging.
  2. **Zoom row:** `Minus` and `Plus` icon buttons around a range slider (`accent-primary`), then a ghost sm **Reset** (`ArrowCounterClockwise`).
     - Zoom 1 is the largest 4:5 crop. Zoom stops where the crop holds 540 image pixels (the card image), or at 4×.
     - Under the row: "Drag to move. Pinch or slide to zoom." in `caption muted`.
  3. **Soft warning:** an actionable inline notice (§4.21) when the crop is under 900 px wide: "This crop is N px wide, so it will look soft. Zoom out, or pick a bigger image: 1080 × 1350 is ideal."
  4. **"On cards and lists":** the crop at 96×120, and a row card (§4.3) with the crop at 64×80 beside the jam's date, name and city.
  5. **Footer:** ghost **Cancel**, primary **Use this flyer** (loading while it uploads). On success the dialog closes, with the toast "Flyer updated."
- **Showing it:** an uploaded flyer takes the generated one's place everywhere, with the same shell (`aspect-[4/5] overflow-hidden`, `object-cover`). The jam page uses the 1080×1350 image; cards, rows and popups use the 540×675 one. Its alt text is "Flyer of <name>", empty on compact thumbnails, as they sit next to the name.

### 4.29 Loading placeholders

- **Never a full-page spinner.** What needs no data shows at once: the header, the landing's hero and search, page and section titles, filters.
- **Placeholders take the final shape** of what is loading, so nothing moves when it arrives:
  - Blocks are `rounded-md bg-surface-raised` with `motion-safe:animate-pulse`, sized like the lines, flyers, avatars and cards they stand for. Rounded-full for pills and buttons.
  - **Lists:** row placeholders (the 52px lead and two lines of §4.14 and §4.25), or card placeholders (§4.3), 2–6 of them.
  - **Pages that need one request first** show their skeleton: the jam page (back bar, 4:5 flyer, badge, title, facts), dancer and organiser pages (identity card, then rows), the jam editor (links, title, fields).
  - **Sections** keep their title and their static parts, e.g. "Next up near you" with its "See all on the map" link while its cards load.
- **Accessibility:** each loading region is `aria-busy` with one visually hidden "Loading…"; the shapes are `aria-hidden`.
- **When loading ends:** the content replaces the placeholders, and a section that turns out empty disappears (e.g. Next up with no upcoming jam). On failure the generic error message replaces them, except on the landing, whose sections disappear. A failed refetch never hides content already shown.
- **Radius:** a placeholder has no default radius; each one sets its own, like the element it stands for.

### 4.30 Countdown chip

- Next to the status badge on the jam page: "In 9 days", "Tomorrow", "Today", "Live now". On the landing's Next up cards (§4.3) it also counts in weeks: "In 3 weeks" from 21 days, rounded down.
- `inline-flex h-6 items-center rounded-full border border-primary-text/50 bg-primary/[.12] px-2.5 text-caption font-extrabold text-primary-text uppercase`.
- Counted in the jam's own timezone. **Live now** once its first battle has started, or from its second day when no start is announced. Hidden once the jam is over or cancelled.
- On landing cards, from the visitor's own date: Live now (the jam's days have begun), Today, Tomorrow, In N days (2–20), In N weeks.

### 4.31 "Who's in" card

- Under the meta lines: `flex items-center gap-3 rounded-lg border border-border bg-surface p-3`, the whole card a link down to Battles (to Lineup when only the lineup is known).
- A stack of the first 6 avatars, 36px rounded squares (`size-9 rounded-[10px]`) overlapping by 10px, each with a 2px `bg` ring.
- Then "10 dancers in" in bold (each competitor once, withdrawn entries left out) and "2 judges · DJ Krate" in muted (one DJ or MC is named, several are counted), then an `ArrowRight`.
- Hidden when nobody is listed.

### 4.32 Action bar and action card

- **Action bar** (< lg): along the bottom while the jam is on screen, `bg-bg border-t shadow-lg px-4 pt-3 pb-[max(28px,env(safe-area-inset-bottom))]`. A secondary icon **Share** (`size-12`, named "Share") and the primary action (`flex-1`), which trims its label with "…" rather than run past a 320px screen: French and German labels don't fit beside a Share label. A jam with no primary action (cancelled) has no action bar: Share alone would repeat the top bar's. It is `sticky`, not `fixed`, so it stops before the footer instead of covering it.
- **Action card** (≥ lg, under the flyer): `bg-surface border rounded-lg p-5 gap-3`: the primary action, a secondary **Share this jam**, and a caption.
- **The primary action, by the jam's state:**

| State | Primary action | Caption |
|---|---|---|
| Registration open (a registration link) | **Register to battle** ↗ | Registration is open |
| Announced without a registration link | **Add to calendar** | — |
| Registration closed | **Add to calendar** | Registration is closed |
| Over (its days are past; M26) | **See results** (to Battles) | — |
| Cancelled | none, Share only | This jam is called off. |

- **Add to calendar** opens the API's `.ics` (`GET /api/events/{slug}/calendar.ics`): one all-day event over the jam's days, at its venue, with the page's link.

### 4.33 "Near <Place>" card *(M22)*

When a search names a city (GeoNames, §6 Search), the closest upcoming jams to it, even where no jam is registered.

- **Shell:** `max-w-prose overflow-hidden rounded-lg border border-border bg-surface`, at the top of the results.
- **Header** (`p-4`):
  - `MapPin` 20 in `accent-text`, "Near <Place>" in `display-sm`, then the country's flag chip (§4.10).
  - Under it, when no upcoming jam is in that city (by its name, or within 15 km): "No jam in <Place> yet. Here are the closest." in `body-sm muted`.
- **Mini map:** static and not interactive, the map page's style, 150px tall (200px from lg), between `border-y`.
  - The place is a violet ring: a 3px `accent` ring on `bg` with an `accent` dot, in a soft `accent/25` halo. The listed jams are the map's upcoming markers (§7).
  - Framed so the place and the listed jams all show.
- **Rows:** the 3 nearest upcoming jams by great-circle distance, within 500 km, nearest first, each separated by `border-b`. The whole row links to the jam:
  - the compact flyer, 52×65, `rounded-[10px]`;
  - the date (`label`, `primary-text`), the name (`font-extrabold`), the flag and city (muted);
  - on the right, the distance pill: `h-7 px-2.5 rounded-full bg-surface-raised text-[13px] font-extrabold`, "100 km", rounded to the kilometre.
- **Footer** (`p-4`): a full-width primary **Open the map around <Place>** with a `MapPin`, to `/map?lat=…&lng=…&fit=west,south,east,north`, the box around the place and those jams.
- **No upcoming jam within 500 km:** the header (without the "closest" line), the map with only the place, the inline empty state (§4.22) "No upcoming jams within 500 km of <Place>.", then the same map button. Nothing else.

### 4.34 Account menu *(M23)*

What the avatar button opens, logged in (§4.6). One `role="menu"` named "Account", whose items are `menuitem`s.

- **Dropdown (≥ xl):** anchored to the avatar button's right edge, 8px below it; `w-80 p-2 rounded-[20px] bg-surface-raised border border-border-strong shadow-lg`.
- **Top sheet (< xl):** hangs from the header's bottom edge, full width, `rounded-b-[28px] bg-surface-raised shadow-lg p-4`, scrolling when taller than the screen, over a `bg-scrim` on the page below. The page doesn't scroll while it is open.
- **Items, in order** (the sheet adds what the bar holds on desktop):
  1. **Profile block** → the account's page (`/dancers/<id>`): 52px avatar, the name in `display-sm` with the verified tick when an approved claim linked it, then in `primary-text` "View my page", or "Not verified yet · Verify it" for a page the account made that waits for its claim (M25; the page has "This is me"), a `CaretRight`. `p-3 rounded-[14px]`, hover and focus `bg-surface`.
  2. *Sheet only:* **Map** (`MapPin`), **Jams** (`MagnifyingGlass`), **Dancers** (`User`), then a separator when My jams follows.
  3. **My jams** (`Ticket`) → `/org/jams`, with "N drafts" when there are drafts. Only for accounts that have registered a jam (the first one makes the account an organiser), the team and admins: a dancer sees their page, the theme and Log out.
  4. **Admin** (`ShieldCheck`) → `/admin`, **admins and the super admin only**, with "N to review" (jams in review plus pending dancer and organiser claims).
  5. Separator, then **Account** (`GearSix`) → `/account`.
  6. Separator, then **Theme**: a `label` "Theme" (muted, upper case) over a three-way segmented control, **Light** (`Sun`) / **Dark** (`Moon`) / **Auto** (`Monitor`), full width: `rounded-full border border-border bg-surface p-1`, options `h-11 rounded-full`, the chosen one `bg-surface-raised border border-border-strong`, the others muted. It is the site's only theme switch.
  7. Separator, then **Log out** (`SignOut`), in muted text, without confirmation.
  8. *Sheet only:* a full-width primary lg **Register a jam**.
- **Items:** `h-11 px-3 rounded-xl gap-3`, a 20px icon, `font-bold`; hover and focus `bg-surface`. Separators: `h-px bg-border` inset 12px.
- **Badges:** at the item's right end, `h-6 px-2 rounded-full text-caption font-extrabold`. Drafts: muted (`border border-border bg-surface text-muted`); to review: `bg-primary text-on-primary`. Hidden at 0. Each opening fetches the counts again.
- **No page of its own:** in place of the profile block, a dashed card, `border-2 border-dashed border-border-strong rounded-[20px] p-4`: a `User` square, "Are you on BreakingJam?" (`font-extrabold`) over "Find your page, or make it." (muted), then a full-width secondary sm **Find my page** with `MagnifyingGlass`, to the welcome step (§4.36) and back to the page it was opened on.
- **Theme:** the choice is kept on the device (`bj.theme`) and set as `data-theme` on `<html>` before the app renders; **Auto** removes it, so the OS setting applies (§2). The maps follow it.
- **Keyboard and screen readers:** the trigger has `aria-haspopup="menu"`, `aria-expanded` and `aria-controls`. Opening focuses the first item; Up and Down move through every item, the three theme options included (Home, End too); Enter or Space picks; Esc, a click outside, the scrim or the trigger close it, and closing gives focus back to the trigger; Tab leaves. A `radiogroup` can't sit inside a `menu`, so the theme options are `menuitemradio`s with `aria-checked` in a `group` named "Theme". Every target is at least 44px.

---

### 4.35 Editor blocks *(M24)*

The jam page in edit mode is made of blocks, one per part of the page (Venue, Battles, Lineup, About, Links; Dates opens from the date chips).

- **Empty:** `flex items-center gap-4 rounded-lg border border-dashed border-border-strong p-4`: a 44px round icon (`border bg-surface text-primary-text`), the title in `body font-extrabold` with a `REQUIRED` chip (`bg-accent/[.14] text-accent-text caption uppercase`) where publishing needs it, a `body-sm muted` hint, and a primary sm **+ Add**. Visitors never see an empty block.
- **Open:** `rounded-lg border-2 border-primary bg-surface p-4 lg:p-5`, the title as `display-sm` with its icon, the fields (§4.2) at `gap-5`, then a secondary **Done** (full width on phones).
- **Filled, closed:** the empty shell with a solid dashed border, the summary in `body` (first line bold, the rest muted) and a ghost sm **Edit** with a pencil.
- **Title:** the `<h1>` in a dashed `rounded-lg` outline; an **Edit** pill (`h-8 rounded-full bg-text text-bg caption`) sits over its top-right corner, always on phones, on hover or focus from lg. Editing swaps it for an input in the same type.
- **Date chips:** `h-9 rounded-full border border-border-strong body-sm font-bold`; chips that add something ("+ Last day", "+ Times") are dashed and muted.
- **Editor bar:** under the header, `sticky border-b bg-surface py-2.5`: the status badge (§4.5), "Editing" from sm, the save state (`Check` success "Saved" · spinning `CircleNotch` "Saving…" · `WarningCircle` danger "Not saved" with an underlined **Fix**, or **Retry** when no field is at fault), then a secondary sm **Preview** and, from lg, the primary sm **Publish**.
- **A refused field:** its block stays open with the error under the field, even after **Done**, and the bar's **Fix** scrolls to it. The other blocks keep saving meanwhile.
- **Publish checklist:** a card (§4.32 shape) titled "Ready to send for review?" ("Ready to publish?" for the team, who publish directly) with "n of 5", a 6px progress bar (`bg-border`, fill `bg-success`), the five lines (Name, Dates, City and map pin, At least one battle, Instagram or contact email, the last leading to the Links block, whose Instagram field says "Instagram or contact email: one is needed to publish, so the BreakingJam team can reach you.") with `CheckCircle` (filled, success) or `Circle` (border-strong) and an **Add ›** link for what is missing, the primary **Send for review** (the team's **Publish**; disabled while something is missing, "Send for review · 2 left"), and the caption "A BreakingJam admin checks it before it goes on the map. Until then only you can see this page." On phones it is a sticky bottom bar (progress + "n of 5 to publish" + the button) whose button opens the same list, with the same caption, as a sheet titled "Almost there".
- **Venue block, open:** a `label` "Find the place" over a search field (the input shell with a `MagnifyingGlass` at `left-3.5`, placeholder "Venue, address or city"). Suggestions drop below it as a list (`rounded-lg border bg-surface-raised p-1`): rows of a muted `MapPin`, the place in `body font-bold` and its address in `body-sm muted`; the arrow keys move, Enter picks, Esc closes. Then the Venue and Address fields, the pin map (256px, `rounded-md`) with a hint pill at its bottom-left ("Tap the map to drop the pin" · "Drag the pin to the exact door"), and the place: a chip with the flag and "Zürich, Switzerland", the caption "Filled from the address" and a ghost **Edit**, or the City and Country fields while either is blank. The attribution line closes the block.
- **Battle sheet:** the `form` dialog (§4.9), titled "Add a battle" or "Edit battle".
  - **Chips:** two rows, Category and Format, each a `label` over a wrapping row (`flex flex-wrap gap-2`). A chip is `h-11 px-4 rounded-full border border-border-strong bg-surface body-sm font-semibold` with `aria-pressed`. Lit, it is `bg-primary text-on-primary border-primary`, so a form choice never reads as a map filter. A lit format chip tapped again goes out; a category always stays.
  - **Below the chips:** Start time and Max dancers side by side, also on phones; a longer jam puts its Day first, and entries of two or more say "Max teams". Then the cash prize: the currency on its own row, with the three amounts beside it from sm once a currency is chosen (under it on phones).
  - **More options:** a `rounded-md border` row, "More options" in `body font-bold` over a `body-sm muted` line: the name that will be saved, in quotes, when there is one, then the battle's summary (as on its card). A `CaretDown` turns when open. It folds out Size, Open to, Age, Bracket and Name.
  - **Who can enter** *(M32)*: last on Details, a radio group (`fieldset`, real radios, so arrows move between them) of three cards, `rounded-lg border p-4`, the checked one `border-primary ring-2 ring-primary/25`, a disabled one at 60%: the mode in bold with a meta tag, a `body-sm muted` line.
    - **By the organiser** ("Default"): "You add the dancers yourself. Dancers reach you through Contact." (teams for team battles).
    - **With approval**: "Verified dancers ask to enter. You see their Instagram, then accept or decline." (teams: "ask with a full team"). A battle without a fixed size can't take requests, which are full teams: disabled, tagged "Needs a size", "Set a team size under More options: a team asks as a full team."; a chip or the size that takes the size away says "Without a team size a team can’t ask: who can enter is back to By the organiser."
    - **Open**: "Verified dancers enter directly, until the battle is full." On a team battle it is disabled, tagged "Solo only": "For solo battles only. A team needs your approval." A chip, or the team size under More options, that makes an open battle a team one saves it as By the organiser, and an actionable notice (§4.21) under the group says "A team can’t enter by itself: who can enter is back to By the organiser." A notice, not a toast: an open `<dialog>` sits in the top layer, over any toast.
  - **The action:** **Add battle** for a new battle, so one tap adds a 1v1 Open; **Save** when editing.
  - **Results step** *(M29)*: an existing battle's sheet opens with a two-way switch over its body, **Details** | **Results** (`grid grid-cols-2 rounded-full border p-1`, the picked half `bg-text text-bg`, `aria-pressed`). It opens on Details in the jam editor and on Results from the jam page once the jam is over. Details keeps its footer **Save**; Results has no footer: it saves as you go.
    1. The save state ("Saved", "Saving…", "Not saved · Retry", as in the editor bar), then **Round** chips (the bracket's rounds from its first, so a Top 16 opens on 8 empty battles, then 3rd place when there are semi-finals), one round at a time, then the hint "Pick who battled whom, then tap the crown of the winner: they move on to the next round by themselves. Every change saves itself."
    2. One card per battle of the round (`rounded-[16px] border p-3`): "BATTLE n" (`label muted`), then for each side a 48px round crown button (pressed: `bg-primary/12 border-primary-text`, filled `Crown`; else outlined, muted) beside a select of the entrants (one already picked in the round is greyed out), then an optional **Video link**.
    3. Crowning a winner fills their side of the next round's battle (battles 1 and 2 feed battle 1, and so on), and a semi-final's loser the small final. Crowning someone else instead puts them there: that battle loses its crown, since they never fought it, and the old winner leaves the rounds after. Each battle keeps its number, even when the ones before it are still empty. A battle just decided without a link takes the video its loser had as an entry (in the finals, the winner's too): that was the video of their last battle.
    4. A video link that isn't YouTube says "Paste a YouTube link: this one isn't saved." under the field; the battle keeps its last saved link meanwhile and the rest saves as usual. Battles with both sides and a winner are saved 800 ms after the last change; closing the sheet sends what is waiting, with "Your last changes weren't saved." when it can't. A refused bracket says "These results don't make a bracket: each entrant battles once a round, and not again once knocked out."
    5. Without a bracket size: "Pick a bracket (Top 8, Top 16…) under Details to enter the battles round by round."; with fewer than two entrants: "Add at least two entrants to this battle first."
- **Flyer pill:** under the flyer, right-aligned (over its top-right it covered the BreakingJam mark), `rounded-full bg-text text-bg p-1 pl-3 caption`: "Generated" (or "Uploaded"), a `bg-bg text-text h-9` **Upload flyer** button, and a remove icon once there is an upload.

---

### 4.36 Welcome step *(M25)*

`/welcome?next=…`, right after sign-up (email or Google), and from the account menu while the account has no page.

- Reading column (`max-w-prose`, `py-10 lg:py-20`, `gap-6`): the `<h1>` "Are you on BreakingJam?" in `display-lg` (`display-xl` from lg), then in `body-lg muted`: "Dancers, DJs, MCs and judges each have a page with their jams. Find yours and tap “This is me” on it to verify it."
- **Search:** a search field labelled "Your stage name", pre-filled with the account's name, hint "Your stage name, an alias or your Instagram handle."; it searches as you type (250 ms). The matches are person rows (§4.25) leading to each page, paged with **Show more**; none: "No page matches “…” yet." (§4.22).
- **Not here yet?** A dashed card (`rounded-lg border border-dashed border-border-strong p-4`): the title in `font-extrabold`, "Make your page now: it shows your jams as they come, and you can verify it." (muted), then a secondary **Create my page**, disabled until a search has run (search before create). It opens the picker's short form (stage name, country, Instagram) in place; creating opens the new page.
- **Skip, I’m just here for the jams:** a ghost button, centred, to `next`.
- An account that has its page goes straight to `next`.

### 4.37 Video pill *(M28)*

The one way to play a battle video: on a dancer page's past rows (§4.14) and in a jam's Battles section (§6), nowhere else (no play icon on upcoming rows, headers or cards).

- `h-8 px-3 rounded-full border border-border bg-surface text-[13px] font-bold`, hover `border-border-strong`: a filled `Play` 14px in `text-primary-text`, then "Video". The hit area grows to 44px (`after:-inset-y-1.5`).
- Named "Watch <what>" (the jam, or the dancer or team). It opens the YouTube player in a modal, from the entry's start time (ARCHITECTURE.md §6 Video embeds); the visitor stays on the page.
- Order: the pill, then the result. No video, no pill.
- *Planned, with match videos:* several videos become "Videos · 3", opening a menu (desktop) or a bottom sheet (phones) that lists each video's title and source. Today an entry has at most one video, so nothing shows more than one.

---

### 4.38 Code entry *(M27)*

The 6-digit codes the API mails (sign-up, log-in to an unconfirmed address, forgotten password). The same frame as Log in and Create an account (reading column, `<h1>` in `display-lg`, `display-xl` from lg, `gap-6`, form errors as an alert above the form), without "Continue with Google". Footer link: **Back to log in**.

- **Check your email** (`/verify-email?next=…`): where **Create account** leads, and **Log in** for an address not confirmed yet (the API has just mailed a new code).
  - In `body muted`: "We sent a 6-digit code to <email>. Enter it here: it works for 15 minutes." After a reload the address is unknown: "Enter your email and the 6-digit code we sent to it."
  - **Email** (pre-filled), then **Code**: one field, `inputMode="numeric"`, `autocomplete="one-time-code"` (phones offer the code from the email), `maxLength` 6, focused when the address is known. Not six boxes: one field pastes and autofills.
  - Primary **Confirm**, full width. It logs in and goes to `next`: the welcome step (§4.36) after sign-up, else the page that asked for the log-in.
  - A wrong, expired or used-up code: "This code is wrong or has expired. Check it, or send a new one." under the field; anything not 6 digits is caught before asking.
  - **Resend:** a ghost sm button, disabled while it counts down the minute the API waits between codes ("Send a new code in 42 s"), then **Send a new code**; once sent, "A new code is on its way." (muted, `aria-live`) and the count starts again. It counts from the start only when sign-up or log-in has just sent a code; opened directly, it sends one at once.
  - **Back to log in** keeps where the visitor was going, without a sign-up's welcome step.
- **Reset your password** (`/forgot-password?next=…`), from **Forgot password?**, a `body-sm` bold link under the log-in password, which brings the email typed so far.
  - First the email: "Enter your account’s email. We’ll send you a code to set a new password." and **Send the code**.
  - Then on the same page: "If <email> has an account, a 6-digit code is on its way. It works for 15 minutes." (the API says the same either way), **Code** as above, **New password** ("At least 8 characters."), primary **Set password and log in**, and the same Resend.

### 4.39 Admin tabs *(M31)*

The admin area (`/admin`): `<h1>` "Admin", then one filter-chip-shaped tab per tool, scrolling sideways on phones: **Overview**, **Jams** and **Claims** (each with the size of its queue in a `bg-primary` count), **Accounts**. Each tab is a section with an `<h2>` in `display-md` and a muted intro.

- **Accounts:** a chip row "Show" (one lit at a time, kept in `?view=`): **Last seen**, **New** (newest confirmed), **Unconfirmed**, **Organisers** (accounts with a jam of their own), **Team**. Under it a search field, "Search by email" (kept in `?q=`, searched as typing pauses). Then a paged list of cards (`rounded-lg border bg-surface p-4`):
  - the email as a bold `mailto:` link that wraps anywhere, with a meta tag for the role when it isn't a plain account (Organiser, Seed admin, Admin, Super admin);
  - in `body-sm`: "Display name: <name>", then "Dancer page: <stage name>" with the name as a bold link to the page ("Dancer page (not verified):" while its claim waits), or a muted "no dancer page";
  - in `body-sm` muted: "signed up …", "confirmed …" or "email not confirmed", "last seen …" or "never seen", as date and time in the reader's timezone;
  - "2 public jams · 1 not public yet" when it has jams of its own;
  - a primary sm **Set team role**, only when the viewer may change it (the API's `team_roles`): never on the viewer's own card or one above them. It opens a short dialog, "Team role of <email>": a select of the roles allowed (**Not on the team**, **Seed admin**, **Admin**), a muted line saying what the chosen one does (taking someone off the team says their team jams pass to you), and **Save**, disabled until the choice changes. A toast confirms: "<email>: Seed admin."
- **History**, under the queues of **Jams** and **Claims**: an `<h3>` "History" in `display-sm`, then the decisions, newest first, as lighter rows (`rounded-lg border p-3`, no fill): the jam or page as a bold link, a meta tag (**Approved**, **Sent back**, **Rejected**), then in muted `body-sm` "<date> by <admin email>" and, for a jam, its organiser's email, for a claim who asked. A rejection's note follows in `body-sm`. A claim the site withdrew (its handle changed during review) says so instead of an admin.

### 4.40 Quick filter chip *(landing v5)*

- `h-11 px-4 rounded-full border border-border bg-surface text-[14px] font-bold`, icons 15px in `primary-text`; hover `bg-surface-raised`. Each is a link.
- In a `nav` named "Quick filters", exactly two:
  - **Map** (`MapTrifold`) → `/map`, which opens on the visitor's country without asking for the position.
  - **This weekend in** + flags (`CalendarBlank`; §4.10 flags, each named after its country, so it reads "This weekend in Switzerland") → `/jams?when=weekend&countries=…`. French and German drop the preposition ("Ce week-end" + flags, "Dieses Wochenende" + flags). The countries follow Next up, up to three. Without a shared position, the IP's. With one, the IP's first when its box holds the position (else the position's own, the smallest box holding it, else the IP's), then the countries of upcoming jams within 75 km, nearest first (Mulhouse: France, then Switzerland and Germany when Basel and Freiburg have jams). Until the IP's country is known, the chip holds its place, not a link, with a skeleton flag. Several flags overlap by 6px (10px below 360px). None known: plain **This weekend** → `/jams?when=weekend`.
- Below lg, Map keeps its width and the weekend chip fills the rest of the row; below 400px both tighten (`px-3 gap-1`), and below 360px the weekend chip drops its icon. From lg both keep their width, centred.
- The battle chips (1v1, 2v2, Bgirl, Kids) stay on the map and jam list only.

### 4.41 Dancer and organiser tiles *(landing v5)*

- Two equal tiles side by side at every width, under the quick filters: the column's width with a 10px gap below lg; from lg centred, as wide as the search (760px), 16px gap.
- Each tile is one link: `rounded-[20px]`, white (`on-primary`) text, padding 16/14/14px (22px from lg), a soft shadow in its own colour, hover `brightness-110`, the standard focus ring. Same height; the pills sit on one line at the foot.
- Colours, the same in both themes: dancer `#002FA7`; organiser `linear-gradient(135deg, #4326C9, #6D3AF5)`.
- Inside: a label (11px, 800, caps, `.1em`, white at 85%); a title (`font-display` 800, 17/22, 22/28 from lg); no explaining line; a white pill (36px, 14px 800, `ArrowRight`) in the tile's colour. Below 400px the pill tightens (13px, `px-3`); below 360px it drops the arrow.
- **Dancer**, while the account loads: the tile's colour alone, no link. Logged out: "Dancer?", "Get your page", **Sign up** → `/register`. Logged in with a dancer page: "Dancer", the stage name, **Open** → the page. Without one: "Dancer?", "Get your page", **Search** → `/dancers`.
- **Organiser**, for everyone: "Organiser?" with a white "Free" pill (22px, text `#4326C9`) on the right, "Register a jam", **Start** → `/org/jams/new`.

### 4.42 Stats band *(landing v4)*

- Inside the page width, `pb-18` under it: `rounded-[28px] overflow-hidden text-white`, `linear-gradient(135deg, #002FA7 0%, #2A1FB5 60%, #6D3AF5 100%)` in both themes, faint white rings (`rgba(255,255,255,.08)`) in the top-right corner. `px-12 py-10` on desktop, `px-5 py-6` on mobile.
- Title "BreakingJam so far", `font-display` 22px (18px mobile). Two groups, side by side from lg (`gap-24`), stacked below (`gap-6`):
  - group labels 12px caps, `.1em` tracking, `#C7D4FF`;
  - numbers Unbounded 800, 48px (34px mobile); captions 18px (16px mobile), `#DCE4FF`.
  - **Past:** battles, dancers. **Coming up:** battles, countries, then an arrow; the whole group links to `/map`, its captions underline on hover, and it hides at 0.

### 4.43 Result card *(landing v4)*

- `rounded-[20px] border bg-surface p-4 flex flex-col gap-3.5`, the whole card a link to `/jams/<slug>#battles`.
- **Top row:** the flyer at 52×65 `rounded-[10px]`, then the date `label` in `primary-text`, the name 16px extrabold on one line with an ellipsis, flag + city.
- A hairline, then up to two winner lines: the battle name (12px caps, muted, never cut: one column as wide as the card's longest name, 45% of the row at most, wrapping past it, so the crowns line up), the filled `Crown` 16 in `primary-text` (named "Winner"), the winner's name bold with an ellipsis, then the members' 22px avatars (`rounded-[7px]`, overlapping), each named by `title` and `aria-label`. "+N more" (muted) for the battles not shown.
- **▶ Videos available**, when a battle has a video: `h-[26px] px-2.5 rounded-full border text-[12px] font-extrabold`, `Play` in `primary-text`, aligned left.

### 4.44 Avatar builder *(Nov 2026)*

Where an avatar's parts are picked, each by looking at it; a fighter-select screen. It opens from the dancer page's avatar, for whoever may edit the page (§4.17), and from the **avatar row** of the edit sheet: the avatar at 72px, the line "Your pixel avatar, shown on your page, in results and in menus." and a secondary sm **Change avatar** with a `PencilSimple`, in a `rounded-lg border bg-surface p-4` card under the label "Avatar".

- **Container:** a `<dialog>` of its own, over the dancer page or over the edit sheet, whichever opened it.
  - **Below lg:** a full-screen sheet. A 56px top bar (close X, the title "Your avatar", a primary sm **Done**), then the stage, then the tabs and options, which alone scroll.
  - **From lg:** 944px wide, `rounded-[28px]`, two columns. Left, 300px: the title, the stage, and the avatar at the sizes the site shows it, labelled **Page** (56px), **Menu** (36px), **Results** (22px). Right: the tabs, the options, and a footer with **Cancel** and a primary **Save avatar**.
  - It saves by itself (the avatar alone, `PUT /api/dancers/{id}/avatar`), closes, and shows the toast "Avatar saved."; the edit sheet behind stays as it was. A failed save keeps it open with the error in the footer.
  - **Closing with unsaved changes** asks in the footer, never with a browser `confirm()`: "Discard your changes?" · ghost sm **Keep editing** (focused) · secondary sm **Discard**.
- **Stage:** `linear-gradient(160deg, #101a4d, #2a1660)` with faint white rings (6%), white text, the same in both themes.
  - The avatar at 156px (184px from lg), corner radius 28%, `shadow-lg`. Its text alternative lists the main choices: "Pixel avatar: manga spikes, bleach, headband, tank top".
  - **P1 tag** on its top-left corner: `bg-primary`, white, Unbounded 11px bold, rotated −6°.
  - **Name plate:** a black bar skewed −10° with the name in Unbounded 18px caps, then what they do and their first crew ("BBOY · DYNAMO") in 11px `#B49BFF` caps; what is missing is left out.
  - Two pills, `h-11`, white at 10% with a 25% white border: **Surprise me** (`DiceFive`; any value per slot, headgear and face item left off half the time) and an icon-only **Undo** (`ArrowUUpLeft`; one step back, up to 20, disabled with none).
  - On a short phone (up to 700px tall) the stage lies down: the avatar at 96px on the left, the plate and the pills beside it; under 360px wide, Surprise me keeps its dice alone.
- **Tabs:** pills `h-11 px-[18px] rounded-full` in one row that scrolls sideways, the active one `bg-text text-bg`, the others `bg-surface-raised text-muted`. `tablist` / `tab` / `tabpanel`; the arrow keys move between them.

  | Tab | Groups |
  |---|---|
  | Fighters | **Start from a fighter**: the twelve presets, 92px, their names in display caps; 3 columns, 6 from lg. One applies its whole avatar. |
  | Hair | **Style** · **Colour** |
  | Head | **Headgear** · **Colour** (the accent) |
  | Face | **Skin tone** · **Expression** (calm or fierce brows, smirk or grin) · **Face item** · **Details** (lash flicks, lip tint) |
  | Outfit | **Top** · **Colour** · **Trim colour** (the same accent as on Head) · **Accessory** (and hoops) |
  | Stage | **Effect** · **Colour** |

- **Group label:** 12px extrabold caps, muted.
- **Thumbnail option:** the avatar being built with that one change, 62px `rounded-[17px]`, a 12px bold label under it; 4 columns, 7 from lg. Picked: a 2px `primary` border 3px around it, a 20px round check badge on its top-right corner, the label in `text`. Only the open tab's thumbnails are drawn.
- **Swatch:** a 34px disc inside a 44px ring (3px gap, 2px `primary` when picked), a 12px label under it.
- Each single-choice group is a `radiogroup` of radios named by their labels; lash flicks, lip tint and hoops are checkboxes in the same thumbnail style. Nothing bounces when the preview changes.
- Every part and fighter is original: none copies a character of a game, an anime or a manga.

### 4.45 I'm going *(M32, Nov 2026)*

Under the jam's meta lines, on published and registration-closed jams that aren't past; never on drafts, jams in review, cancelled or past jams.

- **Buttons:** `flex flex-wrap gap-3`, each `min-w-max flex-auto`, so they sit side by side while both labels fit whole and take a full-width row each when they don't (phones, French and German): no label is ever cut.
  - When this viewer has a battle to enter (§4.46: Enter battle, Log in to enter or Get verified to enter; not one they are in, nor a full one): **Enter a battle** ↓ (primary, to `#battles`), then **I'm going** (secondary).
  - Else with a registration link: **Register to battle** ↗ (primary, as §4.32), then **I'm going** (secondary).
  - Without: **I'm going** alone, primary, full width.
  - Going: **✓ You're going**, `border-2 border-primary bg-primary/10 text-primary-text`, in place of I'm going. "Add to calendar" is not repeated beside it: the action bar and card (§4.32) and the sheet below have it.
  - Logged out, the tap goes to log in with `next=/jams/<slug>?going=1`; back on the jam, the tap takes effect once and the parameter goes.
  - The button and the count change at once and go back, with an error toast, if the save fails; the sheet that opened with the tap closes then, so the toast isn't under it.
- **Count:** "42 going" (`UsersThree`, `body-sm muted`, 44px tall), hidden at 0; it opens **Who's going**.
- **After the first tap** (and on tapping You're going): a short Dialog (§4.9) titled "See you on Sat 12 Dec" (the first day), then the success pill "✓ You're going" (as the Published badge, §4.10), the line "<Jam> · <City> · 14:00–21:00", **Add to calendar** (primary, the .ics), **Share with your crew** (secondary), the caption "Only verified dancers are named. Everyone else is just counted.", and, once going, a ghost **I'm not going any more**.
- **Who's going:** a short Dialog with the verified dancers as dancer chips (§4.12), each to their page, then "and 40 others", and the same caption.

### 4.46 Entering a battle *(M32, Nov 2026)*

The bottom of each battle card, under a hairline (`border-t border-border pt-4`), `aria-live="polite"`: one control and a `caption muted` line. The first that matches wins:

| When | Control | Line |
|---|---|---|
| The jam is past | nothing: its results speak | |
| The viewer edits the jam, requests waiting | accent pill (`Bell`): "3 requests waiting", ghost sm **Review ›** opening the Requests sheet | |
| The viewer edits the jam | "Open · dancers enter directly", "With approval · no requests waiting" or "By the organiser · you add the dancers" (`body-sm muted`), ghost sm **Change** to the battle sheet | |
| Registration closed, or the jam live or cancelled | grey pill (`h-11 rounded-full bg-border/60 muted`, `Lock`): "Registration closed" | |
| By the organiser, with a registration link | secondary **Register on the organiser’s site** ↗ | "Opens the organiser’s own registration page." |
| By the organiser | secondary **Contact the organiser**: the jam's email, else an Instagram DM, else our Contact page for the team's jams | "The organiser adds the dancers." (teams) |
| The viewer's verified page is in it | success pill "✓ You’re in" (as the Published badge), ghost sm **Withdraw** | "You can withdraw until registration closes." |
| The viewer is in as part of a team | the success pill, no Withdraw | "Your team is in. Only the organiser can take it out." and a **Contact the organiser** link |
| The viewer's request waits | accent pill (`border-accent-text bg-accent/[.14] text-accent-text`, `Clock`): "Request sent", ghost sm **Cancel request**, which acts at once | "You get an email when the organiser answers." |
| With approval, their last request declined | grey pill (`X`): "Request declined" | "The organiser declined your request." and a **Contact the organiser** link |
| Open or with approval, and full | grey pill "Battle is full" | "32 of 32 places taken." and a **Contact the organiser** link |
| Logged out | primary **Log in to enter** (back to the jam) | "You need a verified dancer page to enter." |
| No verified page | secondary **Get verified to enter** (`SealCheck`), to the viewer's page, else the welcome step | "Only verified dancers can enter. Verification is a manual check and can take a day." |
| With approval | primary **Ask to enter** | "The organiser accepts or declines your request." |
| Open | primary **Enter battle** | "You enter directly. 20 places left." (no count without a maximum) |

- **Enter sheet:** a short Dialog (§4.9) "Enter 1v1 Bboy": an "Entering as" card (`rounded-lg border bg-surface p-3`: the avatar, the name, the verified tick and the flag), then the battle's day (the jam's days while it has no start) and the jam, the battle's start and "12 of 32 places taken" (`primary-text` icons), the note "Your name appears on the jam page straight away. You can withdraw until registration closes.", and **Enter battle** with Cancel. When the last place went first, the sheet stays, says "This battle just filled up." in danger and disables the button, and the card behind turns to Battle is full. Any other failure says "Something went wrong…" there too, the button still live; one that says the dancer is in already (a double tap, another tab) closes the sheet quietly, the card saying "You’re in".
- **Withdraw:** a short Dialog "Withdraw from 1v1 Bboy?", "Your place goes back to the battle. You can enter again while registration is open.", **Withdraw** and **Keep my place** ("Rester", "Bleiben": the footer holds both on one row at 320px); a failure says so inside it, and one that finds the dancer out already counts as done. The "You’re in" row wraps at 320px (French, German), Withdraw staying on the right.
- **Your chip:** before any result, the viewer's own entry leads the list, its chip reading "Nova · you" with `border-primary ring-1 ring-primary`.
- **Ask sheet** *(step 3)*: a Dialog "Ask to enter 1v1 Bgirl" (`form` size for a team), "The organiser looks at your request and accepts or declines it.", an "Asking as" card and the lines of the Enter sheet. A team battle adds **Team name** and **Teammates** (the label stays over the chips once the team is full and the search hides), the dancer picker (search, or a new page for someone not on BreakingJam yet), with "Add 1 more dancer to make the team." while it isn't full; **Send request** waits for a full team. Then a note tinted `bg-accent/[.10]` with `InstagramLogo` in `accent-text`: "The organiser will see your Instagram @handle, even though it is hidden on your page." (or without the hidden part, or "You have no Instagram on your page. The organiser will only see your name." with **Add Instagram** to the dancer page), and the centred caption "You get an email with the answer. You can cancel the request any time." **Send request** is "Envoyer" and "Senden": the footer holds it beside Cancel at 320px. Refusals show inside it: "This battle just filled up.", "A teammate is in this battle already."; a request already waiting closes it quietly.
- **A request is never public:** not in the entrants, not in any count.

### 4.47 Requests sheet *(M32 step 3)*

For the jam's editors, from **Review ›** on a battle card.

- A short Dialog "Requests", then "1v1 Bgirl · 2 of 16 entered · **3 waiting**" (`body-sm muted`, the waiting part `accent-text` bold, "· full" when no place is left).
- One card per request, oldest first (`rounded-lg border bg-surface p-3`): a team's name in bold with when it was sent ("2 hr ago", "yesterday") on the right; each member a row: 36px avatar, the name (to their page), the verified tick, the flag, then the Instagram handle as a link opening Instagram in a new tab, and `Lock` "hidden on their page" when their page hides it (a solo request has the time on its row). Two equal sm buttons: primary **✓ Accept** (disabled while the battle is full) and secondary **Decline**, which act at once; the card leaves the list.
- "Accepted dancers appear on the jam page. Whoever asked gets an email with your answer." under the list; "No requests waiting." when empty. A refusal shows inside it ("This battle is full.").
- **Account menu:** an organiser with requests waiting gets **Requests** (`Bell`) with the count, to that jam's battles; with several jams one item each, "Requests · Winter Cypher".

### 4.48 Map dates *(M33, Nov 2026)*

The map's From and To, over the next 12 months: one card (`rounded-xl border border-border-strong bg-surface-raised shadow-lg`, `px-3` below sm, `px-4` from sm), top to bottom:

1. **Dates row:** `CalendarBlank` in `primary-text` (hidden below 360px), a **From** button ("Now", or "3 Feb", with the year only when it isn't this one: "3 Feb 2027"), a dash, a **To** button, and on the right the count in bold `primary-text`: "14 jams", "1 jam", "No jams". The buttons (`h-11 rounded-md border border-border-strong bg-surface body-sm bold`) open the native date picker, limited to today … a year from today and kept a day apart.
2. **Bars** (decorative): one per month of the slider, as tall as its jams in the current view whatever the dates (2px at least); `primary` at 50% inside the range, `border` outside.
3. **Slider:** a 6px `border` track, the range in `primary`, two 28px `surface-raised` knobs with a 3px `primary` border and `shadow-sm`, each in a 44px touch area. A drag or a tap moves the nearest handle; they never cross and keep a day apart. Each handle is a `role="slider"` ("From", "To", the readable date as its value text): arrows move a day, Page Up/Down a month, Home/End to the ends.
4. **Months** under the track, every second one (Nov, Jan, Mar…), centred where that month starts.
5. **Presets:** four equal chips, **1 month**, **3 months**, **6 months**, **1 year** (filter chip style, §5; `caption` below 360px), "on" only while the range is exactly one of them.

While a handle moves, the map, list and counts follow about every 150 ms and once more on release; the URL and the screen reader's count only on release.

- **< lg:** folded by default into a 52px pill 16px from the sides and 24px above the map's foot (the attribution sits under it): `CalendarBlank`, "Now – 15 Nov 2027", a tag with the matching preset, `CaretUp`. A tap opens the card in its place, with a grip on top; a tap or a swipe down on the grip, or a tap on the map, folds it. **List** ("List · 14") and locate sit 16px above the pill or the card. Hidden while a jam's sheet is up; above the empty state's sheet when nothing matches.
- **≥ lg:** always open, 560px wide, centred 28px above the bottom of the map; no grip. The panel's count reads "14 jams in this area · Now – 15 May 2027", or "14 jams around Zurich · …" after a search.
- With **Past jams** on, the card goes (the dates can't reach the past) and comes back with its range when it goes off.

## 5. Layout rules

- **Container:** `mx-auto max-w-content px-4 md:px-6 lg:px-8` (1200px including padding). Reading column: `max-w-prose` (640px).
- **Breakpoints:** design at **375** (support down to 320) · `sm` 640 · `md` 768 · `lg` 1024, where the side panel and anchored popups switch on · `xl` 1280, where the full header bar switches on (§4.6).
- **Header:** 56px below `lg`, 64px from `lg` up.
- **Vertical rhythm:**
  - Sections: `py-10` on mobile, `py-20` on desktop, separated by a `border-t border-border`.
  - Inside a section: `gap-4` on mobile, `gap-8` on desktop.
  - Card grids: `gap-4` on mobile, `gap-6` on desktop.
- **Content pages** (landing, jam detail, organiser forms): sticky header, normal document scroll, footer.
  - Forms are a single column, `max-w-prose`, with fields at `gap-6` and a sticky bottom action bar on mobile.
- **Map page:** an app shell with **no footer and no page scroll**: `h-dvh flex flex-col overflow-hidden`, with the header as the first row and the map filling the rest.
  - **≥ lg:** a 400px left panel (`border-r`, scrolls on its own: search, filter chips, result count with the dates, row cards) next to the map, whose dates card (§4.48) sits at its bottom. Popups are anchored. Zoom and locate controls sit top-right as a 44px icon-button group (`rounded-md shadow-md`).
  - **< lg:** a full-bleed map with floating search and filter button at `top-3 inset-x-4`, plus a horizontally scrolling chip row below. A **List** pill sits bottom-left and locate bottom-right, 16px above the dates pill (§4.48) or the sheet. The popup becomes the bottom sheet. **List** opens a full-screen list that has a **Map** pill to return.
  - Filter chips: `h-11 px-3.5 rounded-full border border-border-strong text-body-sm font-semibold`. Active: `bg-text text-bg border-text`.
- **Jam detail:** ≥ lg uses `grid grid-cols-[420px_1fr] gap-14`.
  - Left column, `lg:sticky lg:top-6`: the flyer (4:5, `rounded-lg`), then the action card (§4.32).
  - Right column (`max-w-prose`): badges, title, meta, "Who's in", facts, then the sections (§6 Jam detail).
  - < lg: the flyer sits inset (`mx-4 rounded-lg`) under the back bar, the content follows in one column, and the action bar (§4.32) runs along the bottom.

---

## 6. Screens (see the canvas artboards)

**Landing** (v4; order is the same on every viewport):

1. **Header** (§4.6).
2. **Hero**, one centred column on every viewport (`pt-10 pb-12`, `pt-20 pb-24` from lg): title, search, quick filters, the two tiles. No map card (§4.27).
   - **Title**, the page's only `<h1>`: "Find your next jam", `font-display` 800, 60/64 on desktop and 32/38 on mobile, `text-wrap: balance`.
   - The hero search (§4.26, landing size), the quick filter chips (§4.40), then the dancer and organiser tiles (§4.41).
   - One `.rings` (1120px desktop, 560px mobile) centred behind the whole block, clipped by the section (no sideways scroll).
   - The largest element of the first screen is the title or the search.
3. **Next up near you**, under a `border-t`, `py-16` (`py-7` mobile).
   - **Title row:** `<h2>` 36/42 (24/30 mobile); under it "Around <country> · change" (or "Around you" with a shared position; no line without any location); on the right ghost **See all on the map →** ("Map" on mobile).
   - Four Next up cards (§4.3), soonest first: the soonest jams within 500 km of the reference point, topped up with the nearest others; without a point, the soonest anywhere. Desktop `grid-cols-4 gap-6`; mobile a scroll-snap row of 232px cards, `gap-3`.
   - Hidden when no jam is upcoming.
4. **Just happened**, under a `border-t`, same padding.
   - **Title row:** `<h2>` "Just happened", "Winners and battle videos from the latest jams" ("Winners and battle videos" on mobile), **All results →** ("All" on mobile) to `/jams?when=past`.
   - The 3 published jams that ended last and have a battle winner, worldwide, most recent first (`GET /api/results`), as result cards (§4.43). Desktop `grid-cols-3 gap-6`; mobile a scroll row of 290px cards.
   - Hidden without any.
5. **BreakingJam so far:** the stats band (§4.42), no `border-t`. Public jams only, never cancelled ones. A battle is past once its jam ended before today, upcoming from the day it ends; countries are those of the upcoming battles. Numbers use the locale's thousands separator; captions agree with the number.
6. **Footer** (every content page, the same at every width).
   - The round Bounce logo at 56px next to the wordmark, then at the far end **Contact**, **Team**, **Privacy** and **Instagram** (`InstagramLogo` 16 + "Instagram"), `body-sm font-bold`, 44px targets, underlined on hover. Instagram opens in a new tab.
   - Nothing else: the header holds the other links and the language switch.
   - One row (`justify-between`); below about 400px it wraps, the links under the logo. Nothing hangs past the page's side padding.

The organisers' pitch moves to a future `/register` landing; dancers find themselves through the main search.

**Search** (`/search?q=`): what the hero search submits to.
- Reading column (`max-w-prose`): the visually hidden `<h1>` "Search", the hero search pill at its standard size (§4.26), prefilled.
- **Near <Place>** (§4.33): first, when the words name a city (case and accents aside; an exact name or alternate name first, then a prefix; the most populated when several match). Words that are also common names don't: short searches ("jam") and alternate names of small towns ("India" for Inđija) find no place.
- **Jams:** a `display-md` title, then the jams the words match (same matching as the map: name, city, country), upcoming first, as jam rows (§4.14). Up to 10, then **See all on the map →** (`/map?q=`).
- **People:** a `display-md` title, then person rows (§4.25), paged with **Show more**.
- A section with nothing in it hides while another has results. When nothing matches anywhere, one inline empty state (§4.22): "Nothing matches “<query>”." A blank search shows the upcoming jams and the notable people.
- While loading, the sections hold their place with placeholders (§4.29).

**Jams** (`/jams`): every jam as a list, for those who don't want the map.
- Reading column (`max-w-prose`): `display-lg`/`display-xl` title, the search field, the filter chips (§5, wrapped as in the side panel), the countries, the result count.
- **Countries** (a jam in any chosen one passes; up to three, kept in `?countries=`):
  - Header line: the label "Countries", on the right "{n} of 3" (`aria-live="polite"`, hidden at 0).
  - Chips in the order added: flag (decorative), name (cut at 180px), ✕ named "Remove <country>"; `h-11 rounded-full border-[1.5px] border-primary bg-primary/10 text-[15px] font-bold`, wrapping. Removing one moves the focus to the next ✕, else "+ Add". None chosen: an "All countries" chip (`Globe`, `bg-text text-bg`).
  - **+ Add**: same height, dashed `border-border-strong`, `Plus`; opens the picker; hidden at three.
  - **Nearby**: the muted label, then up to three chips (`Plus`, flag, name; `h-9` in a 44px hit area, 13px bold) that add the country in one tap; one line scrolling sideways. Suggestions: land neighbours (`lib/neighbours.ts`) of the chosen countries, of the visitor's when none, not chosen, with a jam for the other filters, most jams first. Hidden at three or without any.
  - **Picker**: title ("Countries" below lg, "Add a country" from lg) and the counter; a search ("Search a country": the name in the UI language or English, or the code, accents aside) that replaces the groups with every matching country, those without a jam too ("No country found" when none); then **Selected**, **Nearby** (up to five) and **Countries with jams** (most jams, then name), settled when the picker opens: a tick flips its box in place and no row moves (a country ticked through a search joins Selected). Rows are 52px checkboxes: flag, name, muted "n jams", the box. At three, the others are disabled at 45% and "3 countries max. Remove one to add another." (the limit from the code) shows under the search. Counts are for the search, time and battle filters, whatever the countries.
  - Below lg it is a bottom sheet (§4.9, at most 85% high) with a footer: secondary **Clear** and primary **Show n jams**; ticks apply only through Show, closing otherwise drops them; focus starts on the close button, so no keyboard covers the list. From lg it is a popover: under "+ Add", left edges aligned, 340px wide, at most 480px high (above when only there it fits, else shortened); ticks apply at once (kept in the popover too, so two quick ticks both count); focus starts in the search; Esc or a click outside closes it and the focus goes back to "+ Add".
- Jam rows (§4.14), live and upcoming soonest first; **Past jams** shows the ones that are over, most recent first. 30 at a time, then **Show more**.
- The search lives in the URL (`?q=`), like the map's, and so do the filters: `?when=weekend|month|past` and `?battles=one_v_one,two_v_two,crew,seven_to_smoke,bgirl,kids` and `?countries=CH,DE,FR`. The landing's quick filters (§4.40) and "All results" link here.
- Jams keeps its time chips, **Next 30 days** included; only the map has the dates (§4.48).

**Map** (`/map`, dates in M33): the jams of the chosen dates, the next 12 months by default (§4.48). The time chips are **This weekend**, which sets the dates to the coming Saturday and Sunday (no preset lit then; off again, the default), and **Past jams**; **Next 30 days** is the dates' job. A search follows the dates too, so past jams come only with **Past jams**. The dates, the battles and Past jams live in the URL (`?from=&to=`, only off the default; `?battles=`; `?when=past`); a From in the past is today and a To beyond a year a year.

**Map with a popup open.**
- **Mobile:** a dark full-bleed map under a 56px header, with the floating search pill, a filter button (dot when filters are active) and the chip row. The selected marker is 28px with a date tag. The bottom sheet is up, showing the flyer, date, title, distance, badge, categories, **View jam** and Share; the dates pill hides meanwhile. **List** and locate float above the sheet.
- **Desktop:** the 400px side panel (search set to "Zurich", chips, "6 jams in this area", row cards with the selected one highlighted) next to the map. The anchored 320px popup sits above the selected marker, with zoom and locate top-right and attribution bottom-right.

**Jam detail** (`/jams/<slug>`, v2 in M21): the most shared page, built for people arriving from Instagram or WhatsApp on a phone.
- **Mobile 375:**
  1. Back bar: ghost **← Map**, **Edit jam** for its writers, and Share as an icon button.
  2. The 4:5 flyer, inset `mx-4 rounded-lg`, with the flyer buttons under it for the jam's writers (§4.28).
  3. The status badge and the countdown chip (§4.30).
  4. The title, `display-lg` (`display-2xl` from lg).
  5. **Meta lines**, each with a `primary-text` icon: the date, with "from 14:00" when a battle start is announced (jams have days, not times); the flag, city and country; all cash prizes together, "€1,750 in prizes", when there are any.
  6. **I'm going** and how many are (§4.45, M32).
  7. **"Who's in"** (§4.31).
  8. **Battles** (`#battles`): one card per battle, `bg-surface border rounded-lg p-5`.
     - Header: the name in `display-sm`; "Starts 14:00" (`Clock`) and "8 / 16 dancers" (`UsersThree`, teams for team battles) in muted; the prize line with `Trophy`; the format as a meta tag on the right ("Top 8", "7 to Smoke").
     - **No result yet:** the entries as dancer chips in a wrapping row (§4.12); the podium gets its badge inside the chip; the **▶ Video** pill (§4.37) after the chip when an entry has a video (for a team: name, pill, then badge).
     - **Results by round** (M29, "Jam page — battle results by round" on the canvas), once an entry has a result:
       1. **Final card**: from the final match, else from the one 1st and the one 2nd (with the winner's video). `rounded-[20px] border border-primary-text/35 bg-linear-to-br from-primary/14 to-accent/12 p-4`. A top line with "FINAL" (`label`, `primary-text`) and the Video pill on the right; the winner on a 44px `bg-primary` trophy tile (`Trophy` fill, white), the name in `display-sm` (20/26), a filled "1st" badge, the members' avatar stack (22px); then the runner-up, muted, with its stack and an outlined "2nd" at the far end.
       2. **One section per round**, backwards from the final: 3rd place, Semi-finals, Top 8, Top 16, Top 32. The title in Unbounded 800 15px, "N battles" in `caption muted`, then a 1px `bg-border` hairline.
       3. **Match card** (every round but the final): `rounded-[16px] border border-border bg-bg p-2.5 pl-3`, a row with `items-center gap-2.5`, two lines with the **winner always first**. Both names in `text-[15px] font-bold text-text`, on one line with an ellipsis, the loser never greyed; a solo dancer's name links to their page. After the winner's name a filled 18px `Crown` in `primary-text`, named "Winner", then the avatar stack; after the loser's name its stack. The Video pill on the right, vertically centred, when the match has a video. No check marks or circles.
       - **Avatar stack** (match cards, Final card, fallback rows): the members' 22px `rounded-[7px]` avatars, overlapping by 6px, each with a 2px `ring-bg`; each one links to its dancer's page, named by its `aria-label` (a deleted dancer's is not a link). On hover and keyboard focus the name shows at once above the avatar: `bg-text text-bg caption font-bold rounded-md px-2 py-1`, no wrap, fading in over `duration-fast`, the avatar raised over its neighbours. Phones have no hover: a tap opens the dancer's page. No member name chips anywhere in the results. Unknown members: no stack.
       4. **Grid**: one column, two from lg, `gap-2`.
       5. **Phones**: rounds below Top 8 start folded behind a dashed `rounded-full border-dashed border-border-strong h-11` **Show the N battles** with `CaretDown`; from lg every round shows.
       6. **Pairings unknown** (a round the data doesn't tell, or the placings an organiser entered): the same section title, still counting "N battles" (one per entry knocked out), then one row per entry placed there, with no note: the name (15px bold), its avatar stack, and the entry's old Video pill at the far end. Once matches are entered for the round, its match cards replace the rows. Without a single 1st and 2nd, the finalists show as rows under "Final". Withdrawn entries never show.
       - 1v1 battles use the same layout, with one avatar per line.
     - For the jam's editors (its organiser, `seed_admin`+): the results as visitors see them, with a secondary sm **Edit entries** (`PencilSimple`, `aria-pressed`) at the bottom right of the battle that swaps them for a row per entry, withdrawn ones included, with the video pill, the result badge, edit and delete, and an add chip; the button then reads **Done**. Without results, the rows and the add chip show straight away.
  9. **Lineup** (`#lineup`): judges, DJ, MC, hosts, staff, each a `label` and a wrapping row of chips; stacked on phones, side by side from lg. The organiser removes and adds people here.
  10. **About:** the organiser's pitch, up to 200 characters.
  11. **Info** (phones only): website (the host as label, ↗), email (`mailto:`) and Instagram; desktop has them in the facts grid.
  12. **Venue:** a static mini map (MapLibre, not interactive, the map page's style), `rounded-lg`, 170px tall (220px from lg), with the selected marker centred. Under it the address, then a secondary sm **Directions** opening Apple Maps on Apple devices and Google Maps elsewhere. Without a pin: the address only.
  13. **Organiser:** a card with a 52px rounded-square initials avatar (a logo once organisers have one), the name in bold with the verified tick, "N jams on BreakingJam · @handle" in muted, and a secondary sm **Contact** (the jam's public email, else an Instagram DM). On phones it wraps and the button goes full width. When the BreakingJam team entered the jam (it lists jams it doesn't run, the imported past editions among them), the card is a dashed one (`rounded-lg border border-dashed border-border-strong p-4`) under the same heading: "You’re the organiser?" (`font-extrabold`), "The BreakingJam team added this jam. Write to us to run its page yourself, or to fix what’s wrong." (muted), and a secondary sm **Contact us** (`EnvelopeSimple`), a link to the Contact page (`/contact`), where the email address can be copied when no mail app opens.
  14. **More jams coming up:** up to 4 other upcoming jams, the nearest first (the soonest when this one has no pin), as grid cards (§4.3): a scroll of 200px cards on phones, 4 columns from lg, with **See the map →**. Hidden when there are none.
  15. The action bar (§4.32).
  - At 375×812 the flyer, badges, title, date, city and the action bar show without scrolling.
- **Desktop:** two columns (§5). Under the flyer, the action card (§4.32). The meta lines run as one inline row, and a facts grid (When, Where, Website, Email, Instagram) follows "Who's in".
- **Share** (the top bar, the action bar, the action card): the system share sheet with `{ title: "<Jam> · <Wed 4 Nov> · <City>", url }` where there is one (cancelling isn't an error); else the link is copied with the toast "Link copied" (§4.8).
- **Link previews** (Open Graph, set by the Worker): `og:title` is "<Jam> · <Wed 4 Nov> · <City>", `og:description` the battles + "on BreakingJam", `og:image` the uploaded flyer at card size, else the generated share image. Every other page shares the site card `/og-image.png` (1200×630: the round logo, the wordmark, the tagline and "breakingjam.com" on ink).

**Jam editor** (`/org/jams/<id>/edit`, M24): the jam page in edit mode, so what the organiser edits is what visitors see.
- **Start sheet** (§4.9, short): from **Register a jam**, over the organiser's list. "Two things to start. You fill in the rest on the jam page.", then Jam name and First day, **Create the jam page**, and the caption "It stays a draft, visible only to you, until you publish it." The draft's URL and generated flyer work from that moment.
- **Mobile 375:** the editor bar (§4.35), the flyer with its pill, the countdown chip, the title with its Edit pill, the date chips, then the blocks: Venue (required), Battles (required), Lineup, About, Links, the Organiser card ("Your account" · **Change** opens the organiser edit sheet), the eye note "Empty blocks are only visible to you. Visitors see what you fill in.", and a ghost sm **Delete jam** for a draft. The publish bar sticks to the bottom while the jam is a draft.
- **Desktop:** the jam detail grid (§5): the flyer and the publish checklist card on the left (sticky), the title, chips and blocks on the right. A jam past draft shows its status card (step forward, cancel, delete) instead of the checklist.
- **After Publish:** an organiser's jam goes to review (badge "In review"); the BreakingJam team's goes live at once. Edits to a live jam are public as soon as they save.

**Contact page** (`/contact`, linked from the footer): one column, `max-w-prose` centred, `px-4 pt-8 pb-16` on phones. No form and no backend.
- **Title** "Get in touch", `display-lg` (`display-xl` from lg), over the intro in muted `body`, which is also the page's meta description.
- **Two contact cards** (`bg-surface border rounded-lg p-5 gap-3`), side by side from `sm`, stacked below: Email with the address in bold, selectable and always visible since `mailto:` doesn't work for everyone, a secondary sm **Copy** (toast "Email copied") and a primary sm **Write an email**; Instagram with the handle in bold and a primary sm **Send a DM**, opening `ig.me/m/<handle>` in a new tab.
- **"What you can write about":** a `label`, then a 2×2 grid of small cards (one column below `sm`), each wholly a `mailto:` link with a prefilled subject, translated with the page: An idea (`Lightbulb`, "Idea:"), A bug (`Bug`, "Bug:"), Wrong info (`PencilSimple`, "Fix:"), Work together (`Handshake`, "Hello:").
- **Caption** at the end: "We read every message.", then a `primary-text` bold link **Who's behind BreakingJam?** to `/team`.

**Privacy page** (`/privacy`, linked from the footer): the Contact page's column (`max-w-prose`, `px-4 pt-8 pb-16`). Title `display-lg`, the intro in muted `body`, "Last updated" in muted `caption`; then one section per topic, an `h2` in `display-xs` over plain `body` paragraphs; last, the contact line with the address as a `primary-text` mailto link. Plain words, no legal boilerplate, in the three languages.

**Team page** (`/team`, "Team — idea A" on the canvas; linked from the footer and the Contact page): who runs BreakingJam. The people are a static config (`frontend/src/content/team.ts`: name, role, Instagram handle, and their dancer's key in `data/dancers.toml`); the words are in i18n.
- `max-w-content` with the page's side padding, `pt-8 pb-16` on phones, `py-20` from lg.
- **Title** "The crew", `display-lg` (`display-xl` from lg), over the intro in muted `body`, "Two people behind every jam on the map.", which is also the meta description. Tab title "Team · BreakingJam".
- **One card per person**, in the identity card's style (§4.17): `relative overflow-hidden rounded-[28px] border border-border bg-surface p-5 flex flex-col gap-3`, with a `.rings` (300px) bleeding off the top-right. *An exception to §9's one set of rings per screen, agreed for this page: the rings mark the people's cards.*
  1. Avatar 96px, `rounded-[28px]`: their dancer page's avatar, found by its key (`GET /api/dancers/by-key/{key}`); where that page doesn't exist (production has no curated data yet), the generated pixel bust (§4.16) seeded by their key.
  2. Name in Unbounded 800, 30/36.
  3. Role chip, `h-7 px-3 rounded-full text-[12px] font-extrabold uppercase` with a 14px icon: Developer & comms in `text-primary-text bg-primary/12` with `Code`; Marketing & comms in `text-accent-text bg-accent/12` with `Megaphone`.
  4. Link pills, `h-10 px-4 rounded-full border border-border-strong body-sm font-bold`, hover `bg-surface-raised`: "@handle" with `InstagramLogo` (new tab), then **Page** with the "J" mark (`/favicon.svg`, 18px; §10), to their dancer page, only when it was found.
- **The last card**, `rounded-[28px] border border-dashed border-border-strong p-5`, no rings: an **Organisers** chip (`h-8 rounded-full border border-border body-sm font-bold`) and a primary sm **Get in touch** to `/contact`, side by side.
- Cards stack with `gap-5` on phones, in two columns with `gap-6` from lg (the join card takes the next cell). Light and dark both come from the tokens.

**Dancer page** (`/dancers/<id>`). It's a record, not a social profile: no feed, followers, ratings, rankings or win/loss.
- **Mobile 375:**
  1. Header.
  2. Back/Share bar.
  3. Identity card (4.17); whoever may edit the page opens the avatar builder from its avatar.
  4. Crew link chips (the city moved into the identity card, Nov 2026).
  5. Primary action, by state:
     - Unverified, logged out: nothing.
     - Unverified, logged in: full-width secondary **This is me**, which opens the verify modal.
     - Claim pending (me): the pending pill (4.18).
     - Verified owner: full-width secondary **Edit profile**.
  6. Stats strip (4.15), hidden when all zero.
  7. **Upcoming**, then **Past** (rows 4.14, year labels, Show more), or inline empty states (4.22).
  - Card, action and stats sit above the fold at 375×812.
  - "Add Instagram" (4.23) replaces the handle only for logged-in users.
- **Desktop 1024+:** `grid grid-cols-[340px_1fr] gap-12`. The left column is `sticky top-6` and holds the card, chips, action and a 2×2 stats grid. The right column holds the lists, with `display-md` section titles.
- **Verify modal** (4.9 + 4.19):
  - Title "Verify it’s you", two lines of explanation, then the code.
  - Buttons: **Copy code** (primary), **Open Instagram** (secondary, opens the @breaking.jam DM thread), **Done** (primary too: an exception to §4.1's one primary per region, chosen by the author so the way out reads as clearly as the code). Phones: one full-width column in that order. From lg: a two-column grid, Open Instagram beside Copy code and Done under Copy code; three in a row are wider than the 480px dialog.
  - When someone else has already requested it: an inline notice above the code, and the request is still allowed.
  - Submitting moves the page to the pending state.
- **Edit sheet** (4.9 + 4.20):
  - First, the avatar row with **Change avatar**, which opens the avatar builder (§4.44); the avatar is not a field of this form.
  - Fields: stage name, aliases (chip input), then for the verified owner and the BreakingJam team only, "I’m a…" ("What they do" for the team): choice chips (§4.35 battle sheet), several at once, Bboy · Bgirl · Breaker · DJ · MC · Judge, with the hint "Only the dancer, once verified, and the BreakingJam team set these."; then country, second country (optional), city, Instagram, and for the verified owner and the team only, the checkbox "Hide my Instagram from my page and from search" ("Hide this Instagram from the page and from search" for the team; off by default) right under it; bio (160).
  - Aliases: 5 at most, 100 characters each, "Rocket" and "rocket" being one; a long one is cut with an ellipsis in its chip. The same country picked twice is saved once.
  - A failed save always says so: the server's message on its field (focused when it may be scrolled away), else the form's error line, scrolled into view.
  - On unverified dancers: the notice "Edits by the community are logged." at the top.
  - Avatar upload (photo or "Use pixel avatar") only for the verified owner.
  - Desktop shows it as a 560px dialog with the two country selects side by side.

---

## 7. Iconography and map

- **Icon set: [Phosphor Icons](https://phosphoricons.com)** (MIT), via `@phosphor-icons/react`.
  - Use the **Bold** weight everywhere, because it matches Unbounded's weight. Use **Fill** only for selected or active states (e.g. the active nav icon, a selected chip).
  - Sizes: 20 default · 16 in buttons-sm · 14 in badges · 22 in toasts and the header on mobile · 28 in empty states.
  - Icons inherit `currentColor`. They are `aria-hidden` unless they are the only content, in which case the button gets an `aria-label`.
  - The core set: `MagnifyingGlass, MapPin, CalendarBlank, Clock, Ticket, Globe, CaretDown, List, ListBullets, X, Check, Lock, PencilSimple, CheckCircle, WarningCircle, Info, Export, Crosshair, SlidersHorizontal, Plus, Minus, ArrowRight, ArrowLeft, ArrowSquareOut, CircleNotch, UsersThree, InstagramLogo, Copy, UploadSimple, SealCheck` (the verified tick, Fill weight).
- **Map engine:** MapLibre GL JS with a custom vector style that follows the theme.
  - Dark: land `#0E111A` · minor roads `#1A1F2E` · major roads `#2A3147` · water `#0C1A3D` · parks `#131B24` · labels `muted` with a `bg` halo. Show road labels only from zoom 13.
  - Light: land `#F4F6FB` · roads `#FFFFFF` with a `#D7DCE8` casing · water `#CCD9F5` · labels `#555D75`.
- **Markers** (HTML or symbol layer, with a hit area of at least 44px):
  - Upcoming: a 20px circle in `primary`, with a 2px ring in `#F3F5FA` (dark) or `#FFFFFF` with `shadow-sm` (light).
  - Selected: 28px, with `shadow-selected` (a 4px ring in `primary` at 45%) and a date tag to its right. The tag is a pill, `bg-bg border border-primary-text text-primary-text text-label px-1.5`, reading e.g. "14 NOV".
  - Every marker gets a date tag from zoom 12 up.
  - Past (only when the "Past" filter is on): 14px `border-strong` fill with a `bg` ring.
  - Cancelled (only when that filter is on): a 20px hollow circle with a 2px dashed `danger` ring.
  - Markers are buttons labelled like "Concrete Cypher Vol. 3, Saturday 14 November, Zurich".
- **Clusters:** use GeoJSON source clustering (`clusterRadius: 48`, `clusterMaxZoom: 12`).
  - Shape: a `bg` fill with a 2px `primary-text` ring, and the count in Manrope 800 14px `primary-text`.
  - Size: 36px for 2–9, 44px for 10–99, 56px for 100+ (written "120+" style; 1000+ becomes "1k+").
  - Tapping a cluster zooms to its bounds.

---

## 8. Accessibility

- **Contrast:**
  - Body and small text: at least 4.5:1, and every text token in §2.1 passes in both themes.
  - Display sizes (24px and up): at least 3:1.
  - Control boundaries and icons: at least 3:1, which is why inputs use `border-strong`, not `border`.
  - Never put `muted` on `surface-raised` below 14px.
- **Focus ring:** `outline: 3px solid focus` with a 2px offset, on `:focus-visible` only, on every interactive element, including cards, markers, chips and menu options. Never remove it.
  - It's violet, so it stays distinct from the blue primary fill.
  - Inside the map canvas, markers get the same ring.
- **Touch targets:** at least 44×44 CSS px, with at least 8px between neighbouring targets. Small visuals (20px markers, 24px badges) get an invisible 44px hit area.
- **Also:**
  - Status always has an icon and text.
  - Every map result is reachable without the map, through the List view, using the keyboard.
  - Use `lang` on each language option and on user-entered text when it's known.
  - Respect `prefers-reduced-motion`: no map fly animations (jump instead) and fade-only toasts.
  - Form errors are announced and linked with `aria-describedby`.
  - Inputs use 16px text so iOS doesn't zoom.

---

## 9. Do's and don'ts

- **Do** use Unbounded big and sparingly: one display headline per screen region, sentence case.
- **Do** put blue only where it means "act" or "here" (primary buttons, markers, dates, links). Violet is the second voice for highlights, focus and closed states.
- **Do** keep shapes rounded: pills for anything you press, 20px corners for containers, 12px for fields and thumbnails.
- **Do** let the flyer carry the colour on cards and detail pages; the UI around it stays ink and white.
- **Do** use the thin outlined rings (`.rings`) as the only decoration: at most one per screen, behind a hero or empty state, never behind body text. *The landing's stats band (§4.42) has its own faint white rings.*
- **Don't** use gradients, glows, neon, or blue-to-violet blends. *Agreed exceptions: on the landing, the organiser tile (§4.41) and the stats band (§4.42), which, like the dancer tile, keep their colours in dark mode; and the avatar builder's stage (§4.44).*
- **Don't** tilt, rotate or sticker-shadow anything. Don't use graffiti or distressed fonts.
- **Don't** set Unbounded below 16px, or use it for buttons, labels or body text.
- **Don't** put white text on violet or blue fills except through `on-primary`. Don't use `#002FA7` in dark mode.
- **Don't** add a second primary button in the same region, or hide labels behind icons without an `aria-label`.

---

## 10. Logo — “Jam” Bounce

The social and app mark: the same “Jam” as the wordmark (“Breaking” + the “Jam” pill, §4.6), turned into a funky, flat-3D sticker.

- **Where it appears:**
  - **Header:** the J mark at 32/36px before the text wordmark (§4.6).
  - **Footer:** the full round “Jam” at 56px next to the wordmark.
  - **Favicon, app icons and social:** as listed below.

- **Build** (see `frontend/jam-logo-generator.py`):
  - The word “Jam” in Unbounded 800, converted to outlines, with tracking −20 units.
  - Inflated with a round-join stroke (80 units, same colour as the fill), so every corner is soft.
  - **Bounce:** each letter is lifted or dropped and slightly rotated.
    - J: 30 down, −7°
    - a: 55 up, +5°
    - m: 25 down, −4°
  - Flat extrusion 150 units down-right in violet `#6D3AF5`, drawn as 16 solid steps.
  - An ink `#0B0D14` outline 66 units wide around the face and the extrusion.
  - The face is white, with a pale-blue `#C9D6FF` rim on its lower right.
  - Everything is solid colour: no gradients, no blur, no lighting.
- **Container:** a Klein `#002FA7` circle. The lettering spans 78% of the diameter, including the extrusion, and is optically centred.
- **Sizes:**
  - Down to 48px: the full “Jam”.
  - Below 48px: the **J alone**, built the same way (favicon 32 and 16).
  - Never put “Jam” below 32px.
- **Clear space:** at least ¼ of the circle's diameter on every side, and nothing touching the circle.
- **Backgrounds:** the circle works on ink, white, photos and flyers. Don't recolour the letters. On violet surfaces, use the Sticker variant (`logo/funky/jam-sticker.svg`).
- **Exception to §9:** the tilt and extrusion belong to the logo only. Never apply them to UI text or components.
- **Files** (`logo/final/`):
  - `jam-logo.svg`: round master
  - `jam-logo-square.svg`: full-bleed square
  - `instagram-1080.png`: upload as the Instagram profile picture; Instagram crops it to the circle itself
  - `app-icon-1024/512/192.png`: the OS applies its own mask
  - `apple-touch-icon-180.png`
  - `favicon.svg` and `favicon-48/32/16.png` (J only)
  - `jam-logo-round-1024.png`: transparent corners
- **HTML head:**
  ```html
  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
  <link rel="icon" href="/favicon-32.png" sizes="32x32">
  <link rel="apple-touch-icon" href="/apple-touch-icon-180.png">
  ```
- **In the site** (`frontend/public/`):
  - These files are linked as above: `favicon.svg`, `favicon-32.png`, `apple-touch-icon-180.png`.
  - `site.webmanifest` lists `app-icon-192/512.png` and `jam-logo-square.svg` for Android and desktop installs.
  - `jam-logo.svg` is published as-is.
  - The square PNGs are rendered from `jam-logo-square.svg` with macOS QuickLook: `qlmanage -t -s <size> jam-logo-square.svg`.
  - QuickLook flattens onto white, so the round `favicon-32.png` is rendered with headless Chrome: `--headless=new --screenshot --window-size=32,32 --default-background-color=00000000` on a page showing `favicon.svg` at 32px.

---

*Decoration utility:*
```css
@utility rings { position:absolute; border-radius:9999px; pointer-events:none;
  background: repeating-radial-gradient(circle at center, transparent 0 27px, color-mix(in srgb, var(--color-primary-text) 16%, transparent) 27px 28px); }
```

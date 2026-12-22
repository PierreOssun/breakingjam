# Results of the jams that just happened (8 and 21 Dec 2026)

Prod and UAT hold the same 104 battles over 45 jams from `upcoming.toml` (19 Nov – 6 Dec 2026) that are over and have no results. Their results were looked up for the coming `data refresh`. Every row, with its source, is in `results-refresh.tsv` (columns: `jam_key battle kind round_or_place a b winner detail source confidence`; `kind` = place, match, staff or note; `NEW: …` marks a battle held but not on the site).

The 6 "All Battles All" showcases of Notorious IBE 2005 also have no results, by design (country vs country exhibitions): left alone.

## Status per battle

| | Battles |
|---|---|
| Winner found | 51 |
| Finalists only | 6 |
| Nothing online (one of them not held) | 47 |

Most of them have more than a winner: full brackets for the BC One World Final and Last Chance Cypher, both WDSF championships (with judges' votes), BreakSM26, Arena of Power, DMA, Urban Talent; and8 rankings (top 16) for Belgian Championship, Castle Rock, Undisputed Accra and the K Series Final.

**Winners:** BC One World Final: Jet Leg over Hiro10, Syssy over India. WDSF Worlds Paris: Shigekix over Hiro10, Royal over Nicka. WDSF Asian Championship: Hongten over Monkey Z, Riko over Ayane. The others are in the TSV.

**Finalists only:** Break the Castle (both 1v1s), Breaking News (1v1, 4v4), Super Break 3v3, Tech Styles crews.

**Nothing online:** the 5 Brazilian jams, Jingle Bell Rock, 4 Da Culture, Baltic Break Festival, BAM6, Battle Day III, Battle Glitch, Fortuna, Now or Never, One Love, Serpat Crew, and single battles of other jams. Their results are probably only on Instagram.

## Sources that paid off

- **kepasa.fr/palmares**: winners and runners-up published by organisers, French and foreign jams, by month (needs a browser: decline the cookie banner, then open the month). Best single source.
- **and8.dance reports** `and8.dance/en/stats/reports/<event id>`: full rankings in plain HTML (`curl` is enough).
- **worlddancesport.org** `Competitions/Ranking/…` and `Competitions/FinalBracket/…`: WDSF results with votes.
- Organiser YouTube uploads (DMA, THESAXONZ, BREAKFLOWVIDEOS, Urban Talent, Red Bull BC One).

## To decide before the refresh

1. **Deduced winners.** 174 match rows take the winner from "appears in the next round's video", not from a stated result (detail says so, confidence medium). Keep them, or keep only stated results?
2. **Two winners.** The Last Chance Cypher (BC One Camp's 1v1 Bboy and 1v1 Bgirl) had no final: both semi-final winners qualified (Blaze and Victor, Cocoa and Kimie). The schema allows one winner per battle.
3. **Battles the site has wrong.** Camp "2v2" was a 4vs4; Tech Styles 1v1 Bboy/Bgirl look not held; K Series Final and Dream Cup have "Battles to be announced" but held 8 and 6 real categories; extra battles were held at Urban Talent (3), Vortex, Breaking History, Camp (Kill The Beat), Tech Styles (2), Break the Castle, Autumn Breaks.
4. **Battle Kids** (Les Pennes-Mirabeau): kepasa gives one 4v4 result (ALL STYLE over SOUTH STYLE) without saying beginners or advanced.
5. **Cis** won both the Belgian Championship (Leuven, and8) and Autumn Breaks ('s-Hertogenbosch, kepasa) on 22 Nov: possible (the Den Bosch final was at 20:15), worth a check.
6. **Wrong date on the site:** Parauabreak 2026 – Final was 20–21 Nov (final on the 21st), the site says 20 Nov.
7. **BreakSM26:** the Finnish title (citizens only) differs from the open bracket's winner (Tupla-A vs Rhythmbox in Bboy); the TSV gives the open bracket as results and the Finnish title in notes.

## What went into data/ (8 Dec 2026)

`data refresh` was built for this (data/README.md, "Results of a jam that was upcoming"). The author's choices: keep the winners deduced from the next round's video, and give the Last Chance Cypher one winner per gender for now (Victor, Cocoa; Blaze and Kimie 2nd).

- **23 jam files** in `data/events/` (22 new series), each with `upcoming = "<key>"`: **66 battles**, 20 as full brackets (matches), the rest as standings; 355 new dancers in `dancers.toml`.
- **Battles the site gains:** the K Series Final's 8 categories (its "Battles to be announced" goes), Urban Talent's Popping, Hip Hop 2v2 and Kids U16, the Camp's 4v4 and Kill The Beat (its "2v2" goes), Breaking History's Kidz, Vortex's Hip Hop.
- **Left as the site has them:** battles with finalists only (Break the Castle, Breaking News, Super Break, Tech Styles, Dream Cup) and the jams with nothing online.
- **Same dancer, by judgement:** an existing `dancers.toml` key was reused when the countries agree, it has none, the jam is international (BC One, WDSF, WIBA), or the person is plainly the same (Cis at Autumn Breaks; Izanami, Alexa, Rhythm Box, San Andrea, Robb, Pluto at BreakSM). Otherwise a new key (e.g. `lion-be`, `frank-be`, `zeluss-ma`, `lil-tim-2`).
- Run locally on 8 Dec: `import` left the 23 files to `refresh`, which filled the 23 jams (15 battles added, 2 removed).

## 21 Dec 2026: France, Belgium, Luxembourg, Germany and Switzerland

Production held 67 battles without results over 31 jams of these countries, 20 Nov – 20 Dec 2026: 19 jams held since 12 Dec, never looked up, and 12 from the 8 Dec lookup that had nothing online then (none in Belgium or Luxembourg). The rows are appended to `results-refresh.tsv`.

| | Battles |
|---|---|
| Winner found | 23 |
| Finalists only | 2 |
| Nothing online, or not usable | 42 |

**Winners:**
- **BBoy & BGirl France** (Lille, 12 Dec): Nasty over Tengis, Mia over Ju, Axl over El Phenomeno (juniors). Full brackets from and8, every battle filmed by CREW Breaking Mag.
- **Swiss Breaking Championship** (Baar, 19 Dec): Liam over Deijva, Jin over Jade; juniors La Fraise and Rhoda; kids La Pomme and Typhoon. Six full brackets from the and8 report.
- **World Kids Breaking Champion Swiss** (Wetzikon, 12 Dec): La Pomme over Lil'Li. **Pre-Christmas Battle** (Wetzikon, 12 Dec): Das Flavour over Seaside Breakers.
- **Breaking Battle Series Erfurt** (12 Dec): MoppDeep (juniors) and Lasse (youth).
- **Spicy Jam** (Paris, 12 Dec): Legiteam Obstruxion over SNT Crew. **Chill in the City #12** (Paris, 19 Dec): Total Feeling (Mateo & Yung, named by kepasa on 22 Dec) over Double Dragon.
- **Pink City World Battle** (Toulouse, 18–20 Dec): Team France won the crew battle; nothing yet for its six other battles.
- From kepasa's palmarès alone: City Battle, NOW OR NEVER vol.3 (2v2 and kids), Battle Undergronx Vol 7 (all three), Battle Merry Christ'Mantes, Final Kidz Grand Est.

**Finalists only:** Erfurt's 1v1 Bgirl Junior (Lia v Anni) and 2v2 U16 (MoppDeep & Lasse in the final): and8 never recorded the finals.

**Nothing online:** 67 Jam, Battle Toys, Take A Break Jam, Battle de l'Escalade, Flow Noël, Battle Unity Kidz, Break'en'Plaine, Kid'z for Kid'z 2, Battle de Noël (Sornay), and again Baltic Break Festival, 4 Da Culture, One Love, Battle Glitch, Serpat Crew, Fortuna, Dancing Dessau's 7 to Smoke, NOW OR NEVER's Tricks Battle and Longest Move. The Vortex Jam's 3v3 Kids is filmed (three crews, a round robin) but no winner is stated.

### What went into data/ (21 Dec 2026)

- **12 jam files** in `data/events/`, each with `upcoming = "<key>"`: 23 battles, 15 of them full brackets; 117 new dancers.
- **Pink City World Battle** waits in `data/drafts/pink-city-world-battle/2026.toml`: only one of its seven battles has a result, and `data refresh` fills a jam once: a file imported now would leave the other six to be typed on the site. Move it to `data/events/` once the organiser's videos are out (nothing on its channel on 22 Dec at noon), or when you give up on them.
- **Battles the site gains:** the Swiss championship's juniors and kids were held as B-Boys and B-Girls brackets, so its mixed "1v1 U17 Juniors" and "1v1 U13 Kids" go (`not_held`) and four battles are added.
- **Left as the site has them:** the battles with finalists only, those with nothing online, and Battle Kids (kepasa gives one 4v4 final, ALL STYLE over SOUTH STYLE, without saying beginners or advanced).
- **Judges' votes** are left out: these battles were judged round by round, and a match holds one pair of votes.
- **Sources that paid off:** kepasa's palmarès (its page data reads without a browser); and8 reports; and, new, and8's live brackets when the report is empty: `and8.dance/en/e/<event>/live` lists the battles and `cdn.and8.dance/en/e/<event>/live/<battle>/tree/picHD/` is the bracket picture (two were checked by eye against the rows).

### To decide or fix on the site

1. **BBoy & BGirl France, "Last Chance qualifier":** it was three ranked qualifiers (B-Boys, B-Girls, Juniors) with no bracket and no winner; the rankings are in the TSV. The author chose to remove it (22 Dec): it is in the file's `not_held`.
2. **Pink City World Battle:** "2v2 Open" was an all-styles battle; the fourth delegation was "Team Worldwide", not Germany. The organiser published the 2024 and 2025 battles within days: its channel `UCgc59V8l4gcaprvR4pDt8QA` is worth another look. The judges, MCs and DJs in the file are the announced line-up.
3. **Breaking Battle Series Erfurt:** and8 now gives the venue as TSV Grün Gold Erfurt e.V., Markstraße 6 (the site has VEB Kultur im Bandhaus). The 1v1 Bgirl Youth shows as never started (3 registered).
4. **67 Jam (Hamburg):** and8's date field says 12 Dec, the organiser's text on the same page "September 12, 2026". No result either way.
5. **Battle Toys:** and8 gives the venue the site lacks: Esslinger Halle, Wilhelmstr. 26, 73207 Plochingen.
6. **Spellings:** kepasa writes Axel and El Phenomeno, and8 Axl and El Pheonomeno; the file has Axl (the key Groove Session 2026 already uses) and El Phenomeno.
7. **Same dancer, by judgement** (for `reports/name-review.md`):
   - Reused: `louis`, `yassif`, `bastos`, `zoon`, `mia` (all in the BC One Cypher France 2026), `karla`, `nabs` (City Battle's winner with Emiel), `harold`; the kids `axl`, `buch`, `coco` (Groove Session), `la-fraise`, `reverse` (Battle of Sun) and `mustang`; `liam`, `jin`, `deijva`, `jackm8` and five more Swiss dancers of DPC Jam and Groove Session.
   - New keys for a namesake: `lucky-fr`, `zulu-fr`, `bilel-fr`, `sofiane-fr`, `ludo-fr`, `taz-fr`, `lion-fr`, `djibril-2`, `pepe-de`, `simeon-ch`, `levi-ch`, `leo-ch`, `noe-ch`, `sunny-ch`, `luan-ch`, `blaze-ch`, `frank-2` (a Swiss U17, not Dynamo's Frank).
   - Five dancers are now called Louis: `louis` (FR), `louis-2` (a French junior), `louis-kla-crew`, `louis-de` and `louis-dk`.
   - **Two mix-ups from earlier runs, already on production** (split here on 22 Dec; to be moved on the site too):
     - `lucky` is the Belgian (Belgian Cyphers, with Tirock); the French one, BBoy France 2025 champion, is `lucky-fr`. His are the BC One Cypher France 2026 and, most likely, The Floor is Flava 2024 with Nasty.
     - `liam` is the Swiss champion; the U12 at the Belgian Breaking Championship 2026 is `liam-be`. The Liams of the Belgian Cypher 2024, The Floor is Flava 2024 (with Wayan) and the Holland Cypher 2019 may be others still: left as they are.


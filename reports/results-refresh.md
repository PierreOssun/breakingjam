# Results of the jams that just happened (8 Dec 2026)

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

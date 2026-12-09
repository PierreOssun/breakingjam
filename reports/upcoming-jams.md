# Upcoming jams (found 15 Nov 2026, extended 26 Nov and 8 Dec 2026)

Breaking jams from 26 November 2026 onward whose date a source states, gathered so they can be entered on the site. `data/` can't hold them: `data check` accepts only jams that are over, and jams still to come are entered on the site (as the team, so their page ends with "You're the organiser? Contact us"). Production had 197 jams and none upcoming on 15 Nov 2026.

- **141 jams still to come** in 32 countries, 26 Nov 2026 to 14 Nov 2027: 82 from the 15 Nov search and 59 found on 26 Nov (the *Found* column). 101 are *high* confidence (the organiser, a federation or a ticket page states the date and city), 40 *medium* (a third-party listing or news article only). The 27 jams of the 15 Nov list that are over since left these tables; they stay in `data/upcoming.toml` and the contacts CSV.
- **8 Dec 2026: 15 more in Switzerland, France and Germany** (*Found* = 8 Dec), searched one country each.
  - Switzerland (3, high): Flow Noël (Bulle), M.I.A Battle (Liestal), DPC Jam World Final 2027 (Zürich). eventfrog.ch's keyword search (`breaking`, `breakdance`, `battle`) found them all.
  - France (10, medium): all from kepasa.fr's listing, which reaches early March 2027; FFD qualifiers, BOTY France and the Championnat de France 2027 have no date yet. Happy Break Day is in Mayotte (`FR`, `Indian/Mayotte`).
  - Germany (2, high): Battle Toys 29th Anniversary (Plochingen), Castle Rock Jam Vol. 9 Winter (Burghausen). and8.dance (ids up to 5784) holds nearly every German jam, and those were already known; most 2027 spring jams aren't announced yet.
  - Three kids battles with no stated age limit carry `age_max = 17`, the API's ceiling for kids.
  - Dropped: Groove'N'Move Geneva (programme due 19 Jan 2027), Express Yourself (all styles), Battle of Attitude III (popping), Juste Debout 2027 (no breaking), Inter-Ville Nangis (members only).
- **The 59 new ones (26 Nov):** 17 in Russia (the national breaking federation's calendar), 11 in the USA (mostly [Break Konnect](https://breakkonnect.com), a US breaking events site), 10 in France, the rest in 14 other countries; 47 high, 12 medium.
- **Every field the site needs** is in `data/upcoming.toml`, as the API takes them: dates, timezone, city, country, venue, address, pin, battles (with bracket size, prize and start time when announced), website, Instagram, e-mail, registration and source links. `just seed` (and so `just reset-db`) enters the ones not over yet.
- **Contacts:** `reports/upcoming-jams-contacts.csv` has all 168 jams with their Instagram, e-mail, website and other contacts, how many jams each Instagram account runs, and which search found them (*Found*). For 25 new jams the listing had no contact, so it was taken from the organiser's own page: the Russian federation's 2027 events carry its general e-mail (its breaking desk, VK and Telegram are under *Other contact*), and two US sites, fullforcecrew.com and flavorfest.org, were reached by typing their address rather than from a link (their pages match the event).
- **Not publishable yet:** the publish checklist wants an Instagram link or a contact email, and at least one battle.
  - No Instagram or email (7): Flow Elements (Cagliari), the four Mynavi DANCEALIVE qualifiers (contact form only), Jacob F. Cool's Haberdashery (San Diego) and Bashville Stampede (Nashville).
  - Battles not announced (36): their date is confirmed but not their categories yet (e.g. the Russian federation's 2027 championships, Battle of the Year World Final 2027, The Notorious IBE 2027, Outbreak Europe 2027, UK B-Boy Championships 2027).
- **How it was searched:**
  - On 26 Nov, eight searches:
    - One through the worldwide listings: and8.dance up to event 5769 and its 64 upcoming events, breaking-calendar.com's 41 future events, the Legits Blast qualifiers, Undisputed, WDSF and UDO.
    - One re-checking the 15 Nov "expected" list and the jams whose battles were to be announced.
    - Six by region: North America; South America; France, Belgium and Switzerland; Western and Northern Europe; Central and Eastern Europe; Asia-Pacific, the Middle East and Africa.
    - Then one more on organisers' pages, for contacts.
  - On 15 Nov, five searches by region on and8.dance, federation calendars, organisers' sites, ticketing pages, local agendas, kepasa.fr (French hip hop events) and [breaking-calendar.com](https://breaking-calendar.com/en).
  - Pins come from Photon (OpenStreetMap). 20 of the new jams carry their city's pin because the venue isn't announced yet.
- **Still thin:** the session's web-search budget ran out partway through every regional search, so the later finds come from reading listing pages directly.
  - Under-searched: Spain, Portugal, Italy's local jams, Ireland, the Nordics, Czechia, Slovakia, Hungary, Romania, Ukraine, Mexico, Central America and the Caribbean, Latin America outside Brazil, Southeast Asia, India, Oceania and Africa.
  - France's spring 2027 season is still thin. ffdanse.fr blocks scripts, so the Championnat de France 2027 isn't found, and kepasa.fr lists nothing after 28 Mar 2027.
  - Most local jams in these places are announced only on Instagram, which scripts can't read.
- **Dropped:**
  - On 26 Nov:
    - VERSUS Vol. 5 in Chicago: a judged cypher, no battle.
    - FreshBreakDown 5th Anniversary: the only place given is "New Jersey".
    - moments (Chiba) and Up North Battle (Umeå): no breaking category confirmed.
    - Rap In Cena (Porto Alegre): breaking in the programme, but no battle.
    - All-style battles: World of Dance Milan, Between Tides, Express Yourself Battle, Outta Control, the Barbican's BB Frontline Battle and Red Bull Dance Your Style London.
    - Other styles: Battle of Attitude III, Flavourama Europe Qualifier and The Buck Summit.
    - Two Russian federation listings with placeholder dates: Donetsk and Krasnoyarsk.
  - On 15 Nov:
    - Events ending 15 Nov 2026.
    - All-style battles with no breaking category, and cyphers with no battle.
    - The World Games 2029.
- **Source conflicts:**
  - Red Bull BC One Last Chance Cypher: 27 or 28 Nov. The row covers the camp, 26–28 Nov.
  - WDSF Worlds Paris: WDSF says 4–6 Dec, paris.fr 5–6 Dec.
  - Undisputed World Final: its season poster now says "20 March 2026". This is taken as a typo for 2027.
  - ALBAttle 2027: and8's text still says 2026.
  - KSCS 2027: the Legits Blast now says 3 Apr; the row keeps 2 Apr.
  - Outbreak Europe 2027: and8 and the Legits Blast give 18–25 Jul, which is the whole festival. The row keeps the battle days, 22–25 Jul.
  - German Breaking Championships 2027: the DTV calendar says 29 Jul–1 Aug, and8 says 30 Jul–1 Aug.
  - K Series Final: two e-mails. and8 gives kfd2050@naver.com, the KFD site kfd2090@hanmail.net.
  - BreakOnStage 2027: the organiser's page says 15 May without printing the year.
  - The Notorious IBE 2027 and Battle of the Year World Final 2027: only and8 gives the days.
- **The Russian federation's events** are named in English here. The federation's own names are in Russian; for example, the Russian Breaking Championships 2027 is "Чемпионат России, первенство России и Всероссийские соревнования по брейкингу 2027".

## Changes to jams already written

Editing `upcoming.toml` doesn't change a jam an earlier import wrote. Where the 15 Nov jams are already on the site, make these changes on the site, as the team:

- **2026 Breaking K Series Final** (Seoul, 29 Nov): its 8 battles are out.
  - Bboy General: top 16, 3,000,000 KRW.
  - Bgirl General: top 8, 2,500,000 KRW.
  - Bboy and Bgirl in three school brackets: High School 16–18, Middle School 13–15 and Elementary 7–12.
  - KFD-registered dancers only; entries closed on 19 Nov.
  - The file has these battles.
- **Outbreak Europe 2027:**
  - Website: https://www.thelegitsblast.com/outbreak-europe
  - Registration: https://www.thelegitsblast.com/outbreak-europe/registration (opens 15 Apr 2027).
  - The file has both links.
- **Ground Zero Crew 30th Anniversary** (Miami, 12 Dec): Break Konnect lists the 1v1 Bboy with a $3,000 prize and a 20:00 start; the row says 18:00, the event's opening. The file doesn't have this, because the listing's link wasn't kept.
- **Found 8 Dec** (details in the notes the search kept, summarised here):
  - **DNA Festival 2027** (Hamburg): 2vs2 Breaking Kids up to 16 (Sat 12 Jun, Kulturpalast) and Crew vs Crew Breaking 4–8 dancers (qualifier Sat 12 Jun, finals Sun 13 Jun at Große Freiheit 36).
  - **Cologne United Battle** (6 Mar 2027): Crew vs Crew Breaking, 3+ dancers, 300 EUR, starts 14:00, registration on site.
  - **German Breaking Championships 2027**: DTV says 29 Jul–1 Aug (Die Finals), and8 30 Jul–1 Aug for breaking: check the site's dates.
  - **BOTY World Final 2027**: and8 gives Sat 6 Nov 2027.
  - **Pink City World Battle** (Toulouse): runs 18–20 Dec 2026 over three venues (toprock and footwork Fri, 1v1 bboy/bgirl, power and 2v2 Sat, 5v5 country crews Sun).
  - **Callout Factory** (Basel, 9 Jan 2027): Kaserne Basel calls it the fifth edition, not the sixth.
  - Categories now known for Breaking Battle Series Erfurt, 67 Jam, BBoy & BGirl France (Lille), Merry Christ'Mantes, Spicy Jam, Chill in the City #12, Break'en'Plaine Winter, Kid'z for Kid'z 2, Battle de Noël Sornay, Happy New Break, Winter Battle Caen and Fiz Battle Kidz: see each jam's kepasa or and8 page.

## Expected, not confirmed

Recurring jams whose next date no source gives yet; worth checking again. Found since 15 Nov and now in the tables: The Notorious IBE 2027, World Kidz Breaking Champion 2027, Battle of the Year World Final 2027, B-Series 2027 and the Hong Kong selection round.

- **International:** Red Bull BC One 2027 (national cyphers and World Final; redbull.com refuses scripts), Freestyle Session 2027, Battle Pro 2027 (Paris; 2026 was 10 Oct), WDSF 2027 breaking championships (its calendar ends with Kurume), Undisputed's India and São Paulo open qualifiers (announced, no day), Mynavi DANCEALIVE 2027 final (Tokyo; 2026 was 19 Apr), HHI 2027 (dated, but no breaking battle named: Phoenix 24–31 Jul, national stages in Los Angeles, Mexico, Puerto Rico and Canada).
- **France, Belgium, Switzerland:** Championnat de France de Breaking 2027 and its regional selections (2026 final: 20 Jun, Caen), Championnat Wallon 2026–27 stops (last season's final: 4 Apr, Charleroi), Battle de Vaulx (2026: 11 Apr), Nanterious Break (2026: 4 Apr), Transe'N'Break (2026: 26 Apr), Battle Unity (Caen, May), Battle King Dôme (Lyon; 2026: 10 May), World Powermoves Series (Dourdan), WKBC qualifier France (Rousson; 2026: 24 Apr), FISE Montpellier ("Mai 2027"), Battle of the Year France (Montpellier, "Octobre 2027"), BBoy & BGirl France 2027 qualifiers, IT Battle (Montreuil, April), Break The Floor International (Cannes; 2026: 11 Jan), Battle Glitch sessions (Lyon, near-monthly), Break Link (Liège, December), Red Bull BC One Cypher Switzerland (Lausanne; 2026: 18 Apr) and Belgium (Gent; 2026: 26 Apr), DAT IS IT (Zürich; 2026: 30–31 May), DPC Jam (Zürich, October), Groove Session (Neuchâtel, September), Battle of Sun XII (Saint-Louis, "septembre 2027"), The Floor is Flava (no edition since 2024), Battle Source.
- **Rest of Western and Northern Europe:** Norwegian Breaking League 2027 (rounds in weeks 9/10, 37/38 and 45/46, championship in week 20/21), a DTV Breaking Battle Series stop (27 May 2027, place to be announced), Campeonato de España 2027 (2026: 19 Sep, Santiago de Compostela), Portuguese national championship (2026: 20 Jun, Almada), Swedish Championships (2026: late August, Göteborg), Nordic WKBC qualifier (Malmö), Kerava Ranking Battle (February 2027), Red Bull BC One Cyphers UK, Ireland, Spain and Italy, MUF Madrid, Breaking Mind Barcelona, L'Hospitalet Breaking Contest, Enter The Battle (Houten, April), Raiz Up (Den Haag, October), Bloody Cult (Milan, May), FIDS Italian championships, Who's Heidechamp, Breaking Austrian Open.
- **Central and Eastern Europe:** Beat the Jam (Warsaw; 2026: 28 Feb), Bielawa King (2026: 6 Jun), Breakidz (Lviv; 2026: 6 Jun), Best BBoy & Style Kid (Prague; 2026: 30 May), Cypher Town x Silverback Europe with the Hungarian championship (Budapest; 2026: 30 Jul–2 Aug), Tancbuda Challenge, Legacy Battle (Timișoara, October), Red Bull BC One Cypher Romania (May), Skill Ground Session (Bratislava, October), Skill Deal (Daugavpils, October), Urban Essentials (Vilnius, November), Triple X Battle (Piraeus, October), Battle of the Year Balkans (May), Break The Maze (Limassol, September), Feel The Vibe (Antalya, September), Original Break the Floor (Slovenia, July), Križevci Dance Cup (April), the Bulgarian federation's tour, the Moscow Oblast championship (February).
- **Americas:** Massive Monkees Day (Seattle, Memorial Day weekend), Northwest Sweet 16 (Seattle, March), Rock Harder and Break by the Lake (Toronto, February–March), Legacy Jam (Toronto, October), Ritual Warfare (Dallas, August), Break Loose (Atlanta, August), BBoy City (Austin), BGirl City (Houston, June), Now or Never's anniversary jam (Vancouver, August), Unrivaled (Edmonton), Trinity Til' Infinity BattleZone (Hartford, April), Breaking Canada's national championship (July), Red Bull BC One Cyphers USA, Canada, Mexico, Brasil and Latam, Olimpiada Nacional CONADE 2027, Breaking do Verão (Rio, late January), the Brazilian championship (CNDD), Circuito Goiano final, Campeonato Paranaense, Goma Festival (Campinas), Quando as Ruas Chamam (Ceilândia), Soul Breaking (Maringá, May), Sesc Verão Seven to Smoke (Jaraguá do Sul, January), Roldán City (Argentina, July), the JBL final (Mar del Plata), Hip Hop al Parque's breaking battle and BogoFlava Jam (Bogotá, October), Break Rumble Criollo Style (Medellín, October), Break The Beat (Guayaquil, September).
- **Asia-Pacific, Middle East, Africa:** JAPAN BREAKIN' CUP and AEON MALL BREAKIN' CHAMPIONSHIP 2027, Red Bull BC One Cyphers Japan, Taiwan, Thailand and Southeast Asia, Australia and Morocco, Kaohsiung International Breaking Competition and New Taipei's street dance competition (August), Dancing for the Love Challenge Cup (Linyi, August), artLIVE Saigon (early December) and the VIRESA showcase (Ho Chi Minh City), Lion City Dance battles (Singapore, July), FL/OW (Singapore), Get On Up youth battles (Brisbane, September), Kenyan Breaking Championship, Vietnam's national championship.

## The jams

### November 2026

| Dates | Jam | Place | Breaking battles | Contact | Source | Conf. | Found |
|---|---|---|---|---|---|---|---|
| 26–28 Nov 2026 | Red Bull BC One Camp Toronto 2026 | The Great Hall, Toronto (CA) | 1v1 Bboy (Last Chance Cypher; national champions, winner to World Final); 1v1 Bgirl (Last Chance Cypher; national champions, winner to World Final); 2v2; Footwork 1v1 (Footworkerz Battle) | [Instagram](https://www.instagram.com/redbullbcone) | [link](https://and8.dance/en/e/5688) | medium | 15 Nov |
| 27–29 Nov 2026 | Furious Styles Crew 33yr Anniversary | Great Puppet Theatre, Phoenix (US) | Breakin' 3 vs 3 ('Last One Standing' format); Top Rock 1 vs 1 (OSA); Freestyle 1 vs 1 (street / hip hop music) (top 16, all-style; cypher-style prelims, top 16 go to a 'Take it Personal' round); Solstice Sunday Cypher Queen and King 1 vs 1 | [Instagram](https://www.instagram.com/furiousstylescrew) | [link](https://breakkonnect.com/event/4777) | high | 26 Nov |
| 27–28 Nov 2026 | Tech Styles 11 | Jubilee Centre, Bradford (GB) | 1v1 Bboy; 1v1 Bgirl; Crew (battle day 28 Nov 12:00-20:00) | [Instagram](https://www.instagram.com/techstylesinternational) | [link](https://fb.me/e/6eQdnDOxo) | medium | 15 Nov |
| 28 Nov 2026 | Battle Anaé | Salle polyvalente de Blauzac, Blauzac (FR) | 2v2 U10 (beginners); 2v2 U15 (intermediate); 2v2 U18 (advanced) | [Instagram](https://www.instagram.com/breakingclub_bc) | [link](https://kepasa.fr/events/battle-anae-2026-11-28) | medium | 26 Nov |
| 28 Nov 2026 | Battle Glitch - Daft Punk Session | Steppe Bar, Lyon (FR) | 2v2 Breaking (20:00) | [Instagram](https://www.instagram.com/glitchfromhell) | [link](https://kepasa.fr/events/battle-glitch-daft-punk-session-2026-11-28) | medium | 15 Nov |
| 28–29 Nov 2026 | Break-na-Donu 2026 (Брейк-на-Дону) | Спортивный комплекс РОУР, Rostov-on-Don (RU) | 1v1 Boys 7-9 (11:30); 1v1 Boys 10-12 (11:30); 1v1 Girls 7-9 (13:00); 1v1 Girls 10-12 (13:00); 1v1 Boys 13-15 (14:30); 1v1 Girls 13-15 (14:30); 2v2 Mixed Duos 16+ (17:00, Mixed-gender duos); 5v5 Crews 10-15 (12:30); 2v2 Power Moves and Freezes (15:00, Power moves and freezes duos); 2v2 Toprock and Footwork (15:00, Toprock and footwork duos); 2v2 Mixed Duos U15 (17:00, Mixed-gender duos, 'до 15 лет'); 1v1 Women 16+ (18:30); 2v2 Men's Duos 16+ (19:30) | [e-mail](mailto:genesis_groove@mail.ru) | [link](https://fdsarr.ru/breaking/actions/future/42990176/) | high | 26 Nov |
| 28 Nov 2026 | Breaking Connexion Series II | Gymnase Bourran, Mérignac (FR) | 3v3 Breaking U16; 2v2 Breaking 16+ | [Instagram](https://www.instagram.com/breakingconnexionseries) | [link](https://kepasa.fr/events/breaking-connexion-series-ii-2026-11-28) | medium | 15 Nov |
| 28 Nov 2026 | Castle Rock Jam - Kids Edition 2026 | movetoohot Dance Studios, Burghausen (DE) | 1v1 Breaking Kids Beginner U15; 1v1 Breaking Kids Advanced U15 (start 15:00, battles 16:30) | [Instagram](https://www.instagram.com/castlerockjam) | [link](https://and8.dance/en/e/5735) | high | 15 Nov |
| 28 Nov 2026 | Inter Squad Final 2026 | Gymnase du Bourg, Villenave-d'Ornon (FR) | 1v1 Break Kidz Top 8 (top 8, Qualified or invited dancers); 3v3 Break Kidz Top 8 (top 8, Qualified or invited crews); 2v2 Break Kidz Open | [Instagram](https://www.instagram.com/intersquad33) | [link](https://kepasa.fr/events/inter-squad-final-2026-11-28) | medium | 26 Nov |
| 28 Nov 2026 | Mynavi DANCEALIVE 2027 CHARISMAX IV -KANTO- | Shibuya Stream, Tokyo (JP) | 1v1 Open (12:00) | **none** | [link](https://dancealivejapan.com/schedule/27charismax04/) | high | 15 Nov |
| 28 Nov 2026 | NOW OR NEVER vol.3 | Sporthalle Grundschule Löhne-Bahnhof, Löhne (DE) | 1v1 Kids U16; 2v2; Tricks Battle; Longest Move (doors 13:00, start 14:00) | [Instagram](https://www.instagram.com/white.rabbit.crew) | [link](https://and8.dance/en/e/5754) | high | 15 Nov |
| 28 Nov 2026 | Open Latvian Breaking Championship 2026 | Daugavpils Olimpiskais centrs, Daugavpils (LV) | 1v1 Bboy U7; 1v1 Bgirl U7; 1v1 Bboy U11; 1v1 Bgirl U11; 1v1 Bboy U15; 1v1 Bgirl U15; 1v1 Bboy Pro (200 EUR); 1v1 Bgirl Pro (100 EUR) | [Instagram](https://www.instagram.com/latvian_breaking_championship) | [link](https://and8.dance/en/e/5727) | high | 15 Nov |
| 28–29 Nov 2026 | URBAN SHOWDOWN 2026 - Moscow Oblast Breaking Cup | ФОК «Металлист», Korolyov (RU) | 1v1 Men (Moscow Oblast Cup) (19+, or 16+ with matching sports qualification); 1v1 Women (Moscow Oblast Cup) (19+, or 16+ with matching sports qualification); Crew battle, men and women (Moscow Oblast Cup) (Teams of three); 1v1 Girls 7-9 (10:10); 1v1 Girls 10-12 (11:00); 1v1 Boys 7-9 (12:45); 1v1 Boys 10-12 (15:15); 1v1 Girls 13-15 (17:00); 1v1 Boys 13-15 (18:30); 1v1 Junior Women 16-18 (11:00, Ages 16-18); 1v1 Junior Men 16-18 (12:15, Ages 16-18); Crews 10-15 (13:45, Teams of three) | [e-mail](mailto:breakcommunity@mail.ru) | [link](https://fdsarr.ru/breaking/actions/future/41806955/) | high | 26 Nov |
| 29 Nov 2026 | 2026 Breaking K Series Final | SAC Art Hall (가빈 아트홀), Seoul (KR) | 1v1 Bboy General (top 16, 3000000 KRW); 1v1 Bgirl General (top 8, 2500000 KRW); 1v1 Bboy High School 16-18; 1v1 Bgirl High School 16-18; 1v1 Bboy Middle School 13-15; 1v1 Bgirl Middle School 13-15; 1v1 Bboy Elementary 7-12; 1v1 Bgirl Elementary 7-12 (KFD-registered dancers; entries closed 19 Nov) | [Instagram](https://www.instagram.com/kfd_official_dancesport/) | [link](https://www.kfd.or.kr/bbs/board.php?bo_table=calendar&wr_id=209) | high | 15 Nov |
| 29 Nov 2026 | Batalha de Breaking - BHINLINE | BH Inline Skatepark, Belo Horizonte (BR) | Batalha de Breaking Infantil 1vs1 (09:00, Kids (infantil) battle, no age limit stated; prizes for 1st to 3rd place, amounts not stated; event runs 09:00-17:30) | [Instagram](https://www.instagram.com/bhinline_skaterpark) | [link](https://www.sympla.com.br/evento/batalha-de-breaking-bhinline/3664615) | high | 26 Nov |
| 29 Nov 2026 | Battle Kids 2026 | Espace Tino Rossi, Les Pennes-Mirabeau (FR) | 4v4 Kids 6-16 beginners; 4v4 Kids 6-16 advanced (14:00) | [Instagram](https://www.instagram.com/ac2nofficiel) | [link](https://agendamistral.fr/battle-kids-battle-de-breakdance-dimanche-29-novembre-2026-sa/) | medium | 15 Nov |
| 29 Nov 2026 | Red Bull BC One World Final Toronto 2026 | Mattamy Athletic Centre, Toronto (CA) | 1v1 Bboy (16:00); 1v1 Bgirl (16:00) | [Instagram](https://www.instagram.com/redbullbcone) | [link](https://www.redbull.com/ca-en/events/red-bull-bc-one-world-final-toronto) | high | 15 Nov |

### December 2026

| Dates | Jam | Place | Breaking battles | Contact | Source | Conf. | Found |
|---|---|---|---|---|---|---|---|
| 4–6 Dec 2026 | WDSF World Championships Breaking & Hip-Hop Freestyle Paris 2026 | Adidas Arena, Paris (FR) | 1v1 Bgirl (Adult; 4-5 Dec); 1v1 Bboy (Adult; 5-6 Dec) | [Instagram](https://www.instagram.com/_breakingforgold) | [link](https://worlddancesport.org/Events/Paris-France-04122026-06122026-8805) | high | 15 Nov |
| 5 Dec 2026 | Battle Undergronx Vol 7 | Salle polyvalente de Gron, Gron (FR) | 2v2 Kids U15; 1v1 Youth 15-20; 7 to Smoke Footwork (open age) | [Instagram](https://www.instagram.com/senssascrew) | [link](https://kepasa.fr/events/battle-undergronx-vol-7-2026-12-05) | medium | 15 Nov |
| 5–6 Dec 2026 | Breaker's Retreat 2026 | NUS UTown, Stephen Riady Centre, Singapore (SG) | 5v5 Battle (Listing only says the camp includes a 5v5 battle; day, time and entry rules not stated) | [Instagram](https://www.instagram.com/breakinus) | [link](https://www.eventbrite.com/e/breakers-retreat-camp-participant-ticket-tickets-2000540389157) | high | 26 Nov |
| 5 Dec 2026 | Dancing Dessau 2026 | Anhalt Arena Dessau, Dessau-Roßlau (DE) | 1v1 Breaking (12 invited + 4 from preselection, 1000 EUR, preselection 15:00, show 19:00); 7 to Smoke (100 EUR); Crew vs Crew Kids (invited crews) | [Instagram](https://www.instagram.com/ssb_dessau) | [link](https://and8.dance/en/e/5744) | high | 15 Nov |
| 5 Dec 2026 | Finale 2026 Tournoi Hauts-de-France Breaking | Dôme des Cultures Urbaines, Calais (FR) | Battle Exprime-toi (15:00, Open to all dancers; several categories set on the day); Finale Tournoi Hauts-de-France (16:30, Best qualified dancers of the 2026 tournament; format not stated); Exhibition France vs Belgique (Tournament winners vs Team Belgium, exhibition) | [Instagram](https://www.instagram.com/weforyou_) | [link](https://kepasa.fr/events/finale-2026-tournoi-hauts-de-france-breaking-2026-12-05) | medium | 26 Nov |
| 5 Dec 2026 | Jingle Bell Rock 2026 | Pierrefonds Community High School, Montréal (CA) | *to be announced* | [Instagram](https://www.instagram.com/break_city/) | [link](https://www.eventbrite.ca/e/jingle-bell-rock-2026-beginner-street-dance-battle-tickets-2004432653023) | medium | 15 Nov |
| 5 Dec 2026 | Serpat Crew 25th Anniversary | JOST Le Havre, Le Havre (FR) | 3v3 Breakdance (14:00-18:00); 1v1 Toprock All Styles; Crew vs Crew (Local Rocking Classic style, 19:00) | [Instagram](https://www.instagram.com/superock_serpatcrew) | [link](https://kepasa.fr/events/serpat-crew-25th-anniversary-2026-12-05) | medium | 15 Nov |
| 5 Dec 2026 | The Vortex Jam 2026 | Le Grand Clos, Saint-Domineuc (FR) | 2v2 Breaking (EOV concept, no direct elimination); 3v3 Kids | [Instagram](https://www.instagram.com/thevortexjam) | [link](https://kepasa.fr/events/the-vortex-jam-2026-12-05) | medium | 15 Nov |
| 6 Dec 2026 | Break the Castle Vol. 4 | Edinburgh (GB) | 1v1 Breaking All Ages; 1v1 Breaking U16; King / Queen of the Castle | [Instagram](https://www.instagram.com/breakthecastle) | [link](https://www.dancehousescotland.com/breakthecastle) | high | 15 Nov |
| 6 Dec 2026 | FN JAM 2026 | Murasaki Park Tachikawa Tachihi, Tachikawa (JP) | Crew 5v5; 1v1 Toprock; 2v2 Footwork + Skill | [Instagram](https://www.instagram.com/foundnation_official/) | [link](https://www.instagram.com/p/DYekDvJEt6q/) | high | 15 Nov |
| 6 Dec 2026 | Fortuna Breaking Battle 2026 | Tanzstudio Fortuna Saarbrücken, Saarbrücken (DE) | 1v1 Breaking Kids U16 (150 EUR; also Saarland state championship); 2v2 Breaking Kids U16 (200 EUR) (doors 11:00, preselection 12:15) | [Instagram](https://www.instagram.com/fortuna_breaking_battle) | [link](https://and8.dance/en/e/5750) | high | 15 Nov |
| 12 Dec 2026 | 67 Jam 2026 | HausDrei Stadtteilkulturzentrum Altona, Hamburg (DE) | 2v2 Breaking Kids (top 16 drawn into random pairs); 2v2 Breaking Adults (cypher preselection, then knockout) | [Instagram](https://www.instagram.com/highlevelignorance) | [link](https://and8.dance/en/e/5683) | medium | 15 Nov |
| 12 Dec 2026 | BBoy & BGirl France 2026 | Palais de la Bourse (CCI), Lille (FR) | 1v1 Bboy (finals, 19:00); 1v1 Bgirl (finals); 1v1 Junior (finals); Last Chance qualifier (15:00; 4 Bboy, 2 Bgirl, 3 Junior spots) | [Instagram](https://www.instagram.com/bboyfrance/) | [link](https://and8.dance/en/e/5726) | high | 15 Nov |
| 12 Dec 2026 | Battle Merry Christ'Mantes 2026 | Espace Culturel Jacques Brel, Mantes-la-Ville (FR) | 1v1 Break (14:00) | [Instagram](https://www.instagram.com/start2step) | [link](https://www.billetweb.fr/merry-christmantes-2026) | high | 15 Nov |
| 12 Dec 2026 | Breaking Battle Series 2026 Erfurt | VEB Kultur im Bandhaus Erfurt, Erfurt (DE) | 1v1 Bboy Junior (2014 and younger); 1v1 Bgirl Junior; 1v1 Bboy Youth 2011-2013 (150 EUR voucher); 1v1 Bgirl Youth 2011-2013 (150 EUR voucher); 2v2 Breaking U16 (Thuringia state championship); 2v2 Breaking Pro (Thuringia state championship) (doors 10:00, 1v1 preselection 11:30) | [Instagram](https://www.instagram.com/teambreaking_dtv) | [link](https://and8.dance/en/e/5708) | high | 15 Nov |
| 12 Dec 2026 | Ground Zero Crew 30th Anniversary 2026 | Miami Roller Rink, Miami (US) | 1v1 Bboy (event starts 18:00) | [Instagram](https://www.instagram.com/groundzerocrew_bboys) | [link](https://and8.dance/en/e/5689) | medium | 15 Nov |
| 12 Dec 2026 | Kitchen Rock | New York (US) | Toprock 1 vs 1 (500 USD, judge: HeatRock; DJs Born & Miles; $500 prize as listed) | [Instagram](https://www.instagram.com/moving_the__feast) | [link](https://breakkonnect.com/event/5096) | high | 26 Nov |
| 12 Dec 2026 | On The Street | La Friche, Le Port (RE) | 1v1 Break Kids (prelims, top 16); 1v1 Break (prelims, top 8) | [Instagram](https://www.instagram.com/onthestreet_officiel) | [link](https://kepasa.fr/events/on-the-street-2026-12-12) | medium | 15 Nov |
| 12 Dec 2026 | Pre-Christmas Battle 2026 | Lordz Dance Academy, Wetzikon (CH) | Crew battle B-Boys/B-Girls (21:00) | [Instagram](https://www.instagram.com/lordzdanceacademy) | [link](https://and8.dance/en/e/5610) | high | 15 Nov |
| 12 Dec 2026 | Spicy Jam Winter Edition 2026 | Salle Olympe de Gouges, Paris (FR) | Crew vs Crew (Breaking crews of 4 dancers minimum, no maximum) | [Instagram](https://www.instagram.com/spicyjambattle) | [link](https://kepasa.fr/events/spicy-jam-winter-edition-2026-12-12) | medium | 26 Nov |
| 12 Dec 2026 | Streetdance Battle Series 2026 - Vol. 3 | last by Schachermayer, Linz (AT) | 1v1 Bgirl Kids U12; 1v1 Bboy Kids U12 (top 16); 1v1 Bgirl Youth 13-18; 1v1 Bboy Youth 13-18; 1v1 Bgirl Pro 16+ (200 EUR); 1v1 Bboy Pro 16+ (top 8, 200 EUR) (doors 14:00, adults 19:30) | [Instagram](https://www.instagram.com/streetdance.battle.series) | [link](https://and8.dance/en/e/5415) | high | 15 Nov |
| 12 Dec 2026 | Take A Break Jam | Swingtime, Lausanne (CH) | 2v2 Breaking (200 CHF + invitation to Make or Break) | [Instagram](https://www.instagram.com/take_a_break_jam/) | [link](https://kepasa.fr/events/take-a-break-jam-2026-12-12) | medium | 15 Nov |
| 12 Dec 2026 | World Kids Breaking Champion Swiss | Lordz Dance Academy, Wetzikon (CH) | 1v1 Kids U18 (national qualifier for World Kidz Breaking Championship 2027 Ljubljana, 15:00) | [Instagram](https://www.instagram.com/lordzdanceacademy) | [link](https://and8.dance/en/e/5611) | high | 15 Nov |
| 13 Dec 2026 | Battle Of The Best 2026 | Ceremony Hall of AUTH, Thessaloniki (GR) | 2v2 Breaking Baby (born 2015+); 2v2 Breaking Kids (2013+); 2v2 Breaking Teens (2010+); 2v2 Breaking Youth (2008+); 2v2 Breaking Open (start 12:00) | [Instagram](https://www.instagram.com/battleofthebest.gr) | [link](https://and8.dance/en/e/5720) | high | 15 Nov |
| 13 Dec 2026 | Battle Unity Kidz - Saison 6 #1 | Gymnase Yannick Noah, Louvigny (FR) | 4v4 Kids (students from 2nd year of practice) | [Instagram](https://www.instagram.com/sntcrew/) | [link](https://snt-crew.com/agenda/) | high | 15 Nov |
| 13 Dec 2026 | Battle de l'Escalade Vol. 9 | Undertown, Meyrin (CH) | Break Kids 2v2 (6-10) (13:00, Prize: chocolate marmite and gifts); Break Ados 2v2 (11-15) (14:15, Prize: chocolate marmite and gifts); Break Adultes 2v2 (16+) (200 CHF, 15:30, 200 CHF plus chocolate marmite and gifts) | [Instagram](https://www.instagram.com/breakinflavors) | [link](https://breakinflavors.ch/battle-de-lescalade-vol-9/) | high | 26 Nov |
| 13 Dec 2026 | Flow Elements | Cagliari (IT) | *to be announced* | **none** | [link](https://breakdanceitalia.it/pages/eventi-breaking) | medium | 15 Nov |
| 13 Dec 2026 | JDSF BLOCK BATTLE 2026 -MiddleWest- | Nagamori Shigenobu Civic Center, Muko (JP) | 1v1 Bboy Junior; 1v1 Bgirl Junior; 1v1 Bboy Open; 1v1 Bgirl Open | [Instagram](https://www.instagram.com/jdsf_breaking) | [link](https://breaking.jdsf.jp/schedule) | high | 15 Nov |
| 13 Dec 2026 | The Jump Off - Youth Battle Series (Dec 2026) | BREAKINMIA, Miami (US) | 1vs1 Breakin' 5-8 years; 1vs1 Breakin' 9-12 years | [Instagram](https://www.instagram.com/breakinmia) | [link](https://www.breakinmia.com/event-details/the-jump-off-dec-13th-2026-youth-battle-series) | high | 26 Nov |
| 13 Dec 2026 | Final Kidz Grand Est 2026 | MJC La Pépinière, Yutz (FR) | Crew vs Crew Kids | [Instagram](https://www.instagram.com/ramses571) | [link](https://kepasa.fr/events/final-kidz-grand-est-2026-12-13) | medium | 8 Dec |
| 18–20 Dec 2026 | Dubai Open Breaking 2026 | Dubai World Trade Centre, Zabeel Hall 6, Dubai (AE) | 1v1 Bboy (16+, 19-20 Dec); 1v1 Bgirl (16+, 19-20 Dec); Crew 5v5 (16+, 19-20 Dec); 1v1 Junior Bboy 10-15 (18 Dec); 1v1 Junior Bgirl 10-15 (18 Dec) | [Instagram](https://www.instagram.com/dubai_openbreaking) | [link](https://www.dubaiopenbreaking.com) | high | 15 Nov |
| 18–20 Dec 2026 | Pink City World Battle 2026 | Urban Lab (final); Le 9 (Fri); La Cabane, Halles de la Cartoucherie (Sat), Toulouse (FR) | 1v1 Toprock (Fri 20:00); 1v1 Footwork (Fri); 1v1 B-Boys (Sat 14:00); 1v1 B-Girls (Sat); 1v1 Powermoves & Tricks (Sat); 2v2 Open (Sat, cypher selection); Crew vs Crew 5v5 country delegations (Sun 15:00) | [Instagram](https://www.instagram.com/pinkcityworldbattle) | [link](https://pinkcityworldbattle.com/) | high | 15 Nov |
| 18–19 Dec 2026 | 29th Battle Toys Anniversary 2026 | Plochingen (DE) | 2vs2 Breaking (Battle Toys Anniversary); 2vs2 Breaking Kids (The Session) | [Instagram](https://www.instagram.com/battle_toys) | [link](https://and8.dance/en/e/5771) | high | 8 Dec |
| 19 Dec 2026 | Break'en'Plaine - Winter Edition | Dojo, salle omnisports Lilian Thuram, Cambes-en-Plaine (FR) | 1v1 U18; 2v2 U13 (14:00) | [Instagram](https://www.instagram.com/nothesame.off) | [link](https://nothesame.fr/break-en-plaine-winter-edition-battle-breaking-cambes-en-plaine/) | high | 15 Nov |
| 19 Dec 2026 | Chill in the City #12 | Chaillot - Théâtre national de la Danse, Paris (FR) | 2v2 Break (open qualification 13:00, top 32 16:00, top 16 18:30, top 8 19:30; decreasing prize money) | [Instagram](https://www.instagram.com/lechillinthecity) | [link](https://chillinthecity.com/) | high | 15 Nov |
| 19 Dec 2026 | Kid'z for Kid'z 2 | Local de Quéliverzan, Brest (FR) | 3v3 Break U18 (17:00) | [Instagram](https://www.instagram.com/fdn_crew) | [link](https://kepasa.fr/events/kid-z-for-kid-z-2-2026-12-19) | medium | 15 Nov |
| 19 Dec 2026 | Mynavi DANCEALIVE 2027 CHARISMAX V -KYUSHU- | Scala Espacio, Fukuoka (JP) | 1v1 Open | **none** | [link](https://dancealivejapan.com/schedule/27charismax05/) | high | 15 Nov |
| 19 Dec 2026 | Swiss Breaking Championship 2026 | Gemeindesaal Baar, Baar (CH) | 1v1 B-Boys PRO 16+ (800 CHF); 1v1 B-Girls PRO 16+ (800 CHF); 1v1 U17 Juniors; 1v1 U13 Kids | [Instagram](https://www.instagram.com/swissbreaking) | [link](https://and8.dance/en/e/5757) | high | 15 Nov |
| 20 Dec 2026 | Battle de Noël 2026 (5e édition) | Salle du Foyer Rural, Sornay (FR) | 2v2 Delta (6-9); 2v2 Echo (10-13); 2v2 Alpha (14-17); 2v2 Alpha+ (advanced) | [Instagram](https://www.instagram.com/asso.originz) | [link](https://kepasa.fr/events/battle-de-noel-2026-12-20) | medium | 26 Nov |
| 20 Dec 2026 | Flow Noël – Battles & Clôture 2026 | Espace Gruyère, Bulle (CH) | Go With The Flow – Breaking Kids | [Instagram](https://www.instagram.com/flowfusion_dance) | [link](https://eventfrog.ch/de/p/kinderveranstaltungen/familienveranstaltungen/flow-noel-battles-cloture-bulle-7527358291732636305.html) | high | 8 Dec |
| 26–27 Dec 2026 | Adygea Breaking Competition 2026 | Дворец спорта АГУ «Якуб Коблев», Maykop (RU) | 1v1 Boys 7-9; 1v1 Girls 7-9; 1v1 Boys 10-12; 1v1 Girls 10-12; 1v1 Boys 13-15; 1v1 Girls 13-15; Crew battle, boys and girls 10-15; 1v1 Junior Men 16-18 (Born 2008-2010); 1v1 Men 19+ (Born 2007 or earlier) | [e-mail](mailto:alpin.d@bk.ru) | [link](http://breaking.vftsarr.ru/files/regulations_2026_11_20_23_36_39.pdf) | high | 26 Nov |
| 29 Dec 2026 | C.U.B.E. Vol. 13 (Colosseum Urban Battles Event) | Dom Hrvatskih Branitelja, Pula (HR) | 1v1 Breaking U7; 1v1 Breaking U11; 1v1 Breaking U13; 1v1 Breaking U15; 1v1 Breaking Pro 16+; Crew vs Crew U16; Crew vs Crew Pro (preselection 13:00, final 21:00) | email in notes | [link](https://and8.dance/en/e/5740) | high | 15 Nov |
| 30 Dec 2026 | Happy New Break 2026 - 15 ans | Salle Gascogne, Colomiers (FR) | Battle Breakdance 3v3 (Open qualifications) | [Instagram](https://www.instagram.com/breakinschool) | [link](https://www.breakinschool.com/happy-new-break-2026/) | high | 26 Nov |

### January 2027

| Dates | Jam | Place | Breaking battles | Contact | Source | Conf. | Found |
|---|---|---|---|---|---|---|---|
| 2–3 Jan 2027 | Hong Kong Breaking Ranking 2026 Round 5 | Kowloon City Plaza (九龍城廣場), Hong Kong (HK) | *to be announced* | [Instagram](https://www.instagram.com/hkdsa_breaking) | [link](https://www.dancesport.org.hk/index/show?id=1402&catname=saishi&lang=zh-cn) | high | 26 Nov |
| 9 Jan 2027 | Callout Factory 6 | Kaserne Basel, Basel (CH) | CypherBoss (17:30, Jury picks 2 dancers from the cyphers, each calls out an opponent; unlimited rounds, no winner); Crew Love (17:30, The 2 hottest crews of the cyphers face off, no winner) | [Instagram](https://www.instagram.com/callout_factory) | [link](https://kepasa.fr/events/callout-factory-6-2027-01-09) | medium | 26 Nov |
| 9 Jan 2027 | Jacob F. Cool's Haberdashery | San Diego (US) | 2v2 Breaking | **none** | [link](https://breakkonnect.com/event/5098) | high | 26 Nov |
| 9 Jan 2027 | Winter Battle 2027 | Le Sillon (MJC Chemin Vert), Caen (FR) | *to be announced* | [Instagram](https://www.instagram.com/sntcrew/) | [link](https://snt-crew.com/agenda/) | high | 15 Nov |
| 9 Jan 2027 | Glitch Battle 13e édition 2027 | Steppe Bar, Lyon (FR) | 2v2 Breaking; Seven to Drink | [Instagram](https://www.instagram.com/glitchfromhell) | [link](https://kepasa.fr/events/glitch-battle-13e-edition-2027-01-09) | medium | 8 Dec |
| 10 Jan 2027 | Battle Tattoo 43 Break 2027 | Centre socio-culturel de Blavozy, Blavozy (FR) | 1v1 Kids U13; 1v1 Kids U17; 1v1 Adultes | [Instagram](https://www.instagram.com/salontattoo43) | [link](https://kepasa.fr/events/battle-tattoo-43-break-2027-01-10) | medium | 8 Dec |
| 11 Jan 2027 | Mynavi DANCEALIVE 2027 CHARISMAX VI -TOHOKU- | Sendai Rensa, Sendai (JP) | 1v1 Open | **none** | [link](https://dancealivejapan.com/schedule/27charismax06/) | high | 15 Nov |
| 15–17 Jan 2027 | All-Russian Breaking Event 2027 - Kazan (January) | Kazan (RU) | *to be announced* | [e-mail](mailto:info@fdsarr.ru) | [link](https://fdsarr.ru/breaking/actions/future/42803240/) | high | 26 Nov |
| 16 Jan 2027 | BreakMaxxing | Trill, Phoenix (US) | 1v1 Breaking (500 USD, 15:00, judges Bboy House (FSC/MZK), Bboy Shadoe, Bboy Drew (FTL Crew); DJ Deejay Panic; start time is prelims) | [Instagram](https://www.instagram.com/seanphan_) | [link](https://breakkonnect.com/event/5089) | high | 26 Nov |
| 16–17 Jan 2027 | Tokyu Fudosan Holdings WDSF Breaking for Gold World Series 2027 Kurume | Kurume City Plaza, Rokkakudo Hiroba, Kurume (JP) | 1v1 Bboy (Adult; prelims and top 16 on 16 Jan from 11:00, finals 17 Jan); 1v1 Bgirl (Adult; same schedule); Crew (The World Battle team battle, invitation only, 17 Jan) | [Instagram](https://www.instagram.com/_breakingforgold) | [link](https://worlddancesport.org/Events/Kurume-City-Japan-16012027-17012027-8907) | high | 15 Nov |
| 16 Jan 2027 | Battle Happy Break Day 2027 | Aire de jeux d'Hapandzo, Ouangani (FR) | 4v4 Break | [Instagram](https://www.instagram.com/feedback_976) | [link](https://kepasa.fr/events/battle-happy-break-day-2027-01-16) | medium | 8 Dec |
| 16 Jan 2027 | Battle Back To Basics Vol. 4 2027 | Espace Charles Vanel, Lagny-sur-Marne (FR) | 2v2 Espoir Débutants U16; 2v2 Espoir Confirmés U16; 4v4 Advanced 16+ | [Instagram](https://www.instagram.com/battle.backtobasics) | [link](https://kepasa.fr/events/battle-back-to-basics-vol-4-2027-01-16) | medium | 8 Dec |
| 17 Jan 2027 | Kineticz Battle 2027 | Sueño, Gallarate (IT) | 1v1 Breaking Beginners (no age limit, check-in 13:00); 1v1 Lucky Card Open (100 EUR, check-in 16:00) | [Instagram](https://www.instagram.com/kineticzcrew) | [link](https://and8.dance/en/e/5737) | high | 15 Nov |
| 21–24 Jan 2027 | UDO Asia-Pacific Street Dance Championships 2027 | MCC Hall, The Mall Lifestore Bangkapi, Bangkok (TH) | 1v1 Breaking U16; 1v1 Breaking O16 | [Instagram](https://www.instagram.com/udo_asia_pacific/) | [link](https://www.udostreetdance.com/en/events/view/udo-asia-pacific-street-dance-championships-2027-01-2027) | high | 15 Nov |
| 23–24 Jan 2027 | Southern and North Caucasus Federal Districts Breaking Championships 2027 | Gelendzhik (RU) | *to be announced* | [e-mail](mailto:info@fdsarr.ru) | [link](https://fdsarr.ru/breaking/actions/future/42803257/) | high | 26 Nov |
| 24 Jan 2027 | Tell A Story: The Battle | BZZ Zofingen, Zofingen (CH) | 1v1 Breaking (pre-selection, top 16, 16:00) | [Instagram](https://www.instagram.com/tellastoryswitzerland) | [link](https://and8.dance/en/e/5751) | high | 15 Nov |
| 24 Jan 2027 | Battle Chill On The Beat 5e édition 2027 | Espace Danse ChoreA, Marmande (FR) | 4v4; 4v4 U18; 1v1 Débutants; 1v1 Intermédiaires U15 | [Instagram](https://www.instagram.com/chillonthebeat_) | [link](https://kepasa.fr/events/battle-chill-on-the-beat-5e-edition-2027-01-24) | medium | 8 Dec |
| 29–31 Jan 2027 | Cold Sweat Hip-Hop Jam & Party 2027 | La Fabulerie, Marseille (FR) | Stomp Your Feet 1v1 Footwork; Old To The New 2v2 Breaking | [Instagram](https://www.instagram.com/moveonup_jam) | [link](https://kepasa.fr/events/cold-sweat-hip-hop-jam-party-2027-2027-01-29) | medium | 8 Dec |
| 30 Jan 2027 | Fiz Battle Kidz 2027 | Parvis des Fiz, Passy (FR) | 2v2 Kid (0-10); 2v2 Junior (10-16) | [Instagram](https://www.instagram.com/fizbattle) | [link](https://kepasa.fr/events/fiz-battle-kidz-2027-01-30) | medium | 26 Nov |
| 30 Jan 2027 | Full Force 32 Year Anniversary | Las Vegas (US) | 1 vs 1 battle (Break Konnect lists one 1 vs 1 battle without a name or style) | [Instagram](https://www.instagram.com/fullforce.crew) | [link](https://breakkonnect.com/event/4712) | medium | 26 Nov |
| 30–31 Jan 2027 | Ural Federal District Breaking Championships 2027 | Khanty-Mansiysk (RU) | *to be announced* | [e-mail](mailto:info@fdsarr.ru) | [link](https://fdsarr.ru/breaking/actions/future/42803256/) | high | 26 Nov |
| 30 Jan 2027 | the movement ARENA Youth Edition meets BadenBreaks 2027 | Trafo Baden, Baden (CH) | 1v1 B-Girl Kids U12 (150 CHF); 1v1 B-Boy Kids U12 (Pro-Am top 8 + Newcomer bracket, 150 CHF); 1v1 B-Girl Youth 13-18 (150 CHF); 1v1 B-Boy Youth 13-18 (150 CHF) | [Instagram](https://www.instagram.com/badenbreaks) | [link](https://and8.dance/en/e/5450) | high | 15 Nov |
| 30 Jan 2027 | M.I.A Battle 2027 | WÄBEREI Eventlocation, Liestal (CH) | Breaking 1vs1 | [Instagram](https://www.instagram.com/move.in.arts) | [link](https://eventfrog.ch/de/p/tanz/tanzsport/m-i-a-battle-liestal-7528842594991746128.html) | high | 8 Dec |
| 30 Jan 2027 | Battle Breaking Agora 2027 | Salle culturelle L'Étincelle, Jonage (FR) | 2v2 Kids Breaking; 1v1 Adulte Breaking | [Instagram](https://www.instagram.com/battleagora) | [link](https://kepasa.fr/events/battle-breaking-agora-2027-01-30) | medium | 8 Dec |
| 31 Jan 2027 | Road to Sixty One 2027 - Finale nationale | Argentan (FR) | 4v4 Breaking Kids; 1v1 Breaking (invitation) | [Instagram](https://www.instagram.com/sixtybattle) | [link](https://kepasa.fr/events/road-to-sixty-one-2027-finale-nationale-2027-01-31) | medium | 8 Dec |

### February 2027

| Dates | Jam | Place | Breaking battles | Contact | Source | Conf. | Found |
|---|---|---|---|---|---|---|---|
| 4–7 Feb 2027 | Overflow Jam 6 | Louvain-la-Neuve (BE) | *to be announced* | [Instagram](https://www.instagram.com/overflowtv/) | [link](https://kepasa.fr/events/overflow-jam-6-4722df) | medium | 15 Nov |
| 6–7 Feb 2027 | Central Federal District Breaking Championships 2027 | Mytishchi (RU) | *to be announced* | [e-mail](mailto:info@fdsarr.ru) | [link](https://fdsarr.ru/breaking/actions/future/42803255/) | high | 26 Nov |
| 6 Feb 2027 | Just for The Record 3 | Chamblee (US) | 3 vs 3 battle (listed without a name; Hustle Hornets run breaking battles) | [Instagram](https://www.instagram.com/hustlehornets) | [link](https://breakkonnect.com/event/4977) | high | 26 Nov |
| 14–15 Feb 2027 | North-West Federal District Breaking Championships 2027 | Vologda (RU) | *to be announced* | [e-mail](mailto:info@fdsarr.ru) | [link](https://fdsarr.ru/breaking/actions/future/42803254/) | high | 26 Nov |
| 19–21 Feb 2027 | Funk Fusion Jam 2027 | Athens (GR) | 1v1 Toprock; 3v3 Breaking | [Instagram](https://www.instagram.com/funkfusionjam) | [link](https://and8.dance/en/e/5554) | medium | 15 Nov |
| 20 Feb 2027 | Battle Breaking - Hip Hop Never Stop Festival 2027 | L'heure bleue, Saint-Martin-d'Hères (FR) | Crew battle (20:00, Improvised team battle, national and international crews, professional jury) | [Instagram](https://www.instagram.com/citadanse) | [link](https://culture.saintmartindheres.fr/hip-hop-never-stop-festival-battle-breaking-cie-citadanse%f0%9f%93%8dlheure-bleue/) | high | 26 Nov |
| 20 Feb 2027 | Battle Unity Kidz - Saison 6 #2 | Parc des Expositions de Caen (BMX Indoor), Caen (FR) | 1v1 Kids (students from 2nd year of practice) | [Instagram](https://www.instagram.com/sntcrew/) | [link](https://snt-crew.com/battle-unity-kidz-saison-6/) | high | 15 Nov |
| 20 Feb 2027 | For The Love | Avondale (US) | Breaking Battle 2v2; Popping Battle 2v2; Youth Breaking Battles 2v2 (youth category; age limit not stated) | [Instagram](https://www.instagram.com/scabyftl) | [link](https://breakkonnect.com/event/5085) | high | 26 Nov |
| 20–21 Feb 2027 | Volga Federal District Breaking Championships 2027 | Samara (RU) | *to be announced* | [e-mail](mailto:info@fdsarr.ru) | [link](https://fdsarr.ru/breaking/actions/future/42803253/) | high | 26 Nov |
| 20 Feb 2027 | Castle Rock Jam Vol. 9 - Winter Edition 2027 | movetoohot Dance Studios, Burghausen (DE) | 1vs1 Breaking Kids Beginners (1-2 years experience, up to 15); 1vs1 Breaking Kids Advanced (2+ years experience, up to 15) | [Instagram](https://www.instagram.com/castlerockjam) | [link](https://and8.dance/en/e/5784) | high | 8 Dec |
| 21 Feb 2027 | Break A Leg Dance Battle 2027 | Meervaart, Amsterdam (NL) | Breaking Seven2Smoke Juniors (16 and under) (11:00, Solo; cypher preselections 11:00-12:15, final 12:30-13:00. No junior prize listed); Breaking Seven2Smoke Adults (17+) (500 EUR, 15:45, Solo; cypher preselections 15:45-17:00, final 17:15-17:45) | [Instagram](https://www.instagram.com/breakalegdancebattle) | [link](https://meervaart.nl/breakalegdancebattle) | high | 26 Nov |
| 25–27 Feb 2027 | B-Series 2027: B-COMING Festival + Symposium | The Dance Center of Columbia College Chicago, Chicago (US) | *to be announced* | [Instagram](https://www.instagram.com/dancecenterpresents) | [link](https://dance.colum.edu/events/2027/2/25/b-series-spring-2027) | high | 26 Nov |
| 27–28 Feb 2027 | 8th JDSF All Japan Breaking Championship | Yoyogi National Gymnasium No. 2, Tokyo (JP) | 1v1 Bboy; 1v1 Bgirl (junior and open) | [Instagram](https://www.instagram.com/jdsf_breaking) | [link](https://breaking.jdsf.jp/schedule) | high | 15 Nov |
| 27–28 Feb 2027 | Siberian Federal District Breaking Championships 2027 | Kemerovo (RU) | *to be announced* | [e-mail](mailto:info@fdsarr.ru) | [link](https://fdsarr.ru/breaking/actions/future/42803252/) | high | 26 Nov |
| 27 Feb 2027 | UDO France Streetdance Championships 2027 - Battles | Complexe Sportif du Perquier (COSEC), Gardanne (FR) | 1v1 Breaking (Top 2 qualify for UDO European and World Championships 2027); 2v2 All Styles (all-style; top 8 qualify for UDO Europeans 2027, top 4 for UDO Worlds 2027) | [Instagram](https://www.instagram.com/udostreetdance) | [link](https://www.udostreetdance.com/gb_en/events/view/udo-france-streetdance-championships-2027-02-2027) | high | 26 Nov |

### March 2027

| Dates | Jam | Place | Breaking battles | Contact | Source | Conf. | Found |
|---|---|---|---|---|---|---|---|
| 5–7 Mar 2027 | UDO British Dance Festival 2027 | Winter Gardens Blackpool, Blackpool (GB) | 1v1 Open Breaking (extra 7 GBP per battle; qualifier for UDO European and World Championships 2027) | [Instagram](https://www.instagram.com/udostreetdance) | [link](https://www.udostreetdance.com/gb_en/events/view/udo-british-dance-festival-2027-03-2027) | high | 26 Nov |
| 6 Mar 2027 | Breaking Bora Battle 2027 | Trieste (IT) | *to be announced* | [Instagram](https://www.instagram.com/breakingborabattle) | [link](https://and8.dance/en/e/5756) | medium | 15 Nov |
| 6 Mar 2027 | Cologne United Battle | OT Nippes, Köln (DE) | Crew vs Crew 3+ (300 EUR, start 14:00) | [Instagram](https://www.instagram.com/cologne_united_battle) | [link](https://and8.dance/en/e/5749) | high | 15 Nov |
| 6 Mar 2027 | tROCKé Dance Battle #15 2027 | tROCKé, Gradignan (FR) | 5v5 Breakdance; 1v1 Footwork | [Instagram](https://www.instagram.com/le_trocke) | [link](https://kepasa.fr/events/trocke-dance-battle-15-2027-03-06) | medium | 8 Dec |
| 13–14 Mar 2027 | All-Russian Breaking Competition 2027 - Arkhangelsk | Arkhangelsk (RU) | *to be announced* | [e-mail](mailto:info@fdsarr.ru) | [link](https://fdsarr.ru/breaking/actions/future/42803251/) | high | 26 Nov |
| 13 Mar 2027 | Bashville Stampede 2027 | Nashville (US) | Breakin' 3 vs 3; Advanced kids breaking 1 vs 1 (kids category; age limit not stated); Beginner kids breaking 1 vs 1 (kids category; age limit not stated) | **none** | [link](https://breakkonnect.com/event/5087) | high | 26 Nov |
| 13–14 Mar 2027 | Break2Future 2027 | Tala Ple(j)s, Zagreb (HR) | 1v1 Breaking U13; 1v1 Breaking U17; 1v1 Footwork 7 to Smoke; 2v2 Breaking | [Instagram](https://www.instagram.com/break2future.hr) | [link](https://and8.dance/en/e/5524) | high | 15 Nov |
| 17–21 Mar 2027 | Radikal Forze Jam 2027 | Da Nang (VN) | 7 to Smoke (19 Mar 2027; the site does not name the style (2026 gallery: 'STANCE (judge demo & 7-to-smoke)')); 3v3 Breaking (20 Mar 2027) | [Instagram](https://www.instagram.com/radikalforzejam) | [link](https://www.rfjamsummerjam.com/rfjam) | high | 26 Nov |
| 19–20 Mar 2027 | ALBAttle 2027 Hip Hop Festival | Palazzo Mostre e Congressi "Giacomo Morra", Alba (IT) | 1v1 Kids U10; 1v1 Kids U12; 1v1 Kids U16; 1v1 Bgirl Pro; 1v1 Bboy Pro; Crew vs Crew 4+ (crews 19 Mar 17:00, kids 20 Mar 10:00, adults 20 Mar 15:00) | [Instagram](https://www.instagram.com/albattleofficial) | [link](https://and8.dance/en/e/5570) | medium | 15 Nov |
| 20 Mar 2027 | FUJIFILM instax Undisputed World Final 2027 | São Paulo (BR) | 1v1 Bboy (top 8); 1v1 Bgirl (top 8) | [Instagram](https://www.instagram.com/undisputedmasters) | [link](https://undisputedmasters.com) | high | 15 Nov |
| 26–28 Mar 2027 | Batalha da Laje 2027 | Rio de Janeiro (BR) | Top Rock 1x1 (Side battle on 26 March); Footwork 1x1 (Side battle on 26 March); B-Boy 1x1 (Individual battles on 27 March); B-Girl 1x1 (Individual battles on 27 March); Breaking 2x2 (Crew day, 28 March); Crew x Crew 5x5 (top 8, 28 March; exclusively for 8 invited crews) | [Instagram](https://www.instagram.com/batalhadalajerj) | [link](https://and8.dance/en/e/5760) | high | 26 Nov |
| 26–28 Mar 2027 | UDO Middle East Dance Festival 2027 | GEMS Wellington Academy Silicon Oasis, Dubai (AE) | 1v1 Breaking Open age (top 4 qualify for UDO Worlds) | [Instagram](https://www.instagram.com/udostreetdance/) | [link](https://www.udostreetdance.com/en/events/view/udo-middle-east-dance-festival-2027-03-2027) | high | 15 Nov |
| 27 Mar 2027 | Rockin' Sensation 20th Year Anniversary | Seoul (KR) | 2v2 | [Instagram](https://www.instagram.com/jungthkoreanroc/) | [link](https://www.instagram.com/p/DZhYatvSjo6/) | high | 15 Nov |

### April 2027

| Dates | Jam | Place | Breaking battles | Contact | Source | Conf. | Found |
|---|---|---|---|---|---|---|---|
| 2 Apr 2027 | KSCS 2027 | Tokyo (JP) | 2v2; 1v1 Bgirl | [Instagram](https://www.instagram.com/kscs.official) | [link](https://thelegitsblast.com/en/qualifiers) | medium | 15 Nov |
| 16–18 Apr 2027 | Russian Breaking Championships 2027 | Moscow (RU) | *to be announced* | [e-mail](mailto:info@fdsarr.ru) | [link](https://fdsarr.ru/breaking/actions/future/42803249/) | high | 26 Nov |
| 17 Apr 2027 | Mynavi DANCEALIVE 2027 pre-final qualifier (前日予選) | Shibuya Stream, Tokyo (JP) | 1v1 Open | **none** | [link](https://dancealivejapan.com/schedule/27zenjitsu/) | high | 15 Nov |
| 21 Apr 2027 | Battle Europa 2027 | Salle polyvalente, Berre-l'Étang (FR) | 3v3 Top 8 (top 8, 19:00, 4 international and 4 French crews) | [Instagram](https://www.instagram.com/eljberre) | [link](https://www.berreletang.fr/battleeuropa) | high | 26 Nov |
| 24–25 Apr 2027 | UDO Deutsche Meisterschaft 2027 | CongressCentrum Pforzheim, Pforzheim (DE) | 1vs1 Breaking (16:00, open age; top 2 qualify for UDO European and World Championships 2027; 1vs1 prelims 16:00, finals from 18:30) | [Instagram](https://www.instagram.com/udostreetdance) | [link](https://www.udostreetdance.com/gb_en/events/view/deutsche-meisteschaft-2027-04-2027) | high | 26 Nov |

### May 2027

| Dates | Jam | Place | Breaking battles | Contact | Source | Conf. | Found |
|---|---|---|---|---|---|---|---|
| 1–2 May 2027 | Sun City Battles 2027 | Šiauliai (LT) | 1v1 Breaking (Legits Blast 2027 qualifier); 1v1 Kids; 1v1 OG 35+ | [Instagram](https://www.instagram.com/suncitybattles) | [link](https://thelegitsblast.com/en/qualifiers/) | medium | 15 Nov |
| 1–2 May 2027 | Survivor Bboy Battle 2027 | Monterrey (MX) | 1vs1 B-Boy (Outbreak Europe 2027 qualifier) | [Instagram](https://www.instagram.com/survivor_bboy_battle) | [link](https://thelegitsblast.com/en/qualifiers/) | medium | 26 Nov |
| 2–3 May 2027 | OLD SCHOOL NIGHT VOL.28 | Zepp Namba, Osaka (JP) | *to be announced* | [Instagram](https://www.instagram.com/dancedelight_official) | [link](https://www.dancedelight.net/event/642/) | high | 26 Nov |
| 8 May 2027 | DC at 20 | Bamboo Pavilion Cultural Center, Dumaguete (PH) | 3v3 Breaking (no walk-ins); 7 to Smoke Breaking (invite only); 1v1 Open Style (all-style; no walk-ins) | [Instagram](https://www.instagram.com/doscentavos.dgt) | [link](https://pheasant-fx1ts2.my.canva.site/dc2027/) | high | 26 Nov |
| 8–9 May 2027 | Nonstop Battles 2027 | Larnaca (CY) | *to be announced* | [Instagram](https://www.instagram.com/nonstopbattles) | [link](https://and8.dance/en/e/5758) | medium | 26 Nov |
| 14–17 May 2027 | UDO European Street Dance Championships 2027 | Wunderland Kalkar, Kalkar (DE) | 1v1 Open Breaking (battles on 17 May 2027) | [Instagram](https://www.instagram.com/udostreetdance) | [link](https://www.udostreetdance.com/gb_en/events/view/udo-european-street-dance-championships-2027-05-2027) | high | 26 Nov |
| 15 May 2027 | BreakOnStage 2027 | Barakaldo Antzokia, Barakaldo (ES) | *to be announced* | [Instagram](https://www.instagram.com/breakonstage) | [link](https://www.breakonstage.com/es/clasificatorias/) | high | 26 Nov |
| 15–16 May 2027 | The BreakDown Challenge 2027 | Historic centre, Grosseto (IT) | 3v3 Open; 2v2 U16; 7 to Smoke Invitational Open | [Instagram](https://www.instagram.com/thebreakdownchallenge) | [link](https://and8.dance/en/e/5755) | medium | 15 Nov |
| 22–23 May 2027 | All-Russian Breaking Competition 2027 - Khabarovsk | Khabarovsk (RU) | *to be announced* | [e-mail](mailto:info@fdsarr.ru) | [link](https://fdsarr.ru/breaking/actions/future/42803248/) | high | 26 Nov |
| 22–23 May 2027 | World Breaking Classic World Final 2027 | Klokgebouw, Eindhoven (NL) | 2v2 Breaking (world final qualifiers 22 May, world final 23 May) | [Instagram](https://www.instagram.com/worldbreakingclassic/) | [link](https://and8.dance/en/e/5640) | high | 15 Nov |
| 23 May 2027 | the movement ARENA - Qualifier 2027 | Aarau (CH) | 1v1 B-Boy Pro 16+; 1v1 B-Girl Pro 16+; 2v2 Breaking Kids U15 | [Instagram](https://www.instagram.com/themovementarena) | [link](https://and8.dance/en/e/5482) | high | 15 Nov |
| 27–30 May 2027 | Check The Style World Final 2027 | L'Aquila (IT) | 2v2 Breaking; 1v1 Breaking; 1v1 Bgirl; 1v1 Kids | [Instagram](https://www.instagram.com/check_the_style_events) | [link](https://and8.dance/en/e/5671) | high | 15 Nov |

### June 2027

| Dates | Jam | Place | Breaking battles | Contact | Source | Conf. | Found |
|---|---|---|---|---|---|---|---|
| 4–6 Jun 2027 | World Kidz Breaking Champion 2027 | Ljubljana (SI) | 1vs1 B-Girl Kidz U10; 1vs1 B-Boy Kidz U10; 1vs1 WKBC B-Girl U14; 1vs1 WKBC B-Boy U14; 1vs1 WKBC B-Girl U18; 1vs1 WKBC B-Boy U18; 1vs1 Toprock; 1vs1 Footwork; 1vs1 Time Out Powermove; 2vs2 Formless Multiverse; 5vs5 Super Kidz (kids crew battle; age limit not stated) | [Instagram](https://www.instagram.com/world_kidz_breaking_champion) | [link](https://and8.dance/en/e/5767) | high | 26 Nov |
| 11–13 Jun 2027 | DNA Festival 2027 | Große Freiheit 36, Hamburg (DE) | 2v2 Breaking Kids U16 (12 Jun, qualifier + finals); Crew vs Crew Breaking 4-8 dancers (qualifier 12 Jun, top 4 finals 13 Jun) | [Instagram](https://www.instagram.com/hiphop_academy_hamburg) | [link](https://and8.dance/en/e/5626) | high | 15 Nov |
| 12 Jun 2027 | Jam de la FEM 2027 | Theater aan de Parade, 's-Hertogenbosch (NL) | *to be announced* | [Instagram](https://www.instagram.com/jamdelafem) | [link](https://and8.dance/en/e/5716) | high | 15 Nov |
| 15–20 Jun 2027 | Find your Flow Festival 2027 | Attisholz Areal, Riedholz (CH) | *to be announced* | [Instagram](https://www.instagram.com/find_your_flow_festival/) | [link](https://findyourflowfestival.ch) | high | 15 Nov |
| 18–21 Jun 2027 | Breaking World Cup 2027 - Moscow (June) | Moscow (RU) | *to be announced* | [e-mail](mailto:info@fdsarr.ru) | [link](https://fdsarr.ru/breaking/actions/future/42803245/) | high | 26 Nov |

### July 2027

| Dates | Jam | Place | Breaking battles | Contact | Source | Conf. | Found |
|---|---|---|---|---|---|---|---|
| 3 Jul 2027 | Southbreak Jam 2027 - 11 Years Anniversary | Mikis Theodorakis Theater, Chania (GR) | 2v2 Breaking; 7 to Smoke Adults (Legits Blast Europe qualifier); 1v1 Breaking Kids (start 16:00) | [Instagram](https://www.instagram.com/southbreak_jam) | [link](https://and8.dance/en/e/5722) | high | 15 Nov |
| 16–18 Jul 2027 | Gorska Bitwa 2027 | Krynica-Zdrój (PL) | 2v2 Breaking (Legits Blast 2027 qualifier) | [Instagram](https://www.instagram.com/gorskabitwa) | [link](https://thelegitsblast.com/en/qualifiers/) | medium | 15 Nov |
| 17–19 Jul 2027 | Step Ya Game Up | Peridance Center, New York (US) | *to be announced* | [Instagram](https://www.instagram.com/stepyagameupnyc/) | [link](https://and8.dance/en/e/5636) | medium | 15 Nov |
| 19 Jul 2027 | BATTLE OF THE YEAR 2027 JAPAN | CLUB CITTA', Kawasaki (JP) | *to be announced* | [Instagram](https://www.instagram.com/dancedelight_official) | [link](https://www.dancedelight.net/event/686/) | high | 26 Nov |
| 22–25 Jul 2027 | Outbreak Europe 2027 | Europa SC, Banská Bystrica (SK) | *to be announced* | [Instagram](https://www.instagram.com/outbreakeurope/) | [link](https://thelegitsblast.com/en/) | high | 15 Nov |
| 30 Jul–1 Aug 2027 | German Breaking Championships 2027 | Staatsoper Stuttgart, Stuttgart (DE) | 1v1 Bboy Pro (1000 EUR); 1v1 Bgirl Pro (1000 EUR); 1v1 Bboy Youth 2010-2012; 1v1 Bgirl Youth 2010-2012; 1v1 Bboy Junior 2013+; 1v1 Bgirl Junior 2013+ | [Instagram](https://www.instagram.com/teambreaking_dtv) | [link](https://and8.dance/en/e/5637) | high | 15 Nov |

### August 2027

| Dates | Jam | Place | Breaking battles | Contact | Source | Conf. | Found |
|---|---|---|---|---|---|---|---|
| 6–8 Aug 2027 | The Notorious IBE 2027 | City of Heerlen, Heerlen (NL) | *to be announced* | [Instagram](https://www.instagram.com/thenotoriousibe) | [link](https://and8.dance/en/e/5766) | medium | 26 Nov |
| 7–9 Aug 2027 | LBC Summertime - Vol. VI | Stuttgart (DE) | *to be announced* | [Instagram](https://www.instagram.com/lbcsummertime) | [link](https://and8.dance/en/e/5381) | medium | 15 Nov |
| 14–15 Aug 2027 | UK B-Boy Championships - World Finals 2027 | Aviva Studios, Manchester (GB) | *to be announced* | [Instagram](https://www.instagram.com/bboychamps/) | [link](https://and8.dance/en/e/5575) | medium | 15 Nov |
| 18–22 Aug 2027 | UDO World Street Dance Championships 2027 | Winter Gardens Blackpool, Blackpool (GB) | 1v1 Open Breaking | [Instagram](https://www.instagram.com/udostreetdance) | [link](https://www.udostreetdance.com/gb_en/events/view/udo-world-street-dance-championships-2027-08-2027) | high | 26 Nov |
| 19–22 Aug 2027 | All-Russian Breaking Competition 2027 - Kazan (August) | Kazan (RU) | *to be announced* | [e-mail](mailto:info@fdsarr.ru) | [link](https://fdsarr.ru/breaking/actions/future/42803244/) | high | 26 Nov |
| 25–29 Aug 2027 | The World Battle 2027 / URB-X | Porto (PT) | 1v1 Bboy; 1v1 Bgirl; 1v1 Kids; Crew (no limit); 2v2 Bonnie & Clyde; 7 to Smoke; 1v1 Toprock; 1v1 Footwork; 1v1 Power & Tricks | [Instagram](https://www.instagram.com/theworldbattle/) | [link](https://and8.dance/en/e/5673) | medium | 15 Nov |

### September 2027

| Dates | Jam | Place | Breaking battles | Contact | Source | Conf. | Found |
|---|---|---|---|---|---|---|---|
| 3–5 Sep 2027 | Unbreakable 2027 - UB22 Edition | Zeeheldenplein, Oostende (BE) | 1v1 Bboy Pro (4 Sep, 1250 EUR); 1v1 Bgirl Pro (4 Sep, 1250 EUR); 1v1 Kids U17 (4 Sep); Crew Adults (5 Sep, 3000 EUR); Crew Kids (5 Sep) | [Instagram](https://www.instagram.com/unbreakable_breaking_champs) | [link](https://and8.dance/en/e/5746) | medium | 15 Nov |
| 9–12 Sep 2027 | Breakthrough Festival 2027 | Dynamo, Zürich (CH) | *to be announced* | [Instagram](https://www.instagram.com/breakthrough.festival/) | [link](http://www.breakthrough-festival.ch) | high | 15 Nov |
| 11 Sep 2027 | the movement ARENA 2027 | Augusta Raurica, Augst (CH) | *to be announced* | [Instagram](https://www.instagram.com/themovementarena) | [link](https://and8.dance/en/e/5490) | high | 15 Nov |

### October 2027

| Dates | Jam | Place | Breaking battles | Contact | Source | Conf. | Found |
|---|---|---|---|---|---|---|---|
| 2–3 Oct 2027 | All-Russian Breaking Competition 2027 - Novosibirsk | Novosibirsk (RU) | *to be announced* | [e-mail](mailto:info@fdsarr.ru) | [link](https://fdsarr.ru/breaking/actions/future/42803243/) | high | 26 Nov |
| 9 Oct 2027 | DPC Jam World Final 2027 | GZ Heuried, Zürich (CH) | 2vs2 Breaking Kids U10; 2vs2 Breaking Kids U16; 2vs2 Breaking Adults | [Instagram](https://www.instagram.com/dpcjam) | [link](https://and8.dance/en/e/5773) | high | 8 Dec |
| 30 Oct 2027 | Soul Cypher Swiss 2027 | Kanzlei Club, Zürich (CH) | *to be announced* | [Instagram](https://www.instagram.com/soulcypherswiss/) | [link](https://and8.dance/en/e/5678) | high | 15 Nov |

### November 2027

| Dates | Jam | Place | Breaking battles | Contact | Source | Conf. | Found |
|---|---|---|---|---|---|---|---|
| 6 Nov 2027 | Battle of the Year World Final 2027 | Hannover (DE) | *to be announced* | [Instagram](https://www.instagram.com/botyofficial) | [link](https://and8.dance/en/e/5768) | medium | 26 Nov |
| 6 Nov 2027 | Bring the Flavor 2027 | Tampa (US) | 1 v 1 Adult Breakin' (500 USD, adult category; minimum age not stated); 1 v 1 Youth Breakin' (100 USD, youth category; age limit not stated) | [Instagram](https://www.instagram.com/flavorfest) | [link](https://breakkonnect.com/event/5095) | high | 26 Nov |
| 12–14 Nov 2027 | Breaking World Cup and International Competitions 2027 - Moscow (November) | Moscow (RU) | *to be announced* | [e-mail](mailto:info@fdsarr.ru) | [link](https://fdsarr.ru/breaking/actions/future/42803241/) | high | 26 Nov |

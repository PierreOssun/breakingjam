//! Writes the jams of `data/` that pass `check` into the database, with the dancers and crews they name.

use std::collections::{BTreeMap, BTreeSet};

use sqlx::PgConnection;
use thiserror::Error;
use uuid::Uuid;
use validator::Validate;

use super::{
    BattleRecord, Dataset, EventRecord, Standing,
    check::{Kind, Problem, check},
    upcoming,
};
use crate::{
    db,
    domain::{
        battle::{
            BattleAge, BattleFields, BattleFormat, BattleRegistration, EntryFields, EntryStatus,
            MatchFields, MatchRound, StaffRole, canonical_video,
        },
        event::{EventFields, EventStatus},
    },
};

/// What an import wrote, and what it left out.
#[derive(Debug, Default)]
pub struct Imported {
    /// Jams written.
    pub events: usize,
    /// Jams an earlier import wrote, left as they are.
    pub events_before: usize,
    /// Ids of the dancers by key, written now or before.
    pub dancers: BTreeMap<String, Uuid>,
    /// Dancers written.
    pub new_dancers: usize,
    /// Crews written.
    pub crews: usize,
    /// Jams and battles left out, each with why.
    pub skipped: Vec<String>,
}

/// Why the import stopped.
#[derive(Debug, Error)]
pub enum ImportError {
    /// A query failed.
    #[error(transparent)]
    Db(#[from] sqlx::Error),
    /// A jam names a dancer or crew the import didn't write; `check` should have caught it.
    #[error("{0} is not in the dataset")]
    Unknown(String),
    /// Jams of `data/` the database already holds without a key: it was filled before jams had
    /// keys, and writing them would show each one twice.
    #[error(
        "{count} jams of data/ are already in the database without a key ({first}…): it was filled \
         before jams had keys, so import into a fresh one"
    )]
    AlreadyThere {
        /// How many.
        count: usize,
        /// The first few, by key.
        first: String,
    },
}

/// Who owns the imported jams, and the ids written so far.
pub(super) struct Context<'a> {
    pub(super) data: &'a Dataset,
    pub(super) organizer: Uuid,
    pub(super) dancers: BTreeMap<String, Uuid>,
    pub(super) crews: BTreeMap<String, Uuid>,
}

impl<'a> Context<'a> {
    /// The ids an earlier import wrote, ready to add to.
    pub(super) async fn new(
        conn: &mut PgConnection,
        data: &'a Dataset,
        organizer: Uuid,
    ) -> sqlx::Result<Self> {
        Ok(Self {
            data,
            organizer,
            dancers: db::dataset::dancer_keys(conn).await?,
            crews: db::dataset::crew_keys(conn).await?,
        })
    }

    /// Writes the crews, then the dancers, that `events` need and no import wrote; how many of each.
    pub(super) async fn write_names(
        &mut self,
        conn: &mut PgConnection,
        events: &[&str],
        problems: &[Problem],
    ) -> sqlx::Result<(usize, usize)> {
        let data = self.data;
        let (dancer_keys, crew_keys) = needed(self, events, problems);
        for &key in &crew_keys {
            let id = db::dataset::insert_crew(conn, key, &data.crews[key]).await?;
            self.crews.insert(key.to_owned(), id);
        }
        for &key in &dancer_keys {
            let dancer = &data.dancers[key];
            let id = db::dataset::insert_dancer(conn, key, dancer, self.organizer).await?;
            for crew in dancer.crews.iter().filter_map(|crew| self.crews.get(crew)) {
                db::dataset::add_membership(conn, id, *crew).await?;
            }
            self.dancers.insert(key.to_owned(), id);
        }
        Ok((dancer_keys.len(), crew_keys.len()))
    }
}

/// Whether the jam of `event` continues an upcoming jam the site holds (`live`, deleted ones
/// left out): `data refresh` adds its results there rather than write it twice.
pub(super) fn continues_upcoming(event: &EventRecord, live: &BTreeSet<String>) -> bool {
    event
        .upcoming
        .as_ref()
        .is_some_and(|key| live.contains(&upcoming::data_key(key)))
}

/// Writes every jam that passes `check` and no earlier import wrote, published and owned by
/// `organizer`; its dates say whether it is over. What is already there stays as the site left it.
pub async fn insert_all(
    conn: &mut PgConnection,
    data: &Dataset,
    organizer: Uuid,
) -> Result<Imported, ImportError> {
    let before: BTreeSet<String> = db::dataset::event_keys(conn).await?.into_iter().collect();
    let live: BTreeSet<String> = db::dataset::live_event_keys(conn)
        .await?
        .into_iter()
        .collect();
    let errors = check(data).errors;
    let mut skipped = Vec::new();
    let mut fresh = Vec::new();
    for (key, event) in data.events.iter().filter(|(key, _)| !before.contains(*key)) {
        if continues_upcoming(event, &live) {
            skipped.push(format!(
                "{key}: continues an upcoming jam; `data refresh` writes it"
            ));
        } else {
            fresh.push(key.as_str());
        }
    }
    let (events, refused) = importable(data, &errors, fresh);
    skipped.extend(refused);
    refuse_unkeyed(conn, data, &events).await?;
    let mut cx = Context::new(conn, data, organizer).await?;
    let (new_dancers, crews) = cx.write_names(conn, &events, &errors).await?;
    let mut imported = Imported {
        skipped,
        events_before: data.events.keys().filter(|k| before.contains(*k)).count(),
        new_dancers,
        crews,
        ..Imported::default()
    };
    for key in &events {
        match insert_event(conn, key, &cx).await? {
            Written::Event { skipped_battles } => {
                imported.events += 1;
                imported
                    .skipped
                    .extend(skipped_battles.into_iter().map(|b| format!("{key}: {b}")));
            }
            Written::Refused(why) => imported.skipped.push(format!("{key}: {why}")),
        }
    }
    imported.dancers = cx.dancers;
    Ok(imported)
}

/// Refuses jams the database already holds without a key, found by name and first day, rather
/// than write them twice.
async fn refuse_unkeyed(
    conn: &mut PgConnection,
    data: &Dataset,
    events: &[&str],
) -> Result<(), ImportError> {
    let unkeyed = db::dataset::unkeyed_events(conn).await?;
    let twice: Vec<&str> = events
        .iter()
        .copied()
        .filter(|key| {
            let event = &data.events[*key];
            unkeyed.contains(&(event.name.trim().to_owned(), event.starts_on))
        })
        .collect();
    match twice.len() {
        0 => Ok(()),
        count => Err(ImportError::AlreadyThere {
            count,
            first: twice[..count.min(3)].join(", "),
        }),
    }
}

/// The jams of `keys` with no broken rule and naming no dancer or crew with one; the others, with why.
pub(super) fn importable<'a>(
    data: &'a Dataset,
    problems: &[Problem],
    keys: Vec<&'a str>,
) -> (Vec<&'a str>, Vec<String>) {
    let (bad_events, bad_dancers, bad_crews) = (
        broken(problems, Kind::Event),
        broken(problems, Kind::Dancer),
        broken(problems, Kind::Crew),
    );
    let (mut events, mut skipped) = (Vec::new(), Vec::new());
    for key in keys {
        let event = &data.events[key];
        let bad_dancer = dancers_of(event).find(|d| bad_dancers.contains(d));
        let bad_crew = crews_of(data, event).find(|c| bad_crews.contains(c));
        match (bad_events.contains(key), bad_dancer, bad_crew) {
            (true, ..) => skipped.push(format!("{key}: breaks a rule of `data check`")),
            (_, Some(dancer), _) => skipped.push(format!("{key}: dancer {dancer} breaks a rule")),
            (_, _, Some(crew)) => skipped.push(format!("{key}: crew {crew} breaks a rule")),
            _ => events.push(key),
        }
    }
    (events, skipped)
}

/// The keys of the `kind` that break a rule of `data check`.
fn broken(problems: &[Problem], kind: Kind) -> BTreeSet<&str> {
    problems
        .iter()
        .filter(|p| p.kind == kind)
        .map(|p| p.key.as_str())
        .collect()
}

/// Every dancer of `dancers.toml` not yet written, in a jam or not, and the crews not yet written
/// that `events`' teams and those dancers name; none that breaks a rule. A dancer written before
/// keeps its crews, so a crew isn't written without the membership or entry that names it.
fn needed<'a>(
    cx: &Context<'a>,
    events: &[&str],
    problems: &[Problem],
) -> (BTreeSet<&'a str>, BTreeSet<&'a str>) {
    let data = cx.data;
    let (bad_dancers, bad_crews) = (broken(problems, Kind::Dancer), broken(problems, Kind::Crew));
    let dancers: BTreeSet<&str> = data
        .dancers
        .keys()
        .map(String::as_str)
        .filter(|key| !bad_dancers.contains(key) && !cx.dancers.contains_key(*key))
        .collect();
    let teams = events
        .iter()
        .flat_map(|key| &data.events[*key].battles)
        .flat_map(|battle| {
            battle
                .teams
                .values()
                .filter_map(|team| team.crew.as_deref())
        });
    let members = dancers
        .iter()
        .flat_map(|key| &data.dancers[*key].crews)
        .map(String::as_str)
        .filter(|crew| data.crews.contains_key(*crew) && !bad_crews.contains(crew));
    let crews = teams
        .chain(members)
        .filter(|crew| !cx.crews.contains_key(*crew))
        .collect();
    (dancers, crews)
}

fn dancers_of(event: &EventRecord) -> impl Iterator<Item = &str> {
    let staff = event
        .judges
        .iter()
        .chain(&event.mcs)
        .chain(&event.djs)
        .map(String::as_str);
    let entrants = event.battles.iter().flat_map(|battle| {
        let solo = (!battle.is_team_battle()).then(|| {
            battle
                .matches
                .iter()
                .flat_map(|m| [m.a.as_str(), m.b.as_str()])
        });
        let results =
            (!battle.is_team_battle()).then(|| battle.results.iter().map(|r| r.entrant.as_str()));
        let members = battle
            .teams
            .values()
            .flat_map(|team| team.members.iter().map(String::as_str));
        solo.into_iter()
            .flatten()
            .chain(results.into_iter().flatten())
            .chain(members)
    });
    staff.chain(entrants)
}

/// The crews a jam's teams dance for, and those of its dancers that are in the dataset.
fn crews_of<'a>(data: &'a Dataset, event: &'a EventRecord) -> impl Iterator<Item = &'a str> {
    let teams = event
        .battles
        .iter()
        .flat_map(|b| b.teams.values().filter_map(|team| team.crew.as_deref()));
    let dancers = dancers_of(event)
        .flat_map(|d| data.dancers.get(d))
        .flat_map(|d| d.crews.iter().map(String::as_str))
        .filter(|c| data.crews.contains_key(*c));
    teams.chain(dancers)
}

/// What became of one jam.
enum Written {
    /// Written, but for the battles the battle rules refused.
    Event { skipped_battles: Vec<String> },
    /// Refused by the jam rules, with why.
    Refused(String),
}

/// Writes the jam of `key` with its staff and battles, unless the API's rules refuse it.
async fn insert_event(
    conn: &mut PgConnection,
    key: &str,
    cx: &Context<'_>,
) -> Result<Written, ImportError> {
    let event = &cx.data.events[key];
    let fields = event_fields(event);
    if let Err(errors) = fields.validate() {
        return Ok(Written::Refused(format!(
            "refused by the jam rules: {errors}"
        )));
    }
    // `jam_phase` reads the jam's calendar in its timezone, as the API makes sure on every save.
    if !db::events::known_timezone(&mut *conn, &fields.timezone).await? {
        return Ok(Written::Refused(format!(
            "timezone {:?} unknown to Postgres",
            fields.timezone
        )));
    }
    let id = db::events::insert(&mut *conn, Uuid::now_v7(), cx.organizer, &fields)
        .await?
        .id;
    db::dataset::set_imported(conn, id, key, EventStatus::Published).await?;
    add_staff(conn, id, event, cx).await?;
    let mut skipped = Vec::new();
    for battle in &event.battles {
        skipped.extend(insert_battle(conn, id, battle, cx).await?);
    }
    Ok(Written::Event {
        skipped_battles: skipped,
    })
}

/// Adds the jam's judges, MCs and DJs to its staff.
pub(super) async fn add_staff(
    conn: &mut PgConnection,
    event_id: Uuid,
    event: &EventRecord,
    cx: &Context<'_>,
) -> Result<(), ImportError> {
    for (role, keys) in [
        (StaffRole::Judge, &event.judges),
        (StaffRole::Mc, &event.mcs),
        (StaffRole::Dj, &event.djs),
    ] {
        for key in keys {
            db::dataset::add_staff(conn, event_id, dancer_id(cx, key)?, role).await?;
        }
    }
    Ok(())
}

/// Adds the battle to the jam with its results, unless the battle rules refuse it; what was
/// left out, with why.
pub(super) async fn insert_battle(
    conn: &mut PgConnection,
    event_id: Uuid,
    battle: &BattleRecord,
    cx: &Context<'_>,
) -> Result<Vec<String>, ImportError> {
    let fields = battle_fields(battle);
    if let Err(errors) = fields.validate() {
        return Ok(vec![format!(
            "battle {} refused by the battle rules: {errors}",
            battle.key
        )]);
    }
    let battle_id = db::battles::insert(&mut *conn, event_id, &battle.name, &fields)
        .await?
        .id;
    insert_results(conn, battle_id, battle, cx).await
}

/// Writes the battle's entries with their results, then its bracket; the entries the result
/// rules refused, with why.
pub(super) async fn insert_results(
    conn: &mut PgConnection,
    battle_id: Uuid,
    battle: &BattleRecord,
    cx: &Context<'_>,
) -> Result<Vec<String>, ImportError> {
    // `check` passed, so the bracket holds. Teams may be known by name only, so only the
    // result rules the schema enforces apply; one refused there would abort the import.
    let mut skipped = Vec::new();
    let mut entries = BTreeMap::new();
    for standing in battle.standings().unwrap_or_default() {
        let entry = entry(battle, &standing, cx)?;
        let errors = entry.result_errors();
        if !errors.is_empty() {
            skipped.push(format!(
                "an entry of battle {} refused by the result rules: {errors:?}",
                battle.key
            ));
            continue;
        }
        let entry_id = db::battles::insert_entry(conn, battle_id, &entry).await?;
        entries.insert(standing.entrant, entry_id);
    }
    insert_matches(conn, battle_id, battle, &entries).await?;
    Ok(skipped)
}

/// The bracket's matches between the entries written, each at its place in the bracket; a
/// match missing an entry the result rules refused is left out.
async fn insert_matches(
    conn: &mut PgConnection,
    battle_id: Uuid,
    battle: &BattleRecord,
    entries: &BTreeMap<&str, Uuid>,
) -> sqlx::Result<()> {
    for (record, position) in battle.matches.iter().zip(battle.match_positions()) {
        let loser = if record.winner == record.a {
            &record.b
        } else {
            &record.a
        };
        let (Some(&winner_id), Some(&loser_id)) = (
            entries.get(record.winner.as_str()),
            entries.get(loser.as_str()),
        ) else {
            continue;
        };
        let round = MatchRound::from(record.round);
        let video_url = record.video.as_deref().and_then(canonical_video);
        let fields = MatchFields {
            round,
            position,
            winner_id,
            loser_id,
            video_offset_seconds: video_url
                .as_ref()
                .and(record.at)
                .and_then(|at| i32::try_from(at).ok()),
            video_url,
        };
        db::battles::insert_match(conn, battle_id, &fields).await?;
    }
    Ok(())
}

fn event_fields(event: &EventRecord) -> EventFields {
    EventFields {
        name: event.name.clone(),
        description: None,
        starts_on: event.starts_on,
        ends_on: event.ends_on.unwrap_or(event.starts_on),
        timezone: event.timezone.clone(),
        opens_at: None,
        closes_at: None,
        venue_name: event.venue.clone(),
        address: None,
        city: Some(event.city.clone()),
        country: Some(event.country.clone()),
        lat: event.lat,
        lng: event.lng,
        registration_url: None,
        instagram_url: None,
        website_url: None,
        contact_email: None,
    }
}

/// The battle as the API would receive it; crew battles of no fixed size are of unknown format.
fn battle_fields(battle: &BattleRecord) -> BattleFields {
    let (format, team_size) = match (battle.format, battle.is_team_battle(), battle.team_size) {
        (Some(BattleFormat::SevenToSmoke), ..) => (BattleFormat::SevenToSmoke, None),
        (Some(BattleFormat::Showcase), _, size) => (BattleFormat::Showcase, size.map(i16::from)),
        (_, false, _) => (BattleFormat::Team, Some(1)),
        (_, true, Some(size)) => (BattleFormat::Team, Some(i16::from(size))),
        (_, true, None) => (BattleFormat::Na, None),
    };
    let age = battle.age.unwrap_or(BattleAge::Na);
    BattleFields {
        name: Some(battle.name.clone()),
        format,
        team_size,
        gender: battle.gender,
        age,
        age_min: None,
        // The rules want an upper age for kids; the sources rarely give one, and kids means under 18.
        age_max: (age == BattleAge::Kids).then_some(17),
        bracket_size: battle
            .bracket_size
            .and_then(|size| i16::try_from(size).ok()),
        max_entries: None,
        prize_currency: None,
        prize_first: None,
        prize_second: None,
        prize_third: None,
        // The sources give days, not running orders.
        starts_at: None,
        registration: BattleRegistration::Organizer,
    }
}

/// A confirmed entry with its result; a team known only by name gets no members rather than invented ones.
fn entry(
    battle: &BattleRecord,
    standing: &Standing<'_>,
    cx: &Context<'_>,
) -> Result<EntryFields, ImportError> {
    let (team_name, crew_id, dancer_ids) = match battle.teams.get(standing.entrant) {
        Some(team) => {
            let crew = team.crew.as_ref();
            let crew_name = crew
                .and_then(|c| cx.data.crews.get(c))
                .map(|c| c.name.clone());
            let mut members: Vec<Uuid> = team
                .members
                .iter()
                .map(|m| dancer_id(cx, m))
                .collect::<Result<_, _>>()?;
            // Two keys merged into one page on the site are one member.
            let mut seen = BTreeSet::new();
            members.retain(|id| seen.insert(*id));
            (
                team.name.clone().or(crew_name),
                crew.and_then(|c| cx.crews.get(c)).copied(),
                members,
            )
        }
        None => (None, None, vec![dancer_id(cx, standing.entrant)?]),
    };
    let mut fields = EntryFields {
        team_name,
        crew_id,
        dancer_ids,
        status: EntryStatus::Confirmed,
        reached: standing.reached,
        final_rank: standing.rank,
        video_url: standing.video.map(str::to_owned),
        video_offset_seconds: standing.at.and_then(|at| i32::try_from(at).ok()),
    };
    fields.normalize();
    Ok(fields)
}

fn dancer_id(cx: &Context<'_>, key: &str) -> Result<Uuid, ImportError> {
    cx.dancers
        .get(key)
        .copied()
        .ok_or_else(|| ImportError::Unknown(format!("dancer {key}")))
}

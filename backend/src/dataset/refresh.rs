//! Adds the results of `data/` jams that continue an upcoming jam to that jam on the site.

use std::collections::BTreeSet;

use sqlx::PgConnection;
use uuid::Uuid;

use super::{
    Dataset, EventRecord, battle_name,
    check::check,
    import::{
        Context, ImportError, add_staff, continues_upcoming, importable, insert_battle,
        insert_results,
    },
    upcoming,
};
use crate::{
    db::{self, dataset::SiteBattle},
    domain::event::EventStatus,
};

/// What a refresh wrote, and what it left as the site has it.
#[derive(Debug, Default)]
pub struct Refreshed {
    /// Upcoming jams that got their results.
    pub events: usize,
    /// Battles held that the site didn't list, added.
    pub battles_added: usize,
    /// Battles that weren't held, removed.
    pub battles_removed: usize,
    /// Dancers written.
    pub new_dancers: usize,
    /// Crews written.
    pub crews: usize,
    /// What was left out or left as it is, each with why.
    pub skipped: Vec<String>,
}

/// For every jam of `data` that continues an upcoming jam the site holds and passes `check`:
/// files the jam under its `data/` key, published, adds its staff, and writes the results of
/// each battle into the site's battle of the same name, or a new one. Battles named in
/// `not_held` go, and a battle someone entered on the site is never touched. Jams, dancers and
/// crews are the team's.
pub async fn refresh_all(
    conn: &mut PgConnection,
    data: &Dataset,
    team: Uuid,
) -> Result<Refreshed, ImportError> {
    let live: BTreeSet<String> = db::dataset::live_event_keys(conn)
        .await?
        .into_iter()
        .collect();
    let errors = check(data).errors;
    let waiting = data
        .events
        .iter()
        .filter(|(key, event)| !live.contains(*key) && continues_upcoming(event, &live))
        .map(|(key, _)| key.as_str())
        .collect();
    let (events, skipped) = importable(data, &errors, waiting);
    let mut cx = Context::new(conn, data, team).await?;
    let (new_dancers, crews) = cx.write_names(conn, &events, &errors).await?;
    let mut refreshed = Refreshed {
        new_dancers,
        crews,
        skipped,
        ..Refreshed::default()
    };
    for key in events {
        refresh_event(conn, key, &cx, &mut refreshed).await?;
    }
    Ok(refreshed)
}

/// An upcoming jam as the site holds it, with the file that continues it.
struct Jam<'a> {
    /// The file's key, e.g. `fn-jam/2026`.
    key: &'a str,
    /// The file.
    event: &'a EventRecord,
    /// The jam's id on the site.
    id: Uuid,
    /// Its battles before the refresh.
    site: Vec<SiteBattle>,
}

impl Jam<'_> {
    /// The site's battle of that name.
    fn battle(&self, name: &str) -> Option<&SiteBattle> {
        let name = battle_name(name);
        self.site.iter().find(|s| battle_name(&s.name) == name)
    }
}

/// Files the upcoming jam that `key`'s file continues under that key, with its staff and results.
async fn refresh_event(
    conn: &mut PgConnection,
    key: &str,
    cx: &Context<'_>,
    refreshed: &mut Refreshed,
) -> Result<(), ImportError> {
    let event = &cx.data.events[key];
    let upcoming_key = upcoming::data_key(event.upcoming.as_deref().unwrap_or_default());
    let Some(id) = db::dataset::live_event(conn, &upcoming_key).await? else {
        let why = format!("{key}: {upcoming_key} is no longer on the site");
        refreshed.skipped.push(why);
        return Ok(());
    };
    // Its results make it a record, shown like every jam the import writes, even one the
    // publish checklist kept as a draft while it was to come.
    db::dataset::set_imported(conn, id, key, EventStatus::Published).await?;
    add_staff(conn, id, event, cx).await?;
    let jam = Jam {
        key,
        event,
        id,
        site: db::dataset::site_battles(conn, id).await?,
    };
    write_results(conn, &jam, cx, refreshed).await?;
    remove_not_held(conn, &jam, refreshed).await?;
    refreshed.events += 1;
    Ok(())
}

/// Writes each battle's results into the site's battle of that name, or a new one; a battle
/// someone entered on the site is left alone.
async fn write_results(
    conn: &mut PgConnection,
    jam: &Jam<'_>,
    cx: &Context<'_>,
    refreshed: &mut Refreshed,
) -> Result<(), ImportError> {
    for battle in &jam.event.battles {
        let skipped = match jam.battle(&battle.name) {
            Some(site) if site.entered => {
                vec![format!("battle {}: entered on the site", site.name)]
            }
            Some(site) => {
                // The site shows a bracket's rounds from its size.
                if let Some(size) = battle.bracket_size.and_then(|s| i16::try_from(s).ok()) {
                    db::dataset::set_bracket_size(conn, site.id, size).await?;
                }
                insert_results(conn, site.id, battle, cx).await?
            }
            None => {
                refreshed.battles_added += 1;
                insert_battle(conn, jam.id, battle, cx).await?
            }
        };
        let key = jam.key;
        refreshed
            .skipped
            .extend(skipped.into_iter().map(|why| format!("{key}: {why}")));
    }
    Ok(())
}

/// Removes the site's battles the file says weren't held, unless someone entered them.
async fn remove_not_held(
    conn: &mut PgConnection,
    jam: &Jam<'_>,
    refreshed: &mut Refreshed,
) -> sqlx::Result<()> {
    let key = jam.key;
    for name in &jam.event.not_held {
        match jam.battle(name) {
            Some(SiteBattle {
                id, entered: false, ..
            }) => {
                db::battles::delete(&mut *conn, *id).await?;
                refreshed.battles_removed += 1;
            }
            Some(_) => refreshed.skipped.push(format!(
                "{key}: battle {name} was entered on the site; kept"
            )),
            None => refreshed
                .skipped
                .push(format!("{key}: no battle {name} on the site to remove")),
        }
    }
    Ok(())
}

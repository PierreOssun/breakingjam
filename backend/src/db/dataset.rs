//! Rows the curated `data/` import writes inside one transaction, besides jams, battles and entries,
//! and the keys of those it wrote before.

use std::collections::{BTreeMap, BTreeSet};

use chrono::NaiveDate;
use sqlx::PgConnection;
use uuid::Uuid;

use crate::{
    dataset::{CrewRecord, DancerRecord},
    domain::{battle::StaffRole, dancer::default_look, event::EventStatus},
};

/// A dancer from `dancers.toml`, entered as a seed admin's: notable (§4 "Dancer identity").
pub async fn insert_dancer(
    conn: &mut PgConnection,
    key: &str,
    dancer: &DancerRecord,
    created_by: Uuid,
) -> sqlx::Result<Uuid> {
    let id = Uuid::now_v7();
    let avatar = dancer.look.and_then(|look| default_look(id, look));
    sqlx::query!(
        "insert into dancers (id, data_key, dancer_name, aliases, country, country2, avatar, source, notable, created_by)
         values ($1, $2, $3, $4, $5, $6, $7, 'seed', true, $8)",
        id,
        key,
        dancer.name,
        &dancer.aliases,
        dancer.country,
        dancer.country2,
        avatar,
        created_by,
    )
    .execute(conn)
    .await?;
    Ok(id)
}

/// A crew from `crews.toml`, under its key.
pub async fn insert_crew(
    conn: &mut PgConnection,
    key: &str,
    crew: &CrewRecord,
) -> sqlx::Result<Uuid> {
    let id = Uuid::now_v7();
    sqlx::query!(
        "insert into crews (id, data_key, name, country) values ($1, $2, $3, $4)",
        id,
        key,
        crew.name,
        crew.country,
    )
    .execute(conn)
    .await?;
    Ok(id)
}

/// The dancer is in the crew, since an unknown date.
pub async fn add_membership(
    conn: &mut PgConnection,
    dancer_id: Uuid,
    crew_id: Uuid,
) -> sqlx::Result<()> {
    sqlx::query!(
        "insert into crew_memberships (dancer_id, crew_id) values ($1, $2) on conflict do nothing",
        dancer_id,
        crew_id,
    )
    .execute(conn)
    .await?;
    Ok(())
}

/// The dancer judged, DJed or MCed the jam.
pub async fn add_staff(
    conn: &mut PgConnection,
    event_id: Uuid,
    dancer_id: Uuid,
    role: StaffRole,
) -> sqlx::Result<()> {
    sqlx::query!(
        "insert into event_staff (event_id, dancer_id, role) values ($1, $2, $3) on conflict do nothing",
        event_id,
        dancer_id,
        role as StaffRole,
    )
    .execute(conn)
    .await?;
    Ok(())
}

/// The ids of the dancers an earlier import wrote, by key; a merged one's is the page it went into.
pub async fn dancer_keys(conn: &mut PgConnection) -> sqlx::Result<BTreeMap<String, Uuid>> {
    let rows = sqlx::query!(
        r#"select data_key as "key!", coalesce(merged_into_id, id) as "id!"
           from dancers where data_key is not null"#
    )
    .fetch_all(conn)
    .await?;
    Ok(rows.into_iter().map(|r| (r.key, r.id)).collect())
}

/// The ids of the crews an earlier import wrote, by key.
pub async fn crew_keys(conn: &mut PgConnection) -> sqlx::Result<BTreeMap<String, Uuid>> {
    let rows =
        sqlx::query!(r#"select data_key as "key!", id from crews where data_key is not null"#)
            .fetch_all(conn)
            .await?;
    Ok(rows.into_iter().map(|r| (r.key, r.id)).collect())
}

/// The keys of the jams an earlier import wrote.
pub async fn event_keys(conn: &mut PgConnection) -> sqlx::Result<Vec<String>> {
    sqlx::query_scalar!(r#"select data_key as "key!" from events where data_key is not null"#)
        .fetch_all(conn)
        .await
}

/// The keys of the jams an earlier import wrote that the site hasn't deleted.
pub async fn live_event_keys(conn: &mut PgConnection) -> sqlx::Result<Vec<String>> {
    sqlx::query_scalar!(
        r#"select data_key as "key!" from events where data_key is not null and deleted_at is null"#
    )
    .fetch_all(conn)
    .await
}

/// The live jam an import wrote under `key`.
pub async fn live_event(conn: &mut PgConnection, key: &str) -> sqlx::Result<Option<Uuid>> {
    sqlx::query_scalar!(
        "select id from events where data_key = $1 and deleted_at is null",
        key
    )
    .fetch_optional(conn)
    .await
}

/// Gives the battle the bracket size its results need, unless the site set one.
pub async fn set_bracket_size(
    conn: &mut PgConnection,
    battle_id: Uuid,
    size: i16,
) -> sqlx::Result<()> {
    sqlx::query!(
        "update battles set bracket_size = coalesce(bracket_size, $2) where id = $1",
        battle_id,
        size
    )
    .execute(conn)
    .await?;
    Ok(())
}

/// A battle as a refresh sees it: its id, name and whether anyone entered it on the site.
pub struct SiteBattle {
    /// Primary key.
    pub id: Uuid,
    /// Display name.
    pub name: String,
    /// Whether it has entries, which a refresh never replaces.
    pub entered: bool,
}

/// The jam's battles in display order.
pub async fn site_battles(
    conn: &mut PgConnection,
    event_id: Uuid,
) -> sqlx::Result<Vec<SiteBattle>> {
    sqlx::query_as!(
        SiteBattle,
        r#"select b.id, b.name,
                  exists (select 1 from entries e where e.battle_id = b.id) as "entered!"
           from battles b where b.event_id = $1 order by b.position, b.id"#,
        event_id
    )
    .fetch_all(conn)
    .await
}

/// The name and first day of every live jam without a key: written by hand, or imported before
/// jams had keys.
pub async fn unkeyed_events(
    conn: &mut PgConnection,
) -> sqlx::Result<BTreeSet<(String, NaiveDate)>> {
    let rows = sqlx::query!(
        "select name, starts_on from events where data_key is null and deleted_at is null"
    )
    .fetch_all(conn)
    .await?;
    Ok(rows.into_iter().map(|r| (r.name, r.starts_on)).collect())
}

/// Files a jam the import just wrote under its key, in its status: it arrives published (or a
/// draft the publish checklist holds back), not via review.
pub async fn set_imported(
    conn: &mut PgConnection,
    event_id: Uuid,
    key: &str,
    status: EventStatus,
) -> sqlx::Result<()> {
    sqlx::query!(
        "update events set status = $3, data_key = $2 where id = $1",
        event_id,
        key,
        status as EventStatus,
    )
    .execute(conn)
    .await?;
    Ok(())
}

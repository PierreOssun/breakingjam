use std::fs;

use breakingjam::dataset::{
    import::insert_all,
    load,
    refresh::refresh_all,
    upcoming::{self, UpcomingJam},
};
use chrono::NaiveDate;
use sqlx::PgPool;
use uuid::Uuid;

/// The jam as `upcoming.toml` announced it, before its categories were all known: a draft, since
/// it gives no Instagram link or email.
const UPCOMING: &str = r#"
[[jams]]
key = "leuven-jam-2025"
name = "Leuven Jam 2025"
starts_on = "2025-11-22"
ends_on = "2025-11-22"
timezone = "Europe/Brussels"
city = "Leuven"
country = "BE"
lat = 50.8815
lng = 4.7138
battles = [
  { name = "1v1 Bboy", format = "team", team_size = 1, gender = "bboy", age = "na" },
  { name = "2v2", format = "team", team_size = 2, gender = "mixed", age = "na" },
  { name = "Footwork", format = "team", team_size = 1, gender = "mixed", age = "na" },
  { name = "Battles to be announced", format = "na", gender = "mixed", age = "na" },
]
"#;

/// The jam once over: a bracket for the 1v1, a kids battle the site didn't list, a judge, and two
/// battles that weren't held. Footwork was held, but its result is unknown.
const RESULTS: &str = r#"name = "Leuven Jam 2025"
upcoming = "leuven-jam-2025"
not_held = ["2v2", "Battles to be announced"]
starts_on = 2025-11-22
timezone = "Europe/Brussels"
city = "Leuven"
country = "BE"
judges = ["storm"]

[[battles]]
key = "bboy"
name = "1V1 BBOY"
gender = "bboy"
bracket_size = 4
matches = [
  { round = "top4", a = "cis", b = "nabs", winner = "cis" },
  { round = "top4", a = "spinx", b = "kid-fresh", winner = "spinx" },
  { round = "final", a = "cis", b = "spinx", winner = "cis" },
]

[[battles]]
key = "kids"
name = "Kids"
gender = "mixed"
age = "kids"
results = [{ entrant = "lion", reached = "winner" }]
"#;

/// A data folder with the jam's results and the dancers they name.
fn data_dir() -> std::path::PathBuf {
    let dir = std::env::temp_dir().join(format!("breakingjam-refresh-{}", Uuid::now_v7()));
    fs::create_dir_all(dir.join("series")).unwrap();
    fs::create_dir_all(dir.join("events/leuven-jam")).unwrap();
    fs::write(
        dir.join("series/leuven-jam.toml"),
        "name = \"Leuven Jam\"\n",
    )
    .unwrap();
    fs::write(dir.join("events/leuven-jam/2025.toml"), RESULTS).unwrap();
    fs::write(dir.join("upcoming.toml"), UPCOMING).unwrap();
    fs::write(
        dir.join("dancers.toml"),
        r#"cis = { name = "Cis", country = "BE" }
nabs = { name = "Nabs", country = "BE" }
spinx = { name = "Spinx", country = "BE" }
kid-fresh = { name = "Kid Fresh", country = "BE" }
lion = { name = "Lion", country = "BE" }
storm = { name = "Storm", country = "DE" }
"#,
    )
    .unwrap();
    fs::write(dir.join("crews.toml"), "").unwrap();
    dir
}

async fn team(pool: &PgPool) -> Uuid {
    let id = Uuid::now_v7();
    sqlx::query!(
        "insert into app_users (id, email, display_name, role) values ($1, 'team@example.com', 'Team', 'seed_admin')",
        id
    )
    .execute(pool)
    .await
    .unwrap();
    id
}

/// Writes the upcoming jam as an import did before it happened, and returns its id.
async fn announce(pool: &PgPool, jams: &[UpcomingJam], team: Uuid) -> Uuid {
    let before = NaiveDate::from_ymd_opt(2025, 11, 1).unwrap();
    let mut tx = pool.begin().await.unwrap();
    upcoming::insert(&mut tx, jams, team, before).await.unwrap();
    tx.commit().await.unwrap();
    sqlx::query_scalar!("select id from events where data_key = 'upcoming:leuven-jam-2025'")
        .fetch_one(pool)
        .await
        .unwrap()
}

/// The jam's battles in display order, each with its entries and matches.
async fn battles(pool: &PgPool, event_id: Uuid) -> Vec<(String, i64, i64)> {
    sqlx::query!(
        r#"select name,
                  (select count(*) from entries e where e.battle_id = b.id) as "entries!",
                  (select count(*) from battle_matches m where m.battle_id = b.id) as "matches!"
           from battles b where event_id = $1 order by position"#,
        event_id
    )
    .fetch_all(pool)
    .await
    .unwrap()
    .into_iter()
    .map(|r| (r.name, r.entries, r.matches))
    .collect()
}

#[sqlx::test]
async fn adds_the_results_to_the_upcoming_jam_once(pool: PgPool) {
    let dir = data_dir();
    let (data, unreadable) = load(&dir);
    let jams = upcoming::load(&dir).unwrap();
    let to_write = upcoming::to_write(&dir, &data).unwrap();
    fs::remove_dir_all(&dir).unwrap();
    assert!(unreadable.is_empty(), "{unreadable:?}");
    assert!(to_write.is_empty(), "its results file holds the jam now");
    let team = team(&pool).await;
    let id = announce(&pool, &jams, team).await;

    let mut tx = pool.begin().await.unwrap();
    let imported = insert_all(&mut tx, &data, team).await.unwrap();
    let refreshed = refresh_all(&mut tx, &data, team).await.unwrap();
    tx.commit().await.unwrap();

    assert_eq!(imported.events, 0, "import leaves it to refresh");
    assert_eq!(
        imported.skipped,
        ["leuven-jam/2025: continues an upcoming jam; `data refresh` writes it"]
    );
    assert_eq!(
        (
            refreshed.events,
            refreshed.battles_added,
            refreshed.battles_removed
        ),
        (1, 1, 2)
    );
    assert!(refreshed.skipped.is_empty(), "{:?}", refreshed.skipped);
    let jam = sqlx::query!(
        r#"select data_key, status::text as "status!" from events where id = $1"#,
        id
    )
    .fetch_one(&pool)
    .await
    .unwrap();
    assert_eq!(
        (jam.data_key.as_deref(), jam.status.as_str()),
        (Some("leuven-jam/2025"), "published")
    );
    let size = sqlx::query_scalar!(
        "select bracket_size from battles where event_id = $1 and name = '1v1 Bboy'",
        id
    )
    .fetch_one(&pool)
    .await
    .unwrap();
    assert_eq!(
        size,
        Some(4),
        "the site shows the bracket's rounds from its size"
    );
    assert_eq!(
        battles(&pool, id).await,
        [
            ("1v1 Bboy".to_owned(), 4, 3),
            ("Footwork".to_owned(), 0, 0),
            ("Kids".to_owned(), 1, 0),
        ]
    );
    let staff = sqlx::query_scalar!(
        r#"select count(*) as "n!" from event_staff where event_id = $1"#,
        id
    )
    .fetch_one(&pool)
    .await
    .unwrap();
    assert_eq!(staff, 1);

    let mut tx = pool.begin().await.unwrap();
    let again = refresh_all(&mut tx, &data, team).await.unwrap();
    let imported = insert_all(&mut tx, &data, team).await.unwrap();
    tx.commit().await.unwrap();
    assert_eq!((again.events, imported.events), (0, 0));
}

#[sqlx::test]
async fn leaves_a_battle_entered_on_the_site_alone(pool: PgPool) {
    let dir = data_dir();
    let (data, _) = load(&dir);
    let jams = upcoming::load(&dir).unwrap();
    fs::remove_dir_all(&dir).unwrap();
    let team = team(&pool).await;
    let id = announce(&pool, &jams, team).await;
    // Someone entered the 1v1 and the 2v2 on the site.
    sqlx::query!(
        "insert into entries (id, battle_id, team_name)
         select gen_random_uuid(), id, 'Walk-in' from battles
         where event_id = $1 and name in ('1v1 Bboy', '2v2')",
        id
    )
    .execute(&pool)
    .await
    .unwrap();

    let mut tx = pool.begin().await.unwrap();
    let refreshed = refresh_all(&mut tx, &data, team).await.unwrap();
    tx.commit().await.unwrap();

    assert_eq!(
        refreshed.skipped,
        [
            "leuven-jam/2025: battle 1v1 Bboy: entered on the site",
            "leuven-jam/2025: battle 2v2 was entered on the site; kept",
        ]
    );
    assert_eq!(
        battles(&pool, id).await,
        [
            ("1v1 Bboy".to_owned(), 1, 0),
            ("2v2".to_owned(), 1, 0),
            ("Footwork".to_owned(), 0, 0),
            ("Kids".to_owned(), 1, 0),
        ]
    );
}

#[sqlx::test]
async fn a_jam_whose_upcoming_one_the_site_deleted_is_imported_anew(pool: PgPool) {
    let dir = data_dir();
    let (data, _) = load(&dir);
    let jams = upcoming::load(&dir).unwrap();
    fs::remove_dir_all(&dir).unwrap();
    let team = team(&pool).await;
    let id = announce(&pool, &jams, team).await;
    sqlx::query!("update events set deleted_at = now() where id = $1", id)
        .execute(&pool)
        .await
        .unwrap();

    let mut tx = pool.begin().await.unwrap();
    let refreshed = refresh_all(&mut tx, &data, team).await.unwrap();
    let imported = insert_all(&mut tx, &data, team).await.unwrap();
    tx.commit().await.unwrap();

    assert_eq!((refreshed.events, imported.events), (0, 1));
    assert!(refreshed.skipped.is_empty(), "{:?}", refreshed.skipped);
    let key = sqlx::query_scalar!("select data_key from events where deleted_at is null")
        .fetch_one(&pool)
        .await
        .unwrap();
    assert_eq!(key.as_deref(), Some("leuven-jam/2025"));
}

use once_cell::sync::OnceCell;
use sqlx::{PgPool, postgres::PgPoolOptions};

pub static DB_POOL: OnceCell<PgPool> = OnceCell::new();

pub async fn init_db() {
    let url = std::env::var("DATABASE_URL").expect("DATABASE_URL not set");

    let pool = PgPoolOptions::new()
        .max_connections(5)
        .connect(&url)
        .await
        .expect("Failed to connect DB");

    DB_POOL.set(pool).ok();
}

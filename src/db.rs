use once_cell::sync::Lazy;
use sqlx::PgPool;

pub static DB_POOL: Lazy<PgPool> = Lazy::new(|| {
    let url = std::env::var("DATABASE_URL").expect("DATABASE_URL not set");
    tokio::runtime::Handle::current().block_on(async {
        PgPool::connect(&url).await.expect("Failed to connect to PostgreSQL")
    })
});
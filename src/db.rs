use sqlx::PgPool;

pub async fn create_pool(pg_url: &str) -> PgPool {
    PgPool::connect(pg_url)
        .await
        .expect("Failed to connect to PostgreSQL")
}

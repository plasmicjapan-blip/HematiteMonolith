pub mod chat;

use axum::Router;
use sqlx::PgPool;

pub fn routes() -> Router<PgPool> {
    chat::routes()
}

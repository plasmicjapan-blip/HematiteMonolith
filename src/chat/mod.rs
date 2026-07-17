pub mod chat;

use axum::Router;
use sqlx::PgPool;
use crate::chat::chat::AppConfig;

pub fn routes(cfg:AppConfig) -> Router<PgPool> {
    chat::routes(cfg)
}

use axum::{Router, routing::{post}};

pub mod notify;
use sqlx::PgPool;

pub fn routes() -> Router<PgPool> {
    notify::routes()
}

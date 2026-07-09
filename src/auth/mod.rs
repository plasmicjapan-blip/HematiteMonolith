use axum::{Router, routing::{post, get}};

pub mod login;
pub mod me;
use sqlx::PgPool;

pub fn routes() -> Router<PgPool> {
    Router::new()
        .route("/login", post(login::handler))
        .route("/me", get(me::handler))
}

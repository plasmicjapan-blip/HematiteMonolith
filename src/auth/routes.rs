use axum::{Router, routing::{post, get}};

pub mod login;
pub mod me;


pub fn routes() -> Router {
    Router::new()
        .route("/login", post(login::handler))
        .route("/me", get(me::handler))
}

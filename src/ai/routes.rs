use axum::{Router, routing::post};
use crate::ai::ai::call_ai;

pub fn routes() -> Router {
    Router::new()
        .route("/ai", post(call_ai))
}

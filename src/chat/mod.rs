use axum::{Router, routing::{post, get}};

pub mod chat;

pub fn routes() -> Router {
    Router::new()
        .route("/", post(chat::chat_handler))
}

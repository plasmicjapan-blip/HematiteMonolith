pub mod chat;

use axum::Router;
use crate::chat::chat::AppConfig;

pub fn routes(cfg:AppConfig) -> Router {
    chat::routes(cfg)
}

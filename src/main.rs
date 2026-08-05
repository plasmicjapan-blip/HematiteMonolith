mod ai;
mod router;
mod db;

mod auth;
mod chat;
mod sales;
mod service;
mod transport;
mod backoffice;
mod notify;
mod vosk;

mod handlers;
use dotenvy::dotenv;

use std::env;
use std::sync::{Arc, Mutex};
use crate::chat::chat::AppConfig;

#[tokio::main]
async fn main() {
    dotenv().ok();

    tracing_subscriber::fmt::init();

    tracing::info!("Hematite starting...");

  
    let port = env::var("PORT").unwrap_or("5050".to_string());
    let cfg = AppConfig {
        ai_enabled: true,
        ws_enabled: true,
    };



    let app = router::create_app(cfg);

    let listener = tokio::net::TcpListener::bind(format!("0.0.0.0:{}", port))
        .await
        .unwrap();

    tracing::info!("Listening on 0.0.0.0:{}", port);

    axum::serve(listener, app).await.unwrap();
}

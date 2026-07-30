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
use sqlx::PgPool;
use std::env;
use std::sync::{Arc, Mutex};
use crate::chat::chat::AppConfig;

#[tokio::main]
async fn main() {
    dotenv().ok();
    println!("DATABASE_URL = {:?}", std::env::var("DATABASE_URL"));

    tracing_subscriber::fmt::init();

    tracing::info!("Hematite starting...");

    let pg_url = env::var("DATABASE_URL").unwrap();
    let port = env::var("PORT").unwrap_or("5050".to_string());
    let cfg = AppConfig {
        ai_enabled: true,
        ws_enabled: true,
    };
    let pool: PgPool = db::create_pool(&pg_url).await;
    tracing::info!("Connected to PostgreSQL");


    let app = router::create_app(cfg)
        .with_state(pool);

    let listener = tokio::net::TcpListener::bind(format!("0.0.0.0:{}", port))
        .await
        .unwrap();

    tracing::info!("Listening on 0.0.0.0:{}", port);

    axum::serve(listener, app).await.unwrap();
}

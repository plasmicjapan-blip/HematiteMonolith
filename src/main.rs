mod ai;
mod router;
mod db;

mod auth;
mod chat;
mod sales;
mod service;
mod transport;
mod backoffice;
mod whisper;
mod notify;
use dotenvy::dotenv;
use sqlx::PgPool;
use std::env;
use crate::chat::chat::AppConfig;
use whisper_rs::WhisperContext;
use crate::whisper::realtime::WhisperShared;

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

    let whisper_ctx = WhisperContext::new("models/ggml-tiny.en-q5_1.bin")
        .expect("Failed to load Whisper model");

    let whisper_shared = WhisperShared {
        ctx: std::sync::Arc::new(whisper_ctx),
    };

    let app = router::create_app(cfg)
        .layer(axum::Extension(whisper_shared))
        .with_state(pool);

    let listener = tokio::net::TcpListener::bind(format!("0.0.0.0:{}", port))
        .await
        .unwrap();

    tracing::info!("Listening on 0.0.0.0:{}", port);

    axum::serve(listener, app).await.unwrap();
}

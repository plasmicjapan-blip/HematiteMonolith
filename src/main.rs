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
use crate::db::init_db;
use crate::chat::chat::AppConfig;
use axum::Router;

#[tokio::main]
async fn main() {
    // .env 読み込み
    dotenv().ok();

    // ログ初期化
    tracing_subscriber::fmt::init();
    tracing::info!("Hematite starting...");

    // DB 初期化（失敗しても Axum は起動）
    init_db().await;

    // 設定
    let cfg = AppConfig {
        ai_enabled: true,
        ws_enabled: true,
    };

    // メインアプリ（WebSocket, 認証, etc）
    let app_main = router::create_app(cfg);

    // AI API ルート
    let app_ai = ai::ai::routes();

    // ルーター統合
    let app = Router::new()
        .nest("/ai", app_ai)
        .merge(app_main);

    // ポート
    let port = env::var("PORT").unwrap_or("5050".to_string());

    let listener = tokio::net::TcpListener::bind(format!("0.0.0.0:{}", port))
        .await
        .unwrap();

    tracing::info!("Listening on 0.0.0.0:{}", port);

    axum::serve(listener, app).await.unwrap();
}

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
use crate::chat::routes;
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


    // メインアプリ（WebSocket, 認証, etc）
    let app_main = router::create_app();

    // ルーター統合
    let app = Router::new()
        .merge(chat::routes::routes())
        .merge(app_main);

    // ポート
    let port = env::var("PORT").unwrap_or("5050".to_string());

    let listener = tokio::net::TcpListener::bind(format!("0.0.0.0:{}", port))
        .await
        .unwrap();

    tracing::info!("Listening on 0.0.0.0:{}", port);

    axum::serve(listener, app).await.unwrap();
}

use axum::{
    routing::{get, get_service},
    Router,
    response::{Html, IntoResponse},
    Json,
};
use serde_json::json;
use tracing_subscriber;
use dotenvy::dotenv;
use std::env;
use tower_http::cors::{CorsLayer, Any};
use tower_http::services::ServeDir;

mod auth;
mod chat;
mod backoffice;
mod construction;
mod sales;
mod service;
mod transport;

use sqlx::PgPool;

#[tokio::main]
async fn main() {
    dotenv().ok();
    tracing_subscriber::fmt::init();
    tracing::info!("Hematite starting...");

    let cors = CorsLayer::new()
        .allow_origin(Any)
        .allow_methods(Any)
        .allow_headers(Any);

    let pg_url = env::var("POSTGRES_URL").unwrap_or_default();
    let port = env::var("PORT").unwrap_or("5050".to_string());

    if !pg_url.is_empty() {
        let _pg_pool = PgPool::connect(&pg_url)
            .await
            .expect("Failed to connect to PostgreSQL");
        tracing::info!("Connected to PostgreSQL");
    }

    // -------------------------
    // API
    // -------------------------
    async fn status_handler() -> Json<serde_json::Value> {
        Json(json!({
            "service": "hematite",
            "status": "ok"
        }))
    }

    // -------------------------
    // SPA fallback
    // -------------------------
    // 静的ファイル
    let dist = env::var("FRONT_DIST").expect("FRONT_DIST must be set");

    let static_files = get_service(ServeDir::new(dist.clone()))
        .handle_error(|e| async move {
            (
                axum::http::StatusCode::INTERNAL_SERVER_ERROR,
                format!("Unhandled internal error: {}", e),
            )
        });

    // SPA fallback
    async fn spa_fallback() -> impl IntoResponse {
        let dist = env::var("FRONT_DIST").expect("FRONT_DIST must be set");
        let index_path = format!("{}/index.html", dist);

        Html(
            std::fs::read_to_string(index_path)
                .expect("index.html not found"),
        )
    }
    // -------------------------
    // Router
    // -------------------------
    let app = Router::new()
        // API
        .nest("/api/auth", auth::routes())
        .nest("/api/chat", chat::routes())
        .route("/api/status", get(status_handler))
        .nest("/api/construction", construction::routes())
        .nest("/api/transport", transport::routes())
        .nest("/api/sales", sales::routes())
        .nest("/api/backoffice", backoffice::routes())
        .nest("/api/service", service::routes())

        // CORS
        .layer(cors)

        // 静的ファイル（/app 配下）
        .nest_service("/app", static_files)

        // SPA fallback（最重要）
        .fallback(get(spa_fallback))

        // root redirect
        .route("/", get(|| async {
            Html(
                r#"
                <form id='f' action='/app'></form>
                <script>document.getElementById('f').submit()</script>
                "#
            )
        }));

    let listener = tokio::net::TcpListener::bind(format!("0.0.0.0:{}", port))
        .await
        .unwrap();

    tracing::info!("Listening on 0.0.0.0:{}", port);

    axum::serve(listener, app).await.unwrap();
}

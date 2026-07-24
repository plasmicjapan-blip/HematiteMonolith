use axum::{
    Router,
    routing::{post, get},
    response::Html,
    Extension,
};
use tower_http::cors::{CorsLayer, Any};
use tower_http::services::ServeDir;
use crate::{auth, chat, sales, service, transport, backoffice, ai};
use sqlx::PgPool;
use crate::notify::ws::ws_handler as notify_ws_handler;
use crate::whisper::file::transcribe_file;
use crate::whisper::realtime::{ws_entry, WhisperShared};
use whisper_rs::WhisperContext;
use crate::chat::chat::{ws_handler, AppConfig};

pub async fn spa_fallback() -> Html<String> {
    Html(std::fs::read_to_string("front/dist/index.html").unwrap())
}

pub fn create_app(cfg:AppConfig) -> Router<PgPool> {
    let cors = CorsLayer::new()
        .allow_origin(Any)
        .allow_methods(Any)
        .allow_headers(Any);

    Router::<PgPool>::new()
        .nest("/api/auth", auth::routes())
        .nest("/api/chat", chat::routes(cfg))
        .nest("/api/sales", sales::routes())
        .nest("/api/service", service::routes())
        .nest("/api/transport", transport::routes())
        .nest("/api/backoffice", backoffice::routes())
        .nest("/api/ai", ai::ai::routes())
        .route("/api/whisper/file", post(transcribe_file))
        .route("/api/whisper/ws", get(ws_entry))
        .route("/api/notify/ws", get(notify_ws_handler))
        .layer(cors)
        .nest_service("/assets", ServeDir::new("front/dist/assets"))
        // .nest_service("/", ServeDir::new("front/public"))
        .route("/app", get(spa_fallback))
        .route("/app/*path", get(spa_fallback))
        .fallback(get(spa_fallback))
        .route("/", get(|| async {
            Html(
                r#"
                <form id='f' action='/app'></form>
                <script>document.getElementById('f').submit()</script>
                "#
            )
        }))
}

use axum::{
    Router,
    routing::{post, get},
    response::Html,
};
use tower_http::cors::{CorsLayer, Any};
use tower_http::services::ServeDir;
use crate::{auth, chat, sales, service, transport, backoffice, ai};
use crate::notify::ws::ws_handler as notify_ws_handler;
use crate::chat::chat::{ AppConfig};
use crate::handlers::audio::audio_route;


pub async fn spa_fallback() -> Html<String> {
let path = format!("{}/front/dist/index.html", env!("CARGO_MANIFEST_DIR"));
    Html(std::fs::read_to_string(
        path
    ).unwrap())
}

pub fn create_app(cfg:AppConfig) -> Router {

    let cors = CorsLayer::new()
        .allow_origin(Any)
        .allow_methods(Any)
        .allow_headers(Any);

    Router::new()
        .nest("/api/auth", auth::routes())
        .nest("/api/chat", chat::routes(cfg))
        .nest("/api/sales", sales::routes())
        .nest("/api/service", service::routes())
        .nest("/api/transport", transport::routes())
        .nest("/api/backoffice", backoffice::routes())
        .nest("/api/ai", ai::ai::routes())
        .route("/api/vosk/audio", post(audio_route))
        .route("/api/notify/ws", get(notify_ws_handler))
        .layer(cors)
        .nest_service(
            "/assets",
            ServeDir::new(format!("{}/front/dist/assets", env!("CARGO_MANIFEST_DIR")))
        )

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

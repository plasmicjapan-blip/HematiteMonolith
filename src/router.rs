use axum::{
    Router,
    routing::get,
    response::Html,
};
use tower_http::cors::{CorsLayer, Any};
use tower_http::services::ServeDir;
use crate::{auth, chat, sales, service, transport, backoffice, ai};
use sqlx::PgPool;
use crate::chat::chat::AppConfig;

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
        .layer(cors)
        .nest_service("/assets", ServeDir::new("front/dist/assets"))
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

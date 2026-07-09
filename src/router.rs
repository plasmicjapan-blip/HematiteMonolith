use axum::{
    Router,
    routing::get,
    response::Html,
};
use tower_http::{
    cors::{CorsLayer, Any},
    services::ServeDir,
};
use axum::routing::get_service;

use crate::{
    auth,
    chat,
    sales,
    service,
    transport,
    backoffice,
};

use sqlx::PgPool;

pub fn create_app() -> Router<PgPool> {
    let dist = "front/dist".to_string();
    let cors = CorsLayer::new()
        .allow_origin(Any)
        .allow_methods(Any)
        .allow_headers(Any);

    let static_files = get_service(ServeDir::new(dist.clone()))
        .handle_error(|e| async move {
            (
                axum::http::StatusCode::INTERNAL_SERVER_ERROR,
                format!("Unhandled internal error: {}", e),
            )
        });

    let spa_fallback = move || async move {
        let index_path = format!("{}/index.html", dist);
        Html(std::fs::read_to_string(index_path).unwrap())
    };

    Router::<PgPool>::new()
        .nest("/api/auth", auth::routes())
        .nest("/api/chat", chat::routes())
        .nest("/api/sales", sales::routes())
        .nest("/api/service", service::routes())
        .nest("/api/transport", transport::routes())
        .nest("/api/backoffice", backoffice::routes())
        .layer(cors)
        .nest_service("/app", static_files)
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

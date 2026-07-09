use axum::{Router, routing::get};

pub mod photos;
pub mod reports;
pub mod routes;
pub mod sites;
pub mod tasks;
use sqlx::PgPool;

pub fn routes() -> Router<PgPool> {
    Router::new()
        .route("/photos", get(photos::get_photos))
        .route("/reports", get(reports::get_reports))
        .route("/routes", get(routes::get_routes))
        .route("/sites", get(sites::get_sites))
        .route("/tasks", get(tasks::get_tasks))
}

use axum::{Router, routing::{get, post}};
use sqlx::PgPool;

pub mod customers;
pub mod daily_report;
pub mod deals;
pub mod quotes;
pub mod notes;

pub fn routes() -> Router<PgPool> {
    Router::new()
        .route("/customers", get(customers::get_customers))
        .route("/daily-report", get(daily_report::get_daily_report))
        .route("/deals", get(deals::get_deals))
        .route("/quotes", get(quotes::get_quotes))
        .route("/notes", get(notes::get_notes))
        .route("/notes", post(notes::create_note))
}

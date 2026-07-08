use axum::{Router, routing::get};

pub mod customers;
pub mod daily_report;
pub mod deals;
pub mod quotes;

pub fn routes() -> Router {
    Router::new()
        .route("/customers", get(customers::get_customers))
        .route("/daily-report", get(daily_report::get_daily_report))
        .route("/deals", get(deals::get_deals))
        .route("/quotes", get(quotes::get_quotes))
}

use axum::{Router, routing::get};

pub mod billing;
pub mod booking;
pub mod clients;
pub mod contracts;
pub mod customers;
pub mod daily_report;
pub mod sales;
pub mod stock;
use sqlx::PgPool;

pub fn routes() -> Router<PgPool> {
    Router::new()
        .route("/billing", get(billing::get_billing))
        .route("/booking", get(booking::get_booking))
        .route("/clients", get(clients::get_clients))
        .route("/contracts", get(contracts::get_contracts))
        .route("/customers", get(customers::get_customers))
        .route("/daily-report", get(daily_report::get_daily_report))
        .route("/sales", get(sales::get_sales))
        .route("/stock", get(stock::get_stock))
}

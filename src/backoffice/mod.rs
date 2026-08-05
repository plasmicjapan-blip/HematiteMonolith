use axum::{Router, routing::get};

pub mod accounting;
pub mod attendance;
pub mod billing;
pub mod contracts;
pub mod customers;
pub mod payroll;


pub fn routes() -> Router {
    Router::new()
        .route("/accounting", get(accounting::get_accounting))
        .route("/attendance", get(attendance::get_attendance))
        .route("/billing", get(billing::get_billing))
        .route("/contracts", get(contracts::get_contracts))
        .route("/customers", get(customers::get_customers))
        .route("/payroll", get(payroll::get_payroll))
}

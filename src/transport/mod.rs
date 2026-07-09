use axum::{Router, routing::get};

pub mod attendance;
pub mod billing;
pub mod daily_report;
pub mod dispatch;
pub mod drivers;
pub mod loads;
pub mod routes;
use sqlx::PgPool;

pub fn routes() -> Router<PgPool> {
    Router::new()
        .route("/attendance", get(attendance::get_attendance))
        .route("/billing", get(billing::get_billing))
        .route("/daily-report", get(daily_report::get_daily_report))
        .route("/dispatch", get(dispatch::get_dispatch))
        .route("/drivers", get(drivers::get_drivers))
        .route("/loads", get(loads::get_loads))
        .route("/routes", get(routes::get_routes))
}

use axum::Json;
use serde_json::json;

pub async fn get_daily_report() -> Json<serde_json::Value> {
    Json(json!({
        "module": "service",
        "feature": "daily-report",
        "status": "ok"
    }))
}

use axum::Json;
use serde_json::json;

pub async fn get_reports() -> Json<serde_json::Value> {
    Json(json!({
        "module": "construction",
        "feature": "reports",
        "status": "ok"
    }))
}

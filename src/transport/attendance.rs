use axum::Json;
use serde_json::json;

pub async fn get_attendance() -> Json<serde_json::Value> {
    Json(json!({
        "module": "transport",
        "feature": "attendance",
        "status": "ok"
    }))
}

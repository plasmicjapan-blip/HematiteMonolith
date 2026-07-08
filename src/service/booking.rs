use axum::Json;
use serde_json::json;

pub async fn get_booking() -> Json<serde_json::Value> {
    Json(json!({
        "module": "service",
        "feature": "booking",
        "status": "ok"
    }))
}

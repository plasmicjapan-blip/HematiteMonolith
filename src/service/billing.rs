use axum::Json;
use serde_json::json;

pub async fn get_billing() -> Json<serde_json::Value> {
    Json(json!({
        "module": "service",
        "feature": "billing",
        "status": "ok"
    }))
}

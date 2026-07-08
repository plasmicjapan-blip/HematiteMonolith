use axum::Json;
use serde_json::json;

pub async fn get_drivers() -> Json<serde_json::Value> {
    Json(json!({
        "module": "transport",
        "feature": "drivers",
        "status": "ok"
    }))
}

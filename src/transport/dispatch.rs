use axum::Json;
use serde_json::json;

pub async fn get_dispatch() -> Json<serde_json::Value> {
    Json(json!({
        "module": "transport",
        "feature": "dispatch",
        "status": "ok"
    }))
}

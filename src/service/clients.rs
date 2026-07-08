use axum::Json;
use serde_json::json;

pub async fn get_clients() -> Json<serde_json::Value> {
    Json(json!({
        "module": "service",
        "feature": "clients",
        "status": "ok"
    }))
}

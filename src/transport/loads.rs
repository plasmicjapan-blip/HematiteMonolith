use axum::Json;
use serde_json::json;

pub async fn get_loads() -> Json<serde_json::Value> {
    Json(json!({
        "module": "transport",
        "feature": "loads",
        "status": "ok"
    }))
}

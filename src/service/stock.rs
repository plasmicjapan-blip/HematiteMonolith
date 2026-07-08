use axum::Json;
use serde_json::json;

pub async fn get_stock() -> Json<serde_json::Value> {
    Json(json!({
        "module": "service",
        "feature": "stock",
        "status": "ok"
    }))
}

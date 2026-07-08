use axum::Json;
use serde_json::json;

pub async fn get_photos() -> Json<serde_json::Value> {
    Json(json!({
        "module": "construction",
        "feature": "photos",
        "status": "ok"
    }))
}

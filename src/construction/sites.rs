use axum::Json;
use serde_json::json;

pub async fn get_sites() -> Json<serde_json::Value> {
    Json(json!({
        "module": "construction",
        "feature": "sites",
        "status": "ok"
    }))
}

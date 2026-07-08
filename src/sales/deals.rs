use axum::Json;
use serde_json::json;

pub async fn get_deals() -> Json<serde_json::Value> {
    Json(json!({
        "module": "sales",
        "feature": "deals",
        "status": "ok"
    }))
}

use axum::Json;
use serde_json::json;

pub async fn get_sales() -> Json<serde_json::Value> {
    Json(json!({
        "module": "service",
        "feature": "sales",
        "status": "ok"
    }))
}

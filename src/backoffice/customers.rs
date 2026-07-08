use axum::Json;
use serde_json::json;

pub async fn get_customers() -> Json<serde_json::Value> {
    Json(json!({
        "module": "backoffice",
        "feature": "customers",
        "status": "ok"
    }))
}

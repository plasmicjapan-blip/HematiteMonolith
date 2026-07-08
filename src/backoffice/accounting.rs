
use axum::Json;
use serde_json::json;

pub async fn get_accounting() -> Json<serde_json::Value> {
    Json(json!({
        "module": "backoffice",
        "feature": "accounting",
        "status": "ok"
    }))
}

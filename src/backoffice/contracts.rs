use axum::Json;
use serde_json::json;

pub async fn get_contracts() -> Json<serde_json::Value> {
    Json(json!({
        "module": "backoffice",
        "feature": "contracts",
        "status": "ok"
    }))
}

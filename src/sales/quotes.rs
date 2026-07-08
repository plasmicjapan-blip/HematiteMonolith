use axum::Json;
use serde_json::json;

pub async fn get_quotes() -> Json<serde_json::Value> {
    Json(json!({
        "module": "sales",
        "feature": "quotes",
        "status": "ok"
    }))
}

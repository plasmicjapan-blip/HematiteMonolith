use axum::Json;
use serde_json::json;

pub async fn get_routes() -> Json<serde_json::Value> {
    Json(json!({
        "module": "transport",
        "feature": "routes",
        "status": "ok"
    }))
}

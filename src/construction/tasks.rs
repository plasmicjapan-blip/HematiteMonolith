use axum::Json;
use serde_json::json;

pub async fn get_tasks() -> Json<serde_json::Value> {
    Json(json!({
        "module": "construction",
        "feature": "tasks",
        "status": "ok"
    }))
}

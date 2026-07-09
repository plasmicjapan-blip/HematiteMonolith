use axum::{Json};
use serde_json::json;

pub async fn handler() -> Json<serde_json::Value> {
    Json(json!({
        "user": {
            "id": 1,
            "email": "example@email.com",
            "name":"池田"
        }
    }))
}

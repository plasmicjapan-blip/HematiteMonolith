use axum::{Json};
use serde::Deserialize;
use serde_json::json;

#[derive(Deserialize)]
pub struct LoginPayload {
    pub email: String,
    pub password: String,
}

pub async fn handler(Json(payload): Json<LoginPayload>) -> Json<serde_json::Value> {
    Json(json!({
        "token": "dummy-token",
        "user": {
            "email": payload.email
        }
    }))
}

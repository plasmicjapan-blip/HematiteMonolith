use axum::{routing::post, Json, Router};
use serde::{Deserialize, Serialize};

#[derive(Deserialize)]
pub struct ChatRequest {
    pub text: String,
}

#[derive(Serialize)]
pub struct ChatResponse {
    pub text: String,
}

pub async fn chat_handler(Json(req): Json<ChatRequest>) -> Json<ChatResponse> {
    Json(ChatResponse {
        text: format!("ダミー応答: 「{}」を受け取ったよ", req.text),
    })
}
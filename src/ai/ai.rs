use axum::{Json, Router, routing::post};
use reqwest::Client;
use serde_json::json;
use sqlx::PgPool;

pub async fn call_ai(Json(payload): Json<serde_json::Value>) -> Json<serde_json::Value> {
    let client = Client::new();

    let res = client
        .post("http://localhost:30007/v1/llm")
        .json(&payload)
        .send()
        .await
        .unwrap()
        .json::<serde_json::Value>()
        .await
        .unwrap();

    Json(res)
}

pub fn routes() -> Router<PgPool> {
    Router::new().route("/infer", post(call_ai))
}

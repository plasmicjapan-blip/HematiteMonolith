use axum::{Json, extract::Path};
use mongodb::bson::{doc, DateTime};
use mongodb::Collection;
use uuid::Uuid;
use crate::db::get_db;
use reqwest::Client;
use serde_json::json;
use crate::chat::models::ChatMessage;

pub async fn call_ai(
    Json(payload): Json<serde_json::Value>
) -> Json<serde_json::Value> {

    let client = Client::new();
    let session_id = payload["session_id"].as_str().unwrap().to_string();
    let user_prompt = payload["prompt"].as_str().unwrap_or("").to_string();

    let db = get_db();
    let collection: Collection<ChatMessage> = db
        .database("hematite")
        .collection("chat_messages");

    // user message を MongoDB に保存
    let user_msg = ChatMessage {
        id: bson::oid::ObjectId::new(),
        session_id: session_id.clone(),
        role: "user".to_string(),
        content: user_prompt.clone(),
        created_at: chrono::Utc::now(),
    };

    collection.insert_one(user_msg, None).await.unwrap();

    // AI 呼び出し
    let adjusted_prompt = json!({
        "model": "qwen2.5-7b-instruct",
        "messages": [
            {
                "role": "system",
                "content": "あなたは落ち着いた、共感力の高い訪問看護ステーションの看護師アシスタントです。"
            },
            {
                "role": "user",
                "content": user_prompt
            }
        ]
    });

    let ai_res = client
        .post("http://localhost:30007/v1/llm/infer")
        .json(&adjusted_prompt)
        .send()
        .await
        .unwrap()
        .json::<serde_json::Value>()
        .await
        .unwrap();

    let ai_text = ai_res["result"].as_str().unwrap_or("").to_string();

    // assistant message を MongoDB に保存
    let assistant_msg = ChatMessage {
        id: bson::oid::ObjectId::new(),
        session_id: session_id.clone(),
        role: "assistant".to_string(),
        content: ai_text.clone(),
        created_at: chrono::Utc::now(),
    };

    collection.insert_one(assistant_msg, None).await.unwrap();

    Json(json!({
        "session_id": session_id,
        "response": ai_text
    }))
}

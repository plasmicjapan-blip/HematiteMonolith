use axum::extract::Path;
use axum::Json;
use bson::doc;
use mongodb::Collection;
use serde_json::json;
use crate::chat::models::ChatMessage;
use crate::db::get_db;
use futures::StreamExt;

pub async fn get_history(
    Path(session_id): Path<String>
) -> Json<serde_json::Value> {

    let db = get_db();
    let collection: Collection<ChatMessage> = db
        .database("hematite")
        .collection("chat_messages");

    let mut cursor = collection
        .find(doc! { "session_id": &session_id }, None)
        .await
        .unwrap();

    let mut messages = vec![];

    while let Some(Ok(msg)) = cursor.next().await {
        messages.push(json!({
            "role": msg.role,
            "content": msg.content,
            "created_at": msg.created_at.to_string()
        }));
    }

    Json(json!({ "messages": messages }))
}

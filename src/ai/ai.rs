use axum::{Json, Router, routing::post, extract::{State, Path}};
use axum::routing::get;
use reqwest::Client;
use serde_json::json;
use sqlx::PgPool;
use uuid::Uuid;

pub async fn call_ai(
    State(pool): State<PgPool>,
    Json(payload): Json<serde_json::Value>
) -> Json<serde_json::Value> {

    let client = Client::new();
    let session_id = Uuid::parse_str(payload["session_id"].as_str().unwrap()).unwrap();
    let user_prompt = payload["prompt"].as_str().unwrap_or("");

    sqlx::query!(
        r#"
        INSERT INTO chat_messages (session_id, role, content)
        VALUES ($1, $2, $3)
        "#,
        session_id,
        "user",
        user_prompt
    )
        .execute(&pool)
        .await
        .unwrap();

    let adjusted_prompt = json!({
        "model": "qwen2.5-7b-instruct",
        "messages": [
            {
                "role": "system",
                "content": "あなたは落ち着いた、共感力の高い訪問看護ステーションの看護師アシスタントです。ユーザーの気持ちを汲み取り、丁寧で温かい返答をします。"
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

    let ai_text = ai_res["result"].as_str().unwrap_or("");

    sqlx::query!(
        r#"
        INSERT INTO chat_messages (session_id, role, content)
        VALUES ($1, $2, $3)
        "#,
        session_id,
        "assistant",
        ai_text
    )
        .execute(&pool)
        .await
        .unwrap();

    Json(json!({
        "session_id": session_id,
        "response": ai_text
    }))
}

pub async fn get_history(
    State(pool): State<PgPool>,
    Path(session_id): Path<String>
) -> Json<serde_json::Value> {
    let session_id = Uuid::parse_str(&session_id).unwrap();
    let rows = sqlx::query!(
        r#"
        SELECT role, content, created_at
        FROM chat_messages
        WHERE session_id = $1
        ORDER BY created_at ASC
        "#,
        session_id
    )
        .fetch_all(&pool)
        .await
        .unwrap();

    let messages: Vec<_> = rows.into_iter().map(|r| {
        json!({
            "role": r.role,
            "content": r.content,
            "created_at": r.created_at.to_string()
        })
    }).collect();

    Json(json!({ "messages": messages }))
}


pub fn routes() -> Router<PgPool> {
    Router::new()
        .route("/infer", post(call_ai))
        .route("/history/:session_id", get(get_history))
}

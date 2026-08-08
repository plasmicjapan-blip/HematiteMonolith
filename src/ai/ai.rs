use axum::{
    Json, Router,
    routing::{post, get},
    extract::Path,
};
use reqwest::Client;
use serde_json::json;
use uuid::Uuid;
use crate::db::DB_POOL;
use sqlx::{PgPool, Row};

async fn get_pool() -> PgPool {
    if let Some(pool) = DB_POOL.get() {
        return pool.clone();
    }

    // DB が死んでいる場合はここで再接続を試みる
    let url = std::env::var("DATABASE_URL").expect("DATABASE_URL not set");
    let pool = PgPool::connect(&url).await.expect("DB connect failed");

    DB_POOL.set(pool.clone()).ok();
    pool
}

pub async fn call_ai(
    Json(payload): Json<serde_json::Value>
) -> Json<serde_json::Value> {

    let client = Client::new();
    let session_id = Uuid::parse_str(payload["session_id"].as_str().unwrap()).unwrap();
    let user_prompt = payload["prompt"].as_str().unwrap_or("");

    let pool = get_pool().await;

    // user message を DB に保存（runtime query）
    sqlx::query(
        r#"
        INSERT INTO chat_messages (session_id, role, content)
        VALUES ($1, $2, $3)
        "#
    )
        .bind(session_id)
        .bind("user")
        .bind(user_prompt)
        .execute(&pool)
        .await
        .unwrap();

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

    let ai_text = ai_res["result"].as_str().unwrap_or("");

    // assistant message を DB に保存（runtime query）
    sqlx::query(
        r#"
        INSERT INTO chat_messages (session_id, role, content)
        VALUES ($1, $2, $3)
        "#
    )
        .bind(session_id)
        .bind("assistant")
        .bind(ai_text)
        .execute(&pool)
        .await
        .unwrap();

    Json(json!({
        "session_id": session_id,
        "response": ai_text
    }))
}

pub async fn get_history(
    Path(session_id): Path<String>
) -> Json<serde_json::Value> {

    let session_id = Uuid::parse_str(&session_id).unwrap();
    let pool = get_pool().await;

    let rows = sqlx::query(
        r#"
        SELECT role, content, created_at
        FROM chat_messages
        WHERE session_id = $1
        ORDER BY created_at ASC
        "#
    )
        .bind(session_id)
        .fetch_all(&pool)
        .await
        .unwrap();

    let messages: Vec<_> = rows.into_iter().map(|r| {
        json!({
            "role": r.get::<String, _>("role"),
            "content": r.get::<String, _>("content"),
            "created_at": r.get::<chrono::NaiveDateTime, _>("created_at").to_string()
        })
    }).collect();

    Json(json!({ "messages": messages }))
}

pub fn routes() -> Router {
    Router::new()
        .route("/infer", post(call_ai))
        .route("/history/:session_id", get(get_history))
}

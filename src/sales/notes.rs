use axum::Json;
use serde::{Deserialize, Serialize};
use serde_json::json;
use sqlx::Row;
use sqlx::types::chrono::NaiveDateTime;
use crate::db::DB_POOL;

#[derive(Deserialize)]
pub struct NewSalesNote {
    pub user_id: i32,
    pub title: String,
    pub content: String,
    pub customer_id: Option<i32>,
    pub project_id: Option<i32>,
    pub next_action: Option<String>,
}

#[derive(Serialize)]
pub struct Note {
    pub id: i32,
    pub user_id: i32,
    pub title: String,
    pub content: String,
    pub customer_id: Option<i32>,
    pub project_id: Option<i32>,
    pub next_action: Option<String>,
}

pub async fn create_note(Json(payload): Json<NewSalesNote>) -> Json<serde_json::Value> {
    // DB_POOL を正しく取り出す
    let pool = DB_POOL.get().expect("DB not initialized").clone();

    let row = sqlx::query(
        r#"
        INSERT INTO sales_notes
            (user_id, title, content, customer_id, project_id, next_action)
        VALUES ($1, $2, $3, $4, $5, $6)
        RETURNING id, created_at
        "#
    )
        .bind(payload.user_id)
        .bind(payload.title.clone())
        .bind(payload.content.clone())
        .bind(payload.customer_id)
        .bind(payload.project_id)
        .bind(payload.next_action.clone())
        .fetch_one(&pool)
        .await
        .expect("Failed to insert sales note");

    let id: i32 = row.get("id");
    let created_at: NaiveDateTime = row.get("created_at");

    Json(json!({
        "id": id,
        "user_id": payload.user_id,
        "title": payload.title,
        "content": payload.content,
        "customer_id": payload.customer_id,
        "project_id": payload.project_id,
        "next_action": payload.next_action,
        "created_at": created_at.to_string()
    }))
}

pub async fn get_notes() -> Json<Vec<Note>> {
    // DB_POOL を正しく取り出す
    let pool = DB_POOL.get().expect("DB not initialized").clone();

    let rows = sqlx::query(
        r#"
        SELECT id, user_id, title, content, customer_id, project_id, next_action
        FROM sales_notes
        ORDER BY id DESC
        "#
    )
        .fetch_all(&pool)
        .await
        .unwrap();

    let notes = rows
        .into_iter()
        .map(|r| Note {
            id: r.get("id"),
            user_id: r.get("user_id"),
            title: r.get("title"),
            content: r.get("content"),
            customer_id: r.get("customer_id"),
            project_id: r.get("project_id"),
            next_action: r.get("next_action"),
        })
        .collect();

    Json(notes)
}

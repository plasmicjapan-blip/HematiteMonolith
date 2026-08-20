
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
#[derive(Debug, Serialize, Deserialize,Clone)]
pub struct SalesNote {
    #[serde(rename = "_id")]
    pub id: ObjectId,

    pub user_id: i32,
    pub title: String,
    pub content: String,
    pub customer_id: Option<i32>,
    pub project_id: Option<i32>,
    pub next_action: Option<String>,
    pub created_at: DateTime<Utc>,
}



use axum::Json;
use bson::oid::ObjectId;
use mongodb::bson::{doc};
use mongodb::Collection;
use crate::db::get_db;
use chrono::{DateTime, Utc};

pub async fn create_note(Json(payload): Json<NewSalesNote>) -> Json<serde_json::Value> {
    let db = get_db();
    let collection: Collection<SalesNote> = db
        .database("hematite")
        .collection("sales_notes");

    let note = SalesNote {
        id: bson::oid::ObjectId::new(),
        user_id: payload.user_id,
        title: payload.title.clone(),
        content: payload.content.clone(),
        customer_id: payload.customer_id,
        project_id: payload.project_id,
        next_action: payload.next_action.clone(),
        created_at: Utc::now(),
    };

    collection.insert_one(note.clone(), None).await.unwrap();

    Json(serde_json::json!({ "note": note }))
}

use futures::StreamExt;
use serde::{Deserialize, Serialize};

pub async fn get_notes() -> Json<Vec<SalesNote>> {
    let db = get_db();
    let collection: Collection<SalesNote> = db
        .database("hematite")
        .collection("sales_notes");

    let mut cursor = collection.find(None, None).await.unwrap();

    let mut notes = vec![];

    while let Some(Ok(note)) = cursor.next().await {
        notes.push(note);
    }

    Json(notes)
}

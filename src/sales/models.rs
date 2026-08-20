use serde::{Serialize, Deserialize};
use bson::oid::ObjectId;
use chrono::{DateTime, Utc};

#[derive(Debug, Serialize, Deserialize)]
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
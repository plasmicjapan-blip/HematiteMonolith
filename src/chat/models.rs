use serde::{Serialize, Deserialize};
use bson::oid::ObjectId;

#[derive(Debug, Serialize, Deserialize)]
pub struct ChatMessage {
    #[serde(rename = "_id")]
    pub id: ObjectId,

    pub session_id: String,
    pub role: String,
    pub content: String,

    pub created_at: chrono::DateTime<chrono::Utc>,
}

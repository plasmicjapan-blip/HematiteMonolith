
use axum::Json;
use serde_json::json;

pub async fn get_payroll() -> Json<serde_json::Value> {
    Json(json!({
        "module": "backoffice",
        "feature": "payroll",
        "status": "ok"
    }))
}

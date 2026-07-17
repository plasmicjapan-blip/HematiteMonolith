use axum::{
    extract::ws::{WebSocketUpgrade, Message},
    response::IntoResponse,
    Router,
    routing::get,
};
use axum::routing::post;
use sqlx::PgPool;
use crate::ai::ai::call_ai;

pub struct AppConfig {
    pub ai_enabled: bool,
    pub ws_enabled: bool,
}

pub fn routes(cfg: AppConfig) -> Router<PgPool> {
    let mut router = Router::new();

    if cfg.ws_enabled {
        router = router.route("/ws", get(ws_handler));
    }

    if cfg.ai_enabled {
        router = router.route("/infer", post(call_ai));
    }

    router
}


pub async fn ws_handler(ws: WebSocketUpgrade) -> impl IntoResponse {
    ws.on_upgrade(handle_socket)
}

async fn handle_socket(mut socket: axum::extract::ws::WebSocket) {
    while let Some(Ok(msg)) = socket.recv().await {
        if let Message::Text(text) = msg {
            let parsed: serde_json::Value = serde_json::from_str(&text).unwrap();
            let ai_enabled = true;
            let target = parsed["target"].as_str().unwrap_or("ai");
            let user_text = parsed["text"].as_str().unwrap_or("");

            match target {
                "ai" => {
                    // AI に送る
                    if ai_enabled {
                        let ai_res = call_ai_api(user_text).await;
                        let _ = socket.send(Message::Text(ai_res)).await;
                    } else {
                        socket.send(Message::Text("AI機能は無効化されています".parse().unwrap())).await;
                    }

                }
                "leader" => {
                    // リーダーに送る（別の WS にブロードキャスト）
                }
                "admin" => {
                    // 管理者に送る
                }
                _ => {}
            }
        }
    }
}

async fn call_ai_api(prompt: &str) -> String {
    let client = reqwest::Client::new();
    let res = client
        .post("http://localhost:30007/v1/llm/infer")
        .json(&serde_json::json!({ "prompt": prompt }))
        .send()
        .await
        .unwrap()
        .json::<serde_json::Value>()
        .await
        .unwrap();

    println!("AI RAW RESPONSE = {:?}", res);

    res["result"].as_str().unwrap_or("").to_string()
}


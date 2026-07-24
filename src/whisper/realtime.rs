use std::sync::{Arc, Mutex};

use axum::{
    extract::ws::{Message, WebSocket},
    extract::WebSocketUpgrade,
    response::IntoResponse,
    Extension,
};
use serde_json::json;
use whisper_rs::{
    WhisperContext,
    FullParams,
    SamplingStrategy,
};

#[derive(Clone)]
pub struct WhisperShared {
    pub ctx: Arc<WhisperContext>,
}

pub async fn ws_entry(
    ws: WebSocketUpgrade,
    Extension(shared): Extension<WhisperShared>,
) -> impl IntoResponse {
    ws.on_upgrade(move |socket| handle_socket(socket, shared))
}
async fn handle_socket(mut socket: WebSocket, shared: WhisperShared) {
    while let Some(Ok(msg)) = socket.recv().await {
        if let Message::Binary(pcm) = msg {
            // メッセージごとに state を作る
            let mut state = shared.ctx.create_state().unwrap();

            let pcm_f32: Vec<f32> = pcm
                .chunks_exact(2)
                .map(|b| i16::from_le_bytes([b[0], b[1]]) as f32 / 32768.0)
                .collect();

            let strategy = SamplingStrategy::Greedy { best_of: 1 };
            let mut params = FullParams::new(strategy);
            
            if let Err(e) = state.full(params, pcm_f32.as_slice()) {
                let _ = socket.send(Message::Text(
                    json!({
                        "type": "error",
                        "message": format!("{e}")
                    }).to_string()
                ));
                continue;
            }

            let text = state.full_get_segment_text(0).unwrap_or_default();

            let _ = socket.send(Message::Text(
                json!({
                    "type": "partial",
                    "text": text
                }).to_string()
            ));
        }
    }
}

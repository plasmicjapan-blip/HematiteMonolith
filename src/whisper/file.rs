use axum::{
    extract::{Multipart},
    Extension,
    Json,
};
use serde_json::json;
use whisper_rs::{
    FullParams,
    SamplingStrategy,
};

use crate::whisper::realtime::WhisperShared;

pub async fn transcribe_file(
    Extension(shared): Extension<WhisperShared>,
    mut multipart: Multipart
) -> Json<serde_json::Value> {

    while let Some(field) = multipart.next_field().await.unwrap() {
        if field.name().unwrap() == "audio" {
            let data = field.bytes().await.unwrap();

            // PCM → f32
            let pcm_f32: Vec<f32> = data
                .chunks_exact(2)
                .map(|b| i16::from_le_bytes([b[0], b[1]]) as f32 / 32768.0)
                .collect();

            // ★ ここが重要：shared.ctx から state を作る
            let mut state = shared.ctx.create_state().unwrap();

            let strategy = SamplingStrategy::Greedy { best_of: 1 };
            let params = FullParams::new(strategy);

            state.full(params, pcm_f32.as_slice()).unwrap();

            let text = state.full_get_segment_text(0).unwrap_or_default();

            return Json(json!({
                "type": "file",
                "text": text
            }));
        }
    }

    Json(json!({
        "error": "no audio field found"
    }))
}

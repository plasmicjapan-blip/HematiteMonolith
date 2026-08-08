use axum::{
    extract::Multipart,
    http::StatusCode,
};
use anyhow::Result;
use crate::vosk::realtime::transcribe_audio;

pub async fn audio_route(
    mut multipart: Multipart,
) -> Result<String, StatusCode> {

    let mut audio_bytes = None;

    while let Some(field) = multipart.next_field().await.unwrap() {
        if field.name() == Some("file") {
            let data = field.bytes().await.unwrap();
            audio_bytes = Some(data.to_vec());
        }
    }

    let Some(bytes) = audio_bytes else {
        return Err(StatusCode::BAD_REQUEST);
    };

    // ★ Windows側の C# Vosk API を呼ぶ
    let txt = transcribe_audio(bytes)
        .await
        .map_err(|_| StatusCode::INTERNAL_SERVER_ERROR)?;

    Ok(txt)
}

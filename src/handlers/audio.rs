use axum::{
    extract::Multipart,
    http::StatusCode,
};
use crate::vosk::realtime::transcribe_vosk;

pub async fn audio_route(
    mut multipart: Multipart,
) -> Result<String, StatusCode> {

    let mut audio_path = None;

    while let Some(field) = multipart.next_field().await.unwrap() {
        if field.name() == Some("file") {
            let data = field.bytes().await.unwrap();
            let path = "/tmp/vosk.wav";
            std::fs::write(path, &data).unwrap();
            audio_path = Some(path.to_string());
        }
    }

    let Some(path) = audio_path else {
        return Err(StatusCode::BAD_REQUEST);
    };

    let txt = transcribe_vosk(&path).map_err(|_| StatusCode::INTERNAL_SERVER_ERROR)?;

    Ok(txt)
}

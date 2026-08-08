use anyhow::Result;
use reqwest::Client;

pub async fn transcribe_audio(audio: Vec<u8>) -> Result<String> {
    let client = Client::new();

    let res = client
        .post("http://localhost:5005/vosk")
        .body(audio)
        .send()
        .await?
        .text()
        .await?;

    Ok(res)
}

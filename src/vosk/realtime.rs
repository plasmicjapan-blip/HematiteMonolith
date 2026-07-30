use anyhow::{Result, anyhow};
use vosk::{Model, Recognizer};
use std::fs::File;
use std::io::Read;

pub fn transcribe_vosk(path: &str) -> Result<String> {
    let model = Model::new("vosk-model-small-ja-0.22")
        .ok_or_else(|| anyhow!("Failed to load Vosk model"))?;

    let mut recognizer = Recognizer::new(&model, 16000.0)
        .ok_or_else(|| anyhow!("Failed to create recognizer"))?;

    let mut f = File::open(path)?;
    let mut buf = [0u8; 4096];

    while let Ok(n) = f.read(&mut buf) {
        if n == 0 { break; }

        let mut pcm_i16 = Vec::with_capacity(n / 2);
        for chunk in buf[..n].chunks_exact(2) {
            let sample = i16::from_le_bytes([chunk[0], chunk[1]]);
            pcm_i16.push(sample);
        }

        recognizer.accept_waveform(&pcm_i16)?;
    }

    // ★ final_result() は CompleteResult(&str)
    let result = recognizer.final_result();

    // ★ Debug 表示を文字列化（これが JSON）
    let raw = format!("{:?}", result);

    // ★ CompleteResult("...") の "..." を抜き出す
    let json = raw
        .trim_start_matches("CompleteResult(\"")
        .trim_end_matches("\")")
        .to_string();

    Ok(json)
}

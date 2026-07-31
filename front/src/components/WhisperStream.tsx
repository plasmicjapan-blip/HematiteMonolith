import { useRef, useState, useCallback } from "react";

function pcmToWav(float32Array: Float32Array, sampleRate = 16000) {
    const pcmData = new Int16Array(float32Array.length);

    for (let i = 0; i < float32Array.length; i++) {
        const s = Math.max(-1, Math.min(1, float32Array[i]));
        pcmData[i] = s < 0 ? s * 0x8000 : s * 0x7fff;
    }

    const numChannels = 1;
    const bytesPerSample = 2;
    const blockAlign = numChannels * bytesPerSample;
    const byteRate = sampleRate * blockAlign;

    const buffer = new ArrayBuffer(44 + pcmData.length * bytesPerSample);
    const view = new DataView(buffer);

    writeString(view, 0, "RIFF");
    view.setUint32(4, 36 + pcmData.length * bytesPerSample, true);
    writeString(view, 8, "WAVE");

    writeString(view, 12, "fmt ");
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true);
    view.setUint16(22, numChannels, true);
    view.setUint32(24, sampleRate, true);
    view.setUint32(28, byteRate, true);
    view.setUint16(32, blockAlign, true);
    view.setUint16(34, bytesPerSample * 8, true);

    writeString(view, 36, "data");
    view.setUint32(40, pcmData.length * bytesPerSample, true);

    let offset = 44;
    for (let i = 0; i < pcmData.length; i++) {
        view.setInt16(offset, pcmData[i], true);
        offset += 2;
    }

    return new Blob([buffer], { type: "audio/wav" });
}

function writeString(view: DataView, offset: number, str: string) {
    for (let i = 0; i < str.length; i++) {
        view.setUint8(offset + i, str.charCodeAt(i));
    }
}



export const WhisperUpload = () => {
    const audioCtxRef = useRef<AudioContext | null>(null);
    const workletRef = useRef<AudioWorkletNode | null>(null);
    const sourceRef = useRef<MediaStreamAudioSourceNode | null>(null);
    const pcmChunksRef = useRef<Float32Array[]>([]);
    const [text, setText] = useState("");

    const start = useCallback(async () => {
        if (!audioCtxRef.current) {
            audioCtxRef.current = new AudioContext({ sampleRate: 16000 });
        }

        const audioCtx = audioCtxRef.current;

        console.log("start() in");
        await audioCtx.audioWorklet.addModule("/assets/pcm-worklet.js");
        console.log("worklet loaded");

        const stream = await navigator.mediaDevices.getUserMedia({
            audio: true
        });

        const source = audioCtx.createMediaStreamSource(stream);
        sourceRef.current = source;

        const worklet = new AudioWorkletNode(audioCtx, "pcm-processor");
        workletRef.current = worklet;

        pcmChunksRef.current = [];

        worklet.port.onmessage = (ev) => {
            const chunk =
                ev.data instanceof Float32Array
                    ? ev.data
                    : new Float32Array(ev.data);

            console.log("pcm chunk", chunk);
            console.log(chunk[0]);

            pcmChunksRef.current.push(chunk);
        };


        source.connect(worklet);
        worklet.connect(audioCtx.destination);
        console.log("Whisper recording started");
    }, []);

    const stop = useCallback(async () => {
        console.log("STOP pressed");
        workletRef.current?.port.postMessage({ type: "stop" });

        const audioCtx = audioCtxRef.current;
        const worklet = workletRef.current;
        const source = sourceRef.current;

        if (!audioCtx || !worklet || !source) {
            console.log("stop(): nothing to stop");
            return;
        }

        try { source.disconnect(); } catch {}
        try { worklet.disconnect(); } catch {}
        try { worklet.port.close(); } catch {}

        await audioCtx.suspend();

        workletRef.current = null;
        sourceRef.current = null;

        const chunks = pcmChunksRef.current;
        pcmChunksRef.current = [];

        if (chunks.length === 0) {
            console.log("no pcm chunks");
            return;
        }

        const totalLength = chunks.reduce((sum, arr) => sum + arr.length, 0);
        const merged = new Float32Array(totalLength);

        let offset = 0;
        for (const arr of chunks) {
            merged.set(arr, offset);
            offset += arr.length;
        }

        const wavBlob = pcmToWav(merged);

        const form = new FormData();
        form.append("file", wavBlob, "audio.wav");
        const res = await fetch(
            `${import.meta.env.VITE_API_ORIGIN}/api/vosk/audio`,
            {
                method: "POST",
                body: form,
            }
        );

        console.log("status", res.status);

        const txt = await res.text();
        console.log("body", txt);
        setText(txt);

    }, []);

    return (
        <div>
            <button onClick={start}>🎤 Start Whisper</button>
            <button onClick={stop}>⏹ Stop & Transcribe</button>
            <div style={{ marginTop: 20, fontSize: 24 }}>{text}</div>
        </div>
    );
};

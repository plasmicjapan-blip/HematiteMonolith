import { useEffect, useRef, useState } from "react";

export const WhisperStream = () => {
    const wsRef = useRef<WebSocket | null>(null);
    const audioCtxRef = useRef<AudioContext | null>(null);
    const [text, setText] = useState("");

    useEffect(() => {
        const wsUrl = `${import.meta.env.VITE_API_ORIGIN.replace(
            "http",
            "ws"
        )}/api/whisper/ws`;

        const ws = new WebSocket(wsUrl);

        ws.onopen = () => {
            console.log("WS OPEN");
        };

        ws.onmessage = (ev) => {
            const msg = JSON.parse(ev.data);
            if (msg.type === "partial") {
                setText(msg.text);
            }
        };

        ws.onclose = () => {
            console.log("WS CLOSED");
        };

        wsRef.current = ws;

        return () => ws.close();
    }, []);

    const start = async () => {
        // AudioContext を複数作らない
        if (!audioCtxRef.current) {
            audioCtxRef.current = new AudioContext({ sampleRate: 16000 });
        }

        const audioCtx = audioCtxRef.current;

        // Worklet をロード
        await audioCtx.audioWorklet.addModule("/assets/pcm-worklet.js");

        const stream = await navigator.mediaDevices.getUserMedia({
            audio: {
                channelCount: 1,
                sampleRate: 16000,
            },
        });

        const source = audioCtx.createMediaStreamSource(stream);
        const worklet = new AudioWorkletNode(audioCtx, "pcm-processor");

        worklet.port.onmessage = (ev) => {
            const pcmBuffer = ev.data;

            // WS が OPEN のときだけ送る
            if (wsRef.current?.readyState === WebSocket.OPEN) {
                wsRef.current.send(pcmBuffer);
            }
        };

        source.connect(worklet);
        worklet.connect(audioCtx.destination);
    };

    return (
        <div>
            <button onClick={start}>🎤 Start Whisper Stream</button>
            <div style={{ marginTop: 20, fontSize: 24 }}>{text}</div>
        </div>
    );
};

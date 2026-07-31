class PCMProcessor extends AudioWorkletProcessor {
    constructor() {
        super();
        this.recording = true;
        this.gain = 20.0; // 音量増幅

        this.port.onmessage = (event) => {
            if (event.data.type === "stop") {
                this.recording = false;
            }
        };
    }

    process(inputs) {
        if (!this.recording) return false;

        const input = inputs[0]?.[0];

        // ★ 空フレームは絶対に送らない（壊れる原因）
        if (!input || input.length === 0) {
            return true;
        }

        // ★ 音量増幅
        const amplified = new Float32Array(input.length);
        for (let i = 0; i < input.length; i++) {
            amplified[i] = input[i] * this.gain;
        }

        // ★ 正常な PCM を送る
        this.port.postMessage(amplified);

        return true;
    }
}

registerProcessor("pcm-processor", PCMProcessor);

# 🎧 AudioAura

Real-time browser-based noise suppression. No install, no backend, works with any earbuds.

AudioAura uses the Web Audio API to build a live audio processing chain directly in your browser. Speak into your mic and it filters the sound before routing it to your output device.

![AudioAura running in Chrome with the status showing "Listening — speak into your mic", the Stop button active, and the Noise Suppression Level slider at 50%](docs/audio-aura-screenshot.png)

## 🚀 Live Demo
Try it now: https://hadikashif456.github.io/Audio-Aura/ (allow microphone access when asked)

Open `index.html` in Chrome or Edge. You need to allow microphone access. Microphone access needs a secure page, so if `file://` does not work, serve the folder locally, for example:

```bash
python -m http.server 8000
```

Then open http://localhost:8000

## ✨ Features

- 🎙️ Real-time microphone capture
- 🎚️ Noise Suppression Level slider, 0% to 100%
- High-pass filter (removes low rumble) + low-pass filter (removes high hiss)
- 🗣️ Presence boost at 3000 Hz, +4 dB (makes voice cut through)
- 📉 Dynamics compressor (evens out volume spikes)
- 🔊 Works with any earbuds or headphones, zero drivers needed

## 🧠 How It Works

The slider changes the filter chain live in `app.js`:

- High-pass: 80 Hz at 0% up to 200 Hz at 100%
- Low-pass: 8000 Hz at 0% down to 5000 Hz at 100%
- Presence boost: +2 dB at 0% up to +8 dB at 100%
- Compressor ratio: 3:1 at 0% up to 12:1 at 100%
- Gain: 1.2x

There is no separate noise gate and no ScriptProcessorNode in the code. The cleaning comes from the filter chain, the compressor, and the browser's own echo cancellation, noise suppression, and auto gain control, which are turned on when the microphone is requested.

## 🛠️ Tech Stack

- Web Audio API — real-time DSP in the browser
- BiquadFilterNode — high-pass, low-pass, peaking EQ
- DynamicsCompressorNode — volume normalization
- getUserMedia — microphone access
- Plain HTML, CSS, JavaScript — no build step, no backend

## 🤝 Contributing

Issues and pull requests are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md) for how to run the project and send a fix. Small fixes are perfect: tests, accessibility, error messages, docs.

If this project helped you, please give it a star. It helps more people find it.

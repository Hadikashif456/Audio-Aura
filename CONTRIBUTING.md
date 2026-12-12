# Contributing to AudioAura

Thanks for stopping by. AudioAura is a small browser tool that cleans up microphone audio in real time with the Web Audio API. Contributions of every size are welcome.

## Run it locally

You need Chrome or Edge and a microphone.

```bash
python -m http.server 8000
```

Then open http://localhost:8000 and allow microphone access.

## How the code is laid out

- `index.html` — the page and controls
- `app.js` — the audio filter chain (high-pass, low-pass, presence boost, compressor) and the slider logic
- `style.css` — page styling

## Send a fix

1. Pick an open issue, or open one first if you found a bug.
2. Fork the repo and make a branch.
3. Keep the change small and focused on one issue.
4. Open a pull request and say what you changed and how you tested it (browser + mic used is enough).

No build step and no dependencies. Plain HTML, CSS, and JavaScript only, please.

If this project helped you, please give it a star. It helps more people find it.

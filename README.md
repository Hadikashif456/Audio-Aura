<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&height=220&color=0:f2f2e8,100:c8f542&text=AudioAura&fontSize=72&fontColor=141410&fontAlignY=38&desc=Hear%20only%20what%20matters.&descAlignY=58&descSize=22" width="100%" alt="AudioAura banner"/>

<br/>

<a href="https://readme-typing-svg.demolab.com"><img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=600&size=20&pause=900&color=6D941F&center=true&vCenter=true&width=620&lines=Real-time+noise+removal+in+your+browser;No+install.+No+account.+Any+earbuds.;Speak+into+any+mic%2C+clean+voice+comes+out" alt="Typing animation"/></a>

<br/><br/>

[![Live Demo](https://img.shields.io/badge/▶_LIVE_DEMO-141410?style=for-the-badge&logoColor=c8f542)](https://hadikashif456.github.io/Audio-Aura/)
[![GitHub stars](https://img.shields.io/github/stars/Hadikashif456/Audio-Aura?style=for-the-badge&color=c8f542&labelColor=141410)](https://github.com/Hadikashif456/Audio-Aura/stargazers)
[![GitHub forks](https://img.shields.io/github/forks/Hadikashif456/Audio-Aura?style=for-the-badge&color=c8f542&labelColor=141410)](https://github.com/Hadikashif456/Audio-Aura/forks)
[![License](https://img.shields.io/github/license/Hadikashif456/Audio-Aura?style=for-the-badge&color=c8f542&labelColor=141410)](LICENSE)

<br/>

<img src="docs/audio-aura-ui.png" width="92%" alt="AudioAura liquid glass UI: contour lines, acid green accent, Hear only what matters headline, waveform, Start Listening button and noise suppression slider"/>

<br/><br/>

**[Try it live →](https://hadikashif456.github.io/Audio-Aura/)** &nbsp;·&nbsp; allow microphone access when asked

</div>

---

## ✦ What is AudioAura?

Your mic goes in noisy. Clean voice comes out.

AudioAura uses the **Web Audio API** to build a live audio processing chain directly in your browser. Speak into your mic and it filters the sound before routing it to your output device. No install, no backend, works with any earbuds.

## ✦ Features

| | |
|---|---|
| 🎙️ **Real-time capture** | Live microphone processing, zero drivers needed |
| 🎚️ **Noise slider** | Suppression level from 0% to 100%, changes live |
| 🔊 **Filter chain** | High-pass removes low rumble, low-pass removes high hiss |
| 🗣️ **Presence boost** | +4 dB at 3000 Hz, so voice cuts through |
| 📉 **Compressor** | Evens out volume spikes automatically |
| 🪟 **Liquid glass UI** | Contour lines, acid accent, glass that bends what is behind it |

## ✦ How it works

The slider changes the filter chain live in [`app.js`](app.js):

```
mic ──▶ high-pass ──▶ low-pass ──▶ presence EQ ──▶ compressor ──▶ gain ──▶ your earbuds
         80→200 Hz     8000→5000 Hz    +2→+8 dB        3:1→12:1       1.2x
```

- **High-pass:** 80 Hz at 0% up to 200 Hz at 100%
- **Low-pass:** 8000 Hz at 0% down to 5000 Hz at 100%
- **Presence boost:** +2 dB at 0% up to +8 dB at 100%
- **Compressor ratio:** 3:1 at 0% up to 12:1 at 100%
- **Gain:** 1.2x

Honest note: there is no separate noise gate and no ScriptProcessorNode in the code. The cleaning comes from the filter chain, the compressor, and the browser's own echo cancellation, noise suppression, and auto gain control, which turn on when the microphone is requested.

## ✦ Run it yourself

Open `index.html` in Chrome or Edge and allow microphone access. Microphone access needs a secure page, so if `file://` does not work, serve the folder locally:

```bash
python -m http.server 8000
```

Then open http://localhost:8000

## ✦ Tech stack

<div align="center">

![JavaScript](https://img.shields.io/badge/JavaScript-141410?style=for-the-badge&logo=javascript&logoColor=c8f542)
![HTML5](https://img.shields.io/badge/HTML5-141410?style=for-the-badge&logo=html5&logoColor=c8f542)
![CSS3](https://img.shields.io/badge/CSS3-141410?style=for-the-badge&logo=css3&logoColor=c8f542)
![Web Audio API](https://img.shields.io/badge/Web_Audio_API-141410?style=for-the-badge&logoColor=c8f542)

</div>

- **Web Audio API** — real-time DSP in the browser
- **BiquadFilterNode** — high-pass, low-pass, peaking EQ
- **DynamicsCompressorNode** — volume normalization
- **getUserMedia** — microphone access
- Plain HTML, CSS, JavaScript — no build step, no backend

## ✦ Contributing

Issues and pull requests are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md) for how to run the project and send a fix. Small fixes are perfect: tests, accessibility, error messages, docs.

<div align="center">

<br/>

**If this project helped you, please give it a star ⭐ It helps more people find it.**

<br/>

Built by [Hadi Kashif](https://github.com/Hadikashif456) · [Portfolio](https://hadikashif456.github.io/) · [Live Demo](https://hadikashif456.github.io/Audio-Aura/)

<img src="https://capsule-render.vercel.app/api?type=waving&height=110&color=0:c8f542,100:f2f2e8&section=footer" width="100%" alt="footer wave"/>

</div>

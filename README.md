# 🍯 DIHANAHS

A cozy, lo-fi cafe-themed landing page — built as a love letter to late-night
study sessions, rain on windows, and the "Coffee by Sunset Road" lofi cafe
aesthetic. No frameworks, no build step — just HTML, CSS, and vanilla JS.

**[Live site →](https://github.com/soha54420/DIHANAHS_sj)** *(update after enabling GitHub Pages)*

![DIHANAHS preview](preview.png)
*(add a screenshot here — see "Adding a screenshot" below)*

---

## Why I built this

I wanted a project that combined two things I was learning at the same
time: front-end fundamentals, and how to actually *finish* something instead
of abandoning it half-built. The constraint was deliberately simple — no
frameworks — so I could focus on understanding the DOM, CSS animation, and
the Web Audio API directly, instead of through an abstraction.

## Features

- 🌧️ Animated rain window scene with a sleeping cat and steaming tea cup, built entirely in CSS
- 🎵 Custom audio player — 8-track playlist with play/pause, skip, auto-advance, and a clickable seek bar (no audio library used, built on the native `Audio` API)
- ✨ Canvas-based floating particle system
- 📱 Responsive layout — tested down to 360px width
- ♿ Respects `prefers-reduced-motion`, icon-only buttons have `aria-label`s

## Tech stack

Plain HTML5, CSS3, and JavaScript (ES6+). No build tools, no dependencies —
intentionally, so anyone can clone this and open `index.html` with zero setup.

## Project structure

```
DIHANAHS/
├── index.html
├── style.css
├── js/
│   ├── player.js     — audio/playlist logic
│   ├── effects.js     — rain + particle animation
│   └── nav.js         — scroll-spy nav + fade-in-on-scroll
├── audio/             — mp3 tracks (not committed — see below)
└── README.md
```

Each JS file owns one responsibility and doesn't reach into the others —
`player.js` would work unchanged if you deleted the entire rain/particle
system, for example.

## Running it locally

This is a static site — no install step needed.

1. Clone the repo
2. Open `index.html` directly, or serve it with [VS Code Live Server](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer) for auto-reload
3. Add your own `.mp3` files into an `audio/` folder matching the filenames in `js/player.js` (audio isn't committed to keep the repo light — see [YouTube Audio Library](https://youtube.com/audiolibrary) for royalty-free tracks)

## What I'd improve next

Being upfront about the current limitations, in priority order:

- **No audio loading state on slow connections** — large mp3s on a slow network will show "loading..." with no spinner/feedback
- **Color values aren't centralized** — `style.css` should use a documented CSS custom property palette at the top instead of repeating hex values
- **No tests** — haven't learned testing yet, but a project like this is small enough that even a few manual-checklist-style smoke tests would be a good next step
- **Could be rebuilt in React** — as a learning exercise, recreating this with component structure (Player, RainScene, MoodTags as separate components) once I'm comfortable with the framework

## Credits

- Tracks: Car Drive By, Daytime Forrest Bonfire, Woodpecker Eating Distant, Nebula (The Grey Room / Density & Time), Obon Fog (The Mini Vandals), Red Shift (The Grey Room / Density & Time), Burned Out (Patrick Jordan Patrikios), Highway Whispers (Patrick Jordan Patrikios) — sourced from the YouTube Audio Library
- Fonts: [Playfair Display](https://fonts.google.com/specimen/Playfair+Display) & [DM Sans](https://fonts.google.com/specimen/DM+Sans) via Google Fonts
- Design direction inspired by "Coffee by Sunset Road — Lofi Cafe for Study & Work"

---

© Sohaa · all vibes reserved 🍯
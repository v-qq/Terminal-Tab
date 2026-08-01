# Terminal Tab

A new tab page that looks like a personal terminal instead of a
productivity app. Clock, a time-based greeting, a search/URL bar,
quick links, and two quiet corner widgets — weather and a GitHub
contribution streak. Boots in with a short terminal-style sequence
each time you open a tab.

![manifest](https://img.shields.io/badge/manifest-v3-9db38f)
![license](https://img.shields.io/badge/license-MIT-8a8a90)

## Why

Most new-tab extensions (Momentum, Tabliss, etc.) go for a
big-hero-photo, widget-dashboard look. This one is built around a
different idea: your new tab as a tiny command line — monochrome,
monospace, one muted accent color, nothing that doesn't earn its
place.

## Features

- **Clock + date** — large, tabular-numeral display, updates on the
  minute.
- **Time-aware greeting** — `$ good afternoon, you_`, optionally with
  your name.
- **Search / go-to bar** — type a query to search, or paste/type a
  URL to go straight there.
- **Quick links** — fully configurable label + URL pairs.
- **Weather** — via [Open-Meteo](https://open-meteo.com/) (free, no
  API key). Set a city once in settings.
- **GitHub streak** — a 14-day heat strip and current streak count,
  via the unofficial
  [github-contributions-api](https://github.com/grubersjoe/github-contributions-api).
  Optional, off by default.
- **Custom cursor dot** — subtle `mix-blend-mode` dot, disabled
  automatically on touch devices and when reduced motion is on.
- Respects `prefers-reduced-motion` throughout (skips the boot
  animation and caret blink).

## Install (unpacked, for development)

1. Clone or download this repo.
2. Open `chrome://extensions` (or `edge://extensions`, or
   `brave://extensions`).
3. Turn on **Developer mode** (top right).
4. Click **Load unpacked** and select the `newtab-dashboard` folder.
5. Open a new tab.

Firefox: open `about:debugging#/runtime/this-firefox` → **Load
Temporary Add-on** → select `manifest.json`. (Temporary add-ons are
removed when Firefox closes — for a permanent install it needs to be
signed, which is out of scope here.)

## Configure

Click `edit_` in the bottom-right corner of the new tab page, or open
the extension's **Details → Extension options** from your browser's
extensions page. Everything is saved to `chrome.storage.sync`, so it
follows you across signed-in browsers.

## Project structure

```
newtab-dashboard/
├── manifest.json
├── newtab.html            # the new tab page
├── options.html            # settings page
├── css/
│   ├── newtab.css          # tokens, layout, boot sequence
│   └── options.css         # settings page styling
├── js/
│   ├── newtab.js           # entry point / wiring
│   ├── options.js          # settings page logic
│   ├── storage.js          # chrome.storage.sync wrapper + defaults
│   └── widgets/
│       ├── clock.js
│       ├── links.js
│       ├── weather.js
│       └── github.js
├── icons/                  # generated PNG icons
└── scripts/
    └── generate_icons.py   # regenerates icons/ (requires Pillow)
```

## Notes

- No build step — it's plain ES modules, loaded directly by the
  browser.
- No tracking, no analytics, no remote code execution. The only
  network calls are to Open-Meteo (weather) and the GitHub
  contributions API (streak), both of which are optional.
- The GitHub streak widget depends on a third-party public API that
  isn't affiliated with GitHub — if it's ever down or rate-limited,
  the widget just says so and stays out of the way.

## License

MIT — see [LICENSE](LICENSE).
"# Terminal-Tab" 

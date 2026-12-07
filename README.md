# RaceClub — Zero-React GPU-Accelerated Guided Stepper

Live demo: **https://boomskats.github.io/rclive/**

Drop-in replacement for `HomeHowto.tsx` on [raceclub.live](https://raceclub.live/) — replaces the horizontal multi-phone scroller, 7 static WebP screenshots (`90.5 KB`), and React + ReactDOM island (`~186 KB` raw / `~58 KB` gz) with a single persistent phone frame, real vector DOM screens, Shepherd-style spotlights, and `~1.6 KB` gzipped vanilla JS.

## Files

- `HomeHowto.astro` — Zero-dependency Astro component (uses DaisyUI `--color-*` variables with fallbacks; drop straight into your Astro project).
- `index.html` — Standalone interactive preview with Responsive / Mobile 390px and Light / Dark theme toggles.

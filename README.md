# RaceClub — Zero-React GPU-Accelerated Guided Stepper

Live demo: **https://boomskats.github.io/rclive/**

Drop-in replacement for `HomeHowto.tsx` on [raceclub.live](https://raceclub.live/) — replaces the horizontal multi-phone scroller, 7 static WebP screenshots (`90.5 KB`), and React + ReactDOM island (`~186 KB` raw / `~58 KB` gz) with a single persistent phone frame, real vector DOM screens, Shepherd-style spotlights, and `~1.6 KB` gzipped vanilla TypeScript.

## Project Structure

```text
├── index.html                           # Zero-build standalone preview (GitHub Pages)
└── src/components/howto/
    ├── HomeHowto.astro                  # Thin orchestrator (imports screens + stepper.ts)
    ├── steps.ts                         # Typed step metadata (single source of truth)
    ├── stepper.ts                       # Zero-dependency TS controller (~1.1 KB minified+gz)
    ├── howto.css                        # GPU transitions, spotlight scrim, and phone UI styles
    ├── StepRail.astro                   # 7-segment GPU scaleX progress bar
    ├── StepGuide.astro                  # Mobile active card + desktop 7-step list
    ├── PhoneFrame.astro                 # Persistent phone bezel + RaceClub app bar (<slot />)
    └── screens/
        ├── CreateEvent.astro            # Step 1
        ├── AddStages.astro              # Step 2
        ├── AddParticipants.astro        # Step 3
        ├── AssignNfc.astro              # Step 4
        ├── ShareLink.astro              # Step 5
        ├── MarkTimes.astro              # Step 6
        └── LiveResults.astro            # Step 7
```

> Inside the real Astro + Tailwind/DaisyUI repo, most of `howto.css` can be swapped for existing DaisyUI utility classes (`mockup-phone`, `btn`, `card`), keeping only the GPU screen transitions and spotlight/pulse rules.

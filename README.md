# Impossible Login Button

> A playful glassmorphic login card whose spring-tethered submit button physically dodges your cursor until valid credentials tame it.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Canvas 2D](https://img.shields.io/badge/Canvas_2D-0A0A0A?style=flat-square&logo=html5&logoColor=34d399)

---

## Overview

A dark frosted-glass authentication UI framed by a spinning conic-gradient border and ambient drifting orbs. While the email or password is invalid, the submit button darts away from the mouse on a spring-damped physics tether, leaving a dashed home socket behind and keeping score of every dodge. Completing both fields smoothly calms and unlocks the button, revealing an emerald `Sign In →` state, a confetti burst, and a patience rank summary.

## Features

- **Physics-Driven Runaway Button** — A `requestAnimationFrame` spring-damper simulation repels the `#cta` button from mouse pointers, tilts it proportionally to horizontal velocity (up to `±9°`), and stretches an SVG dashed tether back to its socket.
- **Adaptive Evasion Difficulty** — With `0` valid fields, the button flees strongly (`155px` radius); with `1` valid field, it softens (`118px` radius); with `2` valid fields, it locks calmly at center and shifts the whole stage to emerald.
- **Live Telemetry & Snarky Feedback** — Tracks total evasions in a popping dodge badge, rotates through playful tease messages, flashes short button labels (`Missed!`, `Nope!`, `Too slow!`, `Unstoppable`), and unlocks a lock-shackle icon pill.
- **Real-Time Form Validation** — Validates email format and an `8+` character password requirement with a live strength bar (`0/8` counter), animated checkmarks, error shake hints, and a show/hide password toggle.
- **Success Overlay & Confetti** — Valid submission runs a `950ms` spinner state, awards a patience rank (`Sniper`, `Speedy`, `Persistent`, or `Legend`), animates an SVG checkmark ring, and fires a `90`-piece Canvas 2D confetti celebration (skipped under `prefers-reduced-motion`).
- **One-Click Replay** — Clicking `Play again` cleanly resets inputs, validation states, password visibility, lock badge, and dodge count.

## Controls & Interactions

| Input / Control | Action |
| :--- | :--- |
| Hover / chase button while incomplete | Repels the button along its spring tether and increments the dodge counter (fine mouse pointers) |
| Click button while incomplete | Triggers an immediate escape hop and displays field validation errors if submitted via keyboard |
| Email & Password inputs | Live-validate format (`name@domain.tld`) and `8+` char length with strength meter |
| Password eye button (`#eye`) | Toggle password visibility between masked and plain text |
| `Forgot?` / `Sign up free` links | Show helpful inline hint messages in the status chip and focus the email field |
| Submit with valid credentials | Plays spinner animation, unlocks success overlay, and triggers confetti |
| `Play again` (`#retryBtn`) | Reset the entire card and dodge counter to start over |

## Project Structure

```text
impossible-login-button/
├── index.html   # Login card markup, SVG tether/dock, telemetry strip, and success overlay
├── style.css    # Glassmorphic stage, @property spinning border, animations, and responsive rules
├── script.js    # Spring physics loop, adaptive evasion, validation, confetti, and replay logic
└── README.md    # Project documentation
```

## Getting Started

No build step or package installation required.

1. **Open directly**: Open `index.html` in any modern browser.
2. **Via the [Playground](../../README.md) dashboard** (from the repository root): Run `node server.js` (or `start-playground.bat` on Windows) and open `http://localhost:8000/#impossible-login-button`.
3. **Standalone local server** (from this folder):
   ```bash
   python -m http.server 8000
   ```

## Tech Stack

- **HTML5** — Semantic `<form novalidate>`, ARIA live regions (`aria-live="polite"`), inline SVG tether and icons, and celebration `<canvas>`
- **CSS3** — Registered `@property --angle` conic border animation, `backdrop-filter` glassmorphism, radial dot grid, ambient keyframe orbs, and `prefers-reduced-motion` support
- **JavaScript (ES6+)** — `requestAnimationFrame` spring-damper physics, Pointer Events (`pointer: fine` detection), regex validation, async submit state flow, and Canvas 2D confetti

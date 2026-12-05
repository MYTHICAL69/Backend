# Experiment 02 — CSS Design Systems (Selectors, Layout & Animations)

**Student:** Dhruv Puravia (SAP ID: `590018681`) · **Course:** Backend Development (`CSFS3008P`) · **Batch:** 05 (Core)

## 1. Aim
To demonstrate inline, internal, and external CSS application methods, CSS selector specificity, Flexbox and CSS Grid layouts, and CSS transitions and `@keyframes` animations.

## 2. Connections & Architecture
- [`index-inline.html`](./index-inline.html) — Applies styles directly through HTML `style=""` attributes.
- [`index-internal.html`](./index-internal.html) — Embeds rules inside a `<style>` block in `<head>`.
- [`index-external.html`](./index-external.html) — Links to the external stylesheet [`styles.css`](./styles.css) via `<link rel="stylesheet" href="styles.css">`.
- [`index-selectors.html`](./index-selectors.html) — Demonstrates universal, element, class, ID, attribute, pseudo-class, and combinator selectors.
- [`index-layout.html`](./index-layout.html) — Demonstrates Flexbox alignment and 2D CSS Grid layouts.
- [`index-animations.html`](./index-animations.html) — Demonstrates CSS transitions, timing functions, and `@keyframes` animations.
- [`index.html`](./index.html) — Experiment hub and report page linking all six demonstrations.

## 3. Installation & How to Run
No dependencies required.
1. Open [`index.html`](./index.html) (or any `index-*.html` file) in a browser, keeping `styles.css` in the same folder as `index-external.html`.
2. Or run a local static server from the repo root:
   ```bash
   python -m http.server 8080
   ```
   Then open `http://localhost:8080/Lab/Experiment-2/`.

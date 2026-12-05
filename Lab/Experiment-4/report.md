# Experiment 04 — Bootstrap & Tailwind CSS Frameworks

**Student:** Dhruv Puravia (SAP ID: `590018681`) · **Course:** Backend Development (`CSFS3008P`) · **Batch:** 05 (Core)

## 1. Aim
To compare and implement responsive UI components using **Bootstrap 5** (component-driven framework) alongside **Tailwind CSS** (utility-first framework) in a unified web page.

## 2. Connections & Architecture
- [`experiment04-bootstrap-tailwind.html`](./experiment04-bootstrap-tailwind.html) connects to two external CDNs:
  - **Bootstrap 5.3.3** CSS & JS bundle (`cdn.jsdelivr.net/npm/bootstrap@5.3.3`) for prebuilt grid, cards, navbar, and buttons.
  - **Tailwind CSS** CDN (`cdn.tailwindcss.com`) configured with `preflight: false` so Tailwind's CSS reset does not override Bootstrap base styles.
- [`index.html`](./index.html) provides the Experiment 04 hub and project report.

## 3. Installation & How to Run
No local installation required (internet connection needed to load Bootstrap and Tailwind CDNs).
1. Open [`experiment04-bootstrap-tailwind.html`](./experiment04-bootstrap-tailwind.html) in a browser, or visit via a local server:
   ```bash
   python -m http.server 8080
   ```
   Open `http://localhost:8080/Lab/Experiment-4/experiment04-bootstrap-tailwind.html`.

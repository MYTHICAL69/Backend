# Experiments 09, 10 & 11 — AJAX, JSON, XML & jQuery Student Directory

**Student:** Dhruv Puravia (SAP ID: `590018681`) · **Course:** Backend Development (`CSFS3008P`) · **Batch:** 05 (Core)

## 1. Aim
To asynchronously fetch, parse, and render structured data from both JSON and XML files without reloading the page using jQuery `$.ajax()`, the native Fetch API, and `DOMParser`.

## 2. Connections & Architecture
- [`index.html`](./index.html) (and [`index (1).html`](./index%20(1).html)) — Loads [`style.css`](./style.css), jQuery 3.7.1 CDN, and [`app.js`](./app.js).
- [`app.js`](./app.js) —
  - Clicking **Load JSON Students** issues an asynchronous `$.ajax` GET request to [`students.json`](./students.json).
  - Clicking **Load XML Students** calls `fetch("students.xml")` and parses [`students.xml`](./students.xml) with `DOMParser`.
  - Both paths render rows safely into `#studentTable` using `textContent` to prevent XSS.

## 3. Installation & How to Run
> **Important:** Browsers block `fetch()` / AJAX requests over `file://`. Always run over HTTP (`localhost` or GitHub Pages).

1. Start a local static HTTP server from the folder or repository root:
   ```bash
   cd Lab/Experiment-9_10_11
   python -m http.server 8080
   ```
2. Open `http://localhost:8080/index.html` in your browser and click **Load JSON Students** or **Load XML Students**.

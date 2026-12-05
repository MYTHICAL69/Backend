# Assignment 01 — Browser Persistence Notes & To-Do App

**Student:** Dhruv Puravia (SAP ID: `590018681`) · **Course:** Backend Development (`CSFS3008P`) · **Batch:** 05 (Core)

## 1. Aim
To build a persistent client-side CRUD application demonstrating browser **Web Storage API (`localStorage`)**, JSON serialization/deserialization (`JSON.stringify` / `JSON.parse`), search filtering, and live DOM rendering.

## 2. Connections & Architecture
- [`index.html`](./index.html) links [`style.css`](./style.css) and loads [`script.js`](./script.js).
- [`script.js`](./script.js) reads and writes the `"notes"` key in `window.localStorage`, storing an array of objects (`{ id, text, completed, createdAt, updatedAt }`).
- UI controls connect directly to CRUD handlers: **Add Note** (`addNote`), **Edit** (`editNote`), **Delete** (`deleteNote`), **Clear All** (`clearAllNotes`), and live search (`renderNotes`).

## 3. Installation & How to Run
No server or package installation required.
1. Open [`index.html`](./index.html) directly in Chrome/Edge or via `python -m http.server 8080`.
2. Add, edit, search, and delete notes, then refresh the page to verify persistence in DevTools → **Application → Local Storage**.

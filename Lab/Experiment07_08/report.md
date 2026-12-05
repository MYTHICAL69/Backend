# Experiments 07 & 08 — ES6+ JavaScript & Interactive DOM To-Do App

**Student:** Dhruv Puravia (SAP ID: `590018681`) · **Course:** Backend Development (`CSFS3008P`) · **Batch:** 05 (Core)

## 1. Aim
To build an interactive browser To-Do list using modern ES6+ JavaScript features (arrow functions, template literals, spread syntax, destructuring, default parameters) and DOM manipulation APIs (`createElement`, `append`, `classList.toggle`, `addEventListener`).

## 2. Connections & Architecture
- [`index.html`](./index.html) defines the input field (`#taskInput`), add button (`#addBtn`), and task container (`#taskList`), and loads [`app.js`](./app.js) via `<script src="app.js"></script>`.
- [`app.js`](./app.js) attaches click listeners to add tasks, toggle `.done` strikethrough styling on click, and remove `<li>` nodes on Delete, while logging ES6+ examples to the browser console.

## 3. Installation & How to Run
No packages or backend server required.
1. Open [`index.html`](./index.html) in a browser (or via `python -m http.server 8080`).
2. Add tasks, click a task to toggle completion, click **Delete** to remove, and open DevTools Console (`F12`) to view ES6+ outputs.

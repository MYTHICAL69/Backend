# Experiment 01 — HTML5 Architecture & Repository Setup

**Student:** Dhruv Puravia (SAP ID: `590018681`) · **Course:** Backend Development (`CSFS3008P`) · **Batch:** 05 (Core)

## 1. Aim
To understand semantic HTML5 page structure, standard document elements (headings, lists, links, tables, buttons), and clean Git repository organization using `Lab/` and `Theory/` directories.

## 2. Connections & Architecture
- **Entry Page:** [`index.html`](./index.html) is a standalone static HTML5 document with no external CSS/JS dependencies.
- **External Link:** Connects to MDN HTML documentation via an `<a>` hyperlink.
- **Portfolio Integration:** Linked directly from the root [`index.html`](../../index.html) and [`README.md`](../../README.md) for GitHub Pages hosting.

## 3. Installation & How to Run
No server or package installation is required.
1. Open [`index.html`](./index.html) directly in any web browser, **or** serve the repository locally:
   ```bash
   python -m http.server 8080
   ```
2. Visit `http://localhost:8080/Lab/Experiment1/index.html`.

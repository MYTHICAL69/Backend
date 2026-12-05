# Experiment 12 — Node.js & Express REST API

**Student:** Dhruv Puravia (SAP ID: `590018681`) · **Course:** Backend Development (`CSFS3008P`) · **Batch:** 05 (Core)

## 1. Aim
To build a backend HTTP server using **Node.js** and **Express.js** demonstrating text, HTML, and JSON responses, HTTP status codes, dynamic route parameters (`/user/:id`), and query string parsing (`/search`).

## 2. Connections & Architecture
- [`script.js`](./script.js) — Standalone Node.js warm-up script illustrating ES6 template strings and `Array.prototype.reduce`.
- [`app.js`](./app.js) — Express v5 HTTP server listening on `http://localhost:3000` with 7 routes:
  - `GET /` → Plain greeting (`Hello from Express!`)
  - `GET /text` → Text response
  - `GET /html` → HTML heading response
  - `GET /json` → JSON object `{ name, course }`
  - `GET /status` → Explicit HTTP `200` status response
  - `GET /user/:id` → Dynamic route parameter (`req.params.id`)
  - `GET /search?name=...&age=...` → Query parameter extraction (`req.query`)
- [`package.json`](./package.json) — Declares `express` (`^5.2.1`) and `"start": "node app.js"`.

## 3. Installation & How to Run
- **Prerequisites:** Node.js (v18+ or LTS) and npm.
1. Install dependencies:
   ```bash
   cd Lab/Experiment12/nodejs-express-lab
   npm install
   ```
2. Run the standalone Node script (optional):
   ```bash
   node script.js
   ```
3. Start the Express server:
   ```bash
   npm start
   ```
4. Test endpoints in a browser or `curl`:
   - `http://localhost:3000/`
   - `http://localhost:3000/json`
   - `http://localhost:3000/user/590018681`
   - `http://localhost:3000/search?name=Dhruv&age=20`

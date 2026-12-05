# Experiment 13 — MongoDB & Mongoose ODM

**Student:** Dhruv Puravia (SAP ID: `590018681`) · **Course:** Backend Development (`CSFS3008P`) · **Batch:** 05 (Core)

## 1. Aim
To connect an Express.js backend to **MongoDB** using the **Mongoose** Object Data Modeling (ODM) library, define structured schemas with validation and timestamps, and expose CRUD REST API endpoints.

## 2. Connections & Architecture
- [`index.js`](./index.js) — Connects Express (`^5.2.1`) to MongoDB (`mongodb://127.0.0.1:27017/backend_lab` or `process.env.MONGO_URI`) via `mongoose.connect()`.
- **Schema (`Student`):** Enforces `name` (required String), `sapId` (required unique String), `batch`, `course`, and automatic `createdAt` / `updatedAt` timestamps.
- **API Endpoints (Port `3001`):**
  - `GET /` → Service status and MongoDB connection state
  - `GET /students` → Lists all stored student documents
  - `POST /students` → Validates and inserts a new student document
  - `DELETE /students/:id` → Deletes a student document by MongoDB `_id`
- [`package.json`](./package.json) — Declares `express` and `mongoose` dependencies and `"start": "node index.js"`.

## 3. Installation & How to Run
- **Prerequisites:** Node.js, npm, and MongoDB running locally on `127.0.0.1:27017` (or `MONGO_URI` pointing to MongoDB Atlas).
1. Install dependencies:
   ```bash
   cd Lab/Experiment13/mongoose-demo
   npm install
   ```
2. Ensure the MongoDB service is running (`net start MongoDB` on Windows or `mongod`).
3. Start the server:
   ```bash
   npm start
   ```
4. Test in a browser or terminal:
   ```bash
   curl http://localhost:3001/
   curl -X POST http://localhost:3001/students -H "Content-Type: application/json" -d "{\"name\":\"Dhruv Puravia\",\"sapId\":\"590018681\"}"
   curl http://localhost:3001/students
   ```

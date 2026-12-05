# Mini Project — Blog Content Management System (CMS)

**Student:** Dhruv Puravia (SAP ID: `590018681`) · **Course:** Backend Development (`CSFS3008P`) · **Batch:** 05 (Core)

## 1. Aim
To build a server-rendered **Blog Content Management System (CMS)** using **Node.js**, **Express.js**, **EJS templates**, and the official **MongoDB Node.js Driver**, supporting post creation, input validation, chronological listing, and individual post retrieval by `ObjectId`.

## 2. Connections & Architecture
- **Server (`app.js`):** Connects to MongoDB at `mongodb://127.0.0.1:27017` (`cms_lab` database, `posts` collection) using `MongoClient`, configures `express.urlencoded`, serves static assets from `public/`, and renders EJS views from `views/`.
- **Views (`views/`):**
  - `posts.ejs` (`GET /`) — Lists all blog posts sorted newest first (`createdAt: -1`), linking each title to `/posts/:id`.
  - `new-post.ejs` (`GET /posts/new`) — Form submitting `title`, `content`, and `author` via `POST /posts`.
  - `post.ejs` (`GET /posts/:id`) — Queries MongoDB by `new ObjectId(req.params.id)` and renders the full post.
- **Styling & Evidence:** [`public/style.css`](./public/style.css) styles all views; [`screenshots/`](./screenshots/) captures working UI flows.

## 3. Installation & How to Run
- **Prerequisites:** Node.js, npm, and MongoDB running locally on `127.0.0.1:27017`.
1. Install dependencies:
   ```bash
   cd Lab/cms-lab
   npm install
   ```
2. Ensure MongoDB is running (`net start MongoDB` on Windows or `mongod`).
3. Start the server:
   ```bash
   node app.js
   ```
4. Open `http://localhost:3000/` in your browser.

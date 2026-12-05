# Assignment 02 — PostgreSQL as SQL + NoSQL (Working with JSONB)

**Student:** Dhruv Puravia (SAP ID: `590018681`) · **Course:** Backend Development (`CSFS3008P`) · **Batch:** 05 (Core)

## 1. Aim
To explore how PostgreSQL's `JSONB` data type enables hybrid SQL + NoSQL modeling in a single relational table, compare JSONB operators (`->`, `->>`, `@>`, `?`) and GIN indexing against MongoDB queries, and implement a hands-on Product Catalog schema.

## 2. Connections & Architecture
- [`assignment2.md`](./assignment2.md) — Complete written answers for Part A (Conceptual Questions 1–5) and Part B (Tasks 1–7 SQL & MongoDB queries).
- [`index.html`](./index.html) — Interactive GitHub Pages web reader that fetches `assignment2.md`, parses Markdown with `marked.js`, generates a sticky Table of Contents, and applies syntax highlighting via `highlight.js`.
- **Database Flow:** Combines typed relational columns (`id`, `name`, `category`, `price`) with a flexible `attributes JSONB` column indexed via `GIN (attributes)`.

## 3. Installation & How to Run
- **View Report Online / Locally:** Open [`index.html`](./index.html) over HTTP (`python -m http.server 8080` → `http://localhost:8080/Theory/Assignment02_PostgreSQL_JSONB/`).
- **Run SQL Queries Locally:**
  1. Install PostgreSQL 15+ (or use `psql` / pgAdmin).
  2. Create a database (`CREATE DATABASE catalog_db;`) and execute the SQL statements from Part B (`Tasks 1–6`) in [`assignment2.md`](./assignment2.md).
  3. Optionally run the equivalent MongoDB shell commands in Task 7 using `mongosh`.

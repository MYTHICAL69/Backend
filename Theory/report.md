# Theory & Assignments — Consolidated Project Report

**Student:** Dhruv Puravia (SAP ID: `590018681`) · **Course:** Backend Development (`CSFS3008P`) · **Batch:** 05 (Core) · **Faculty:** Prateek Raj

## Overview
This directory contains all Theory assignments, unit demonstrations, and architectural implementations for Backend Development (`CSFS3008P`):

| Item | Topic | Aim | Connections / Key Files | Report |
|---|---|---|---|---|
| **Assignment 01** | Browser Persistence Notes App | Client-side CRUD with `localStorage` & JSON | `index.html` ↔ `style.css` + `script.js` | [Assignment 01 Report](./Assignment01_ToDoApp/report.md) |
| **Assignment 02** | PostgreSQL SQL + NoSQL (`JSONB`) | Hybrid relational + JSONB queries & GIN indexing | `index.html` ↔ `assignment2.md` | [Assignment 02 Report](./Assignment02_PostgreSQL_JSONB/report.md) |
| **Assignment 03** | Event-Driven Serverless | AWS EventBridge, SQS, SNS & failure handling | `BackendAssignment03Event-DrivenServerless.pptx` | [Assignment 03 Report](./Assignment03_EventDrivenServerless/report.md) |
| **Socket.IO Chat** | Real-Time WebSockets | Room-based multi-client chat over Socket.IO | `client/index.html` + `script.js` ↔ `server/server.js` | [Socket.IO Report](./SocketIO-Chat/report.md) |
| **Unit 1 – FastAPI** | ASGI + Jinja2 Templates | Dynamic HTML template rendering via FastAPI | `main.py` ↔ `templates/index.html` | [FastAPI Report](./Unit1/FASTAPI/report.md) |
| **Unit 1 – Flask** | Flask Microframework | Lightweight HTML + JSON REST routes | `app.py` (port `5000`) | [Flask Report](./Unit1/flask_server/report.md) |
| **Unit 2 – Basic Auth** | HTTP Basic Authentication | Stateless `HTTPBasic` dependency guard | `main.py` (`/protected`) | [Basic Auth Report](./Unit2/Authentication/report.md) |
| **Unit 2 – Data Model** | SQLAlchemy + SQLite ORM | Normalized `Department`, `Student`, `Course`, `Enrollment` | `main.py` ↔ `students.db` | [DataModel Report](./Unit2/DataModel/report.md) |
| **Unit 2 – JWT Auth** | OAuth2 + JWT + Bcrypt | Token issuance & protected route verification | `main.py` ↔ `auth.py`, `models.py`, `database.py` ↔ `students.db` | [JWT Auth Report](./Unit2/JWT_Authentication/report.md) |
| **Unit 3 – Docker CI/CD** | Containerized FastAPI + CI/CD | FastAPI middleware, `automationTesting.py`, Docker & GitHub Actions | `main.py`, `Dockerfile`, `docker-compose.yml`, `.github/workflows/main.yml` | [Unit 3 Report](./Unit3/FastAPI-Docker-CICD/report.md) |

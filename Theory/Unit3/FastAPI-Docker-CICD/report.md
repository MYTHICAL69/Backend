# Unit 3 — FastAPI Containerization, Automated Testing & Docker CI/CD

**Student:** Dhruv Puravia (SAP ID: `590018681`) · **Course:** Backend Development (`CSFS3008P`) · **Batch:** 05 (Core)

## 1. Aim
To build an observable **FastAPI** service with request-timing middleware, automate endpoint verification in Python, containerize the app with **Docker & Docker Compose**, and automate CI/CD via **GitHub Actions**.

## 2. Connections & Architecture
- [`main.py`](./main.py) — FastAPI service with HTTP timing middleware (`log_requests`) and endpoints `GET /`, `GET /health`, and `GET /students`.
- [`automationTesting.py`](./automationTesting.py) — Automated HTTP test runner using `requests` to validate HTTP `200` and JSON payloads across `/`, `/health`, and `/students`.
- [`Dockerfile`](./Dockerfile) & [`docker-compose.yml`](./docker-compose.yml) — Packages `requirements.txt` and launches `uvicorn` on port `8000`.
- [`.github/workflows/main.yml`](./.github/workflows/main.yml) — CI/CD pipeline triggered on pushes to `main` that installs dependencies, runs `automationTesting.py`, and builds/pushes the Docker image.

## 3. Installation & How to Run
- **Run Locally (Python):**
  ```bash
  cd Theory/Unit3/FastAPI-Docker-CICD
  pip install -r requirements.txt
  uvicorn main:app --reload
  ```
  In a second terminal, run the automated tests:
  ```bash
  python automationTesting.py
  ```
- **Run with Docker Compose (optional if Docker Desktop is installed):**
  ```bash
  docker compose up --build
  ```
  Open `http://localhost:8000/docs`.

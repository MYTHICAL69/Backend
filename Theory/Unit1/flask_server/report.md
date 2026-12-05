# Unit 1 — Flask Microframework Server

**Student:** Dhruv Puravia (SAP ID: `590018681`) · **Course:** Backend Development (`CSFS3008P`) · **Batch:** 05 (Core)

## 1. Aim
To configure a lightweight **Flask** web server exposing both an HTML status dashboard and JSON REST endpoints (`/health`, `/api/student`).

## 2. Connections & Architecture
- [`app.py`](./app.py) — Initializes `Flask(__name__)` and binds:
  - `GET /` → Styled HTML status page with student metadata and endpoint links
  - `GET /health` → JSON `{ "status": "healthy", "framework": "Flask" }`
  - `GET /api/student` → JSON student profile (`name`, `sap_id`, `batch`, `course`)
- [`Pipfile`](./Pipfile) & [`Pipfile.lock`](./Pipfile.lock) — Declare `flask`.

## 3. Installation & How to Run
- **Prerequisites:** Python 3.10+ and `flask`.
1. Install Flask (if needed):
   ```bash
   cd Theory/Unit1/flask_server
   pip install flask
   ```
2. Run the Flask server:
   ```bash
   python app.py
   ```
3. Open `http://127.0.0.1:5000/` in your browser.

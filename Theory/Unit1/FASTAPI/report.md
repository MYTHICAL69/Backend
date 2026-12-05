# Unit 1 — FastAPI & Jinja2 Templates

**Student:** Dhruv Puravia (SAP ID: `590018681`) · **Course:** Backend Development (`CSFS3008P`) · **Batch:** 05 (Core)

## 1. Aim
To build a Python asynchronous web endpoint using **FastAPI** and **Jinja2Templates** that injects dynamic student context data into server-rendered HTML.

## 2. Connections & Architecture
- [`main.py`](./main.py) — Initializes `FastAPI()` and points `Jinja2Templates(directory="templates")` to [`templates/index.html`](./templates/index.html).
- `GET /` passes `request`, `name`, `sap_id`, and `batch` context variables to `templates.TemplateResponse(...)`.
- [`Pipfile`](./Pipfile) & [`Pipfile.lock`](./Pipfile.lock) — Declare `fastapi`, `uvicorn`, and `jinja2`.

## 3. Installation & How to Run
- **Prerequisites:** Python 3.10+ with `fastapi`, `uvicorn`, and `jinja2`.
1. Install dependencies (via `pip` or `pipenv`):
   ```bash
   cd Theory/Unit1/FASTAPI
   pip install fastapi uvicorn jinja2
   ```
2. Start the ASGI server:
   ```bash
   uvicorn main:app --reload
   ```
3. Open `http://127.0.0.1:8000/` (or `http://127.0.0.1:8000/docs` for Swagger UI).

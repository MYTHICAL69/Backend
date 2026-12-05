# Unit 2 — HTTP Basic Authentication (FastAPI)

**Student:** Dhruv Puravia (SAP ID: `590018681`) · **Course:** Backend Development (`CSFS3008P`) · **Batch:** 05 (Core)

## 1. Aim
To implement stateless **HTTP Basic Authentication** in FastAPI using `HTTPBasic` security dependencies and `401 Unauthorized` `WWW-Authenticate: Basic` challenge responses.

## 2. Connections & Architecture
- [`main.py`](./main.py) — Instantiates `FastAPI()` and `HTTPBasic()`.
- `verify_basic_auth` dependency extracts `HTTPBasicCredentials` from the `Authorization: Basic ...` header, validates `username` (`admin`) and `password` (`secret123`), and raises `401` on mismatch.
- `GET /protected` injects `verify_basic_auth` via `Depends(...)` and returns `{ "message": "Hello, <username>!" }`.

## 3. Installation & How to Run
- **Prerequisites:** Python 3.10+ with `fastapi` and `uvicorn`.
1. Install dependencies:
   ```bash
   cd Theory/Unit2/Authentication
   pip install fastapi uvicorn
   ```
2. Start the server:
   ```bash
   uvicorn main:app --reload
   ```
3. Test in browser or `curl`:
   - Open `http://127.0.0.1:8000/docs` or run:
   ```bash
   curl -u admin:secret123 http://127.0.0.1:8000/protected
   ```

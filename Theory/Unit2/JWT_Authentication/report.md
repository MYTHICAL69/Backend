# Unit 2 — JWT Authentication Suite (FastAPI + Bcrypt + SQLite)

**Student:** Dhruv Puravia (SAP ID: `590018681`) · **Course:** Backend Development (`CSFS3008P`) · **Batch:** 05 (Core)

## 1. Aim
To implement secure **JSON Web Token (JWT)** authentication using **FastAPI**, **OAuth2PasswordBearer**, **Passlib/Bcrypt** password hashing, and **SQLAlchemy + SQLite** user persistence.

## 2. Connections & Architecture
- [`database.py`](./database.py) — Configures SQLite (`sqlite:///./students.db`), `SessionLocal`, `Base`, and `get_db()` generator dependency.
- [`models.py`](./models.py) — Defines the `Student` table (`id`, `name`, `email`, `hashed_password`).
- [`auth.py`](./auth.py) — Handles password hashing (`CryptContext(schemes=["bcrypt"])`), HS256 JWT signing (`create_access_token`), decoding (`decode_token`), and user lookup (`get_current_user`).
- [`main.py`](./main.py) — Creates tables and exposes:
  - `GET /` — API overview
  - `POST /register` — Hashes password and persists a new student
  - `POST /login` — Verifies credentials and issues a Bearer JWT (`access_token`)
  - `GET /protected` — Validates the `Authorization: Bearer <token>` header via `Depends(get_current_user)`

## 3. Installation & How to Run
- **Prerequisites:** Python 3.10+ with `fastapi`, `uvicorn`, `sqlalchemy`, `python-jose[cryptography]`, `passlib[bcrypt]`, and `bcrypt<4.1.0`.
1. Install dependencies:
   ```bash
   cd Theory/Unit2/JWT_Authentication
   pip install fastapi uvicorn sqlalchemy "python-jose[cryptography]" "passlib[bcrypt]" "bcrypt<4.1.0"
   ```
2. Start the server:
   ```bash
   uvicorn main:app --reload
   ```
3. Open `http://127.0.0.1:8000/docs` to test `/register`, `/login`, and `/protected` interactively.

# Unit 2 — Relational Data Modeling with SQLAlchemy & SQLite

**Student:** Dhruv Puravia (SAP ID: `590018681`) · **Course:** Backend Development (`CSFS3008P`) · **Batch:** 05 (Core)

## 1. Aim
To design normalized relational database tables with one-to-many and many-to-many relationships using **SQLAlchemy ORM** backed by **SQLite** (`students.db`).

## 2. Connections & Architecture
- [`main.py`](./main.py) connects to `sqlite:///students.db` via `create_engine("sqlite:///students.db")` and `Session`.
- **ORM Schema & Foreign Keys:**
  - `Department` (`departments`) ← one-to-many → `Student` (`students.department_id`) & `Course` (`courses.department_id`).
  - `Enrollment` (`enrollments`) acts as a composite-key association table (`student_id`, `course_id`, `semester`, `grade`) linking `Student` and `Course`.
- Inserts a `Computer Science` department and `Student` record idempotently, then queries and prints stored rows.

## 3. Installation & How to Run
- **Prerequisites:** Python 3.10+ and `SQLAlchemy`.
1. Install SQLAlchemy (if not already installed):
   ```bash
   cd Theory/Unit2/DataModel
   pip install sqlalchemy
   ```
2. Run the script:
   ```bash
   python main.py
   ```
3. Verify the generated [`students.db`](./students.db) output printed in the terminal.

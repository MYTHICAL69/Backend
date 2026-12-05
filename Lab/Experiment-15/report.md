# Experiment 15 — Django Full-Stack To-Do Application

**Student:** Dhruv Puravia (SAP ID: `590018681`) · **Course:** Backend Development (`CSFS3008P`) · **Batch:** 05 (Core)

## 1. Aim
To develop a full-stack web application using **Django** following the **Model-View-Template (MVT)** architecture, connected to **SQLite** via Django ORM with CSRF-protected forms and dynamic Django Template Language (DTL) views.

## 2. Connections & Architecture
- **Project Config (`todo_project/`):**
  - [`settings.py`](./django_todo_app/todo_project/settings.py) registers the `todo` app and configures SQLite (`db.sqlite3`).
  - [`urls.py`](./django_todo_app/todo_project/urls.py) delegates root routes to `todo.urls`.
- **App (`todo/`):**
  - [`models.py`](./django_todo_app/todo/models.py) defines `Task(title, completed, created_at)` mapped to `db.sqlite3`.
  - [`views.py`](./django_todo_app/todo/views.py) implements `task_list`, `add_task`, `toggle_task`, and `delete_task`.
  - [`urls.py`](./django_todo_app/todo/urls.py) maps `/`, `/add/`, `/toggle/<id>/`, and `/delete/<id>/`.
  - Templates (`base.html`, `navbar.html`, `task_list.html`, `task_item.html`, `add_task.html`) extend `base.html` and load [`style.css`](./django_todo_app/todo/static/todo/style.css).

## 3. Installation & How to Run
- **Prerequisites:** Python 3.10+ and `django`.
1. Install Django (if not already installed):
   ```bash
   pip install django
   ```
2. Run migrations and start the development server:
   ```bash
   cd Lab/Experiment-15/django_todo_app
   python manage.py migrate
   python manage.py runserver
   ```
3. Open `http://127.0.0.1:8000/` in your browser to create, toggle, and delete tasks.

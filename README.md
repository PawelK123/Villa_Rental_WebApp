# 🏖️ Villa Rental — La Marina El Pinet

A full-stack vacation rental web application for a apartment near Alicante, Spain. Built with **React + FastAPI**, backed by **Supabase PostgreSQL**, and containerized with **Docker**.

---

![Moja animacja](Gif/ezgif.com-animated-gif-maker.gif)

---

## ✨ Features

### Guest-facing
- Animated hero section with canvas waves
- Amenity tiles with apartment details
- Masonry photo gallery with lightbox
- Interactive availability calendar
- Smooth-scroll single-page navigation

### Reservation form — validation & business rules
- Email format validation (must be a valid Gmail address)
- Phone number validation (9–15 digits)
- Check-out date cannot be set before check-in date
- Conflict detection — blocks reservations that overlap with existing bookings
- All rules enforced on both frontend and backend

### Admin panel (`/admin`)
- Password-protected via `x-admin-password` header
- View all reservations
- Confirm or cancel individual reservations
- Add new reservation by admin

---

## 🗂️ Project Structure

```
villa-rental/
├── frontend/                   # React + Vite + Tailwind CSS
│   ├── public/
│   │   └── images/             # Apartment photos (img1.jpg – img10.jpg)
│   └── src/
│       └── components/
│           ├── Hero.jsx
│           ├── About.jsx
│           ├── Gallery.jsx
│           ├── Booking.jsx
│           └── Footer.jsx
│
├── backend/                    # FastAPI + SQLAlchemy
│   ├── main.py
│   ├── models.py
│   ├── schemas.py
│   ├── database.py
│   ├── requirements.txt        # Production dependencies
│   └── requirements-dev.txt   # Dev/test dependencies
│
├── docker-compose.yml
└── .gitignore
```

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React, Vite, Tailwind CSS |
| Backend | FastAPI, SQLAlchemy, Pydantic |
| Database | Supabase (PostgreSQL) |
| Testing | pytest, SQLite (test env) |
| Containerization | Docker + docker-compose |

---

## 🚀 Running the Project

### Prerequisites

- Node.js 18+
- Python 3.11+
- A [Supabase](https://supabase.com) project with a PostgreSQL database

---

### Option A — Docker

Create a `.env` file inside the `backend/` directory:

```env
DATABASE_URL=postgresql://...
ADMIN_PASSWORD=your_admin_password
```

> `DATABASE_URL` must be the **Supabase Session Pooler** connection string, not the direct database connection string.

Then start the app:

```bash
docker-compose up --build
```

The app will be available at:

- Frontend: `http://localhost`
- Backend API: `http://localhost:8000`
- API docs: `http://localhost:8000/docs`

In Docker, the frontend is served by **Nginx on port 80**. API requests from the frontend are proxied through `/api` to the backend container.

---

### Option B — Manual Setup

#### Backend

```bash
cd backend
python -m venv venv
venv\Scripts\Activate.ps1
pip install -r requirements.txt
uvicorn main:app --reload
```

Backend available at: `http://localhost:8000`  
API docs available at: `http://localhost:8000/docs`

#### Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend available at: `http://localhost:5173`

---

## 🔧 Environment Variables

### Backend

Create a `.env` file in the `backend/` directory:

```env
DATABASE_URL=postgresql://...    # Supabase Session Pooler URL, not the direct connection string
ADMIN_PASSWORD=your_admin_password
```

> ⚠️ Use the **Session Pooler URL** from your Supabase project settings. Do not use the direct connection URL, otherwise the backend may fail to connect.

### Frontend

Create a `.env` file in the `frontend/` directory:

```env
VITE_ADMIN_PASSWORD=your_admin_password
```

> `VITE_ADMIN_PASSWORD` must match the `ADMIN_PASSWORD` set in the backend `.env`.

---

## 🧪 Running Tests

Tests use an isolated **SQLite** database — the production Supabase database is never touched during testing.

```bash
cd backend
pip install -r requirements-dev.txt
pytest
```

---

## 📸 Photos

Apartment photos are stored in `frontend/public/images/` as `img1.jpg` through `img10.jpg`. They are served as static assets by Vite during development and by the built output in production.

---

## 📄 License

This project is for educational purposes.

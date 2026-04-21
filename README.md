# Learning Node.js + React + RESTful API + MongoDB

A full-stack starter website with:
- **Backend**: Node.js, Express, MongoDB, Mongoose
- **Frontend**: React + Vite
- **API Style**: RESTful CRUD

## Project Structure

```text
backend/   -> Express API + MongoDB
frontend/  -> React website
```

## 1) Prerequisites

- Node.js 18+
- MongoDB (local or cloud URI)

## 2) Setup

```bash
npm run install:all
```

Create backend env file:

```bash
cp backend/.env.example backend/.env
```

Then update `backend/.env` values.

## 3) Run Development

```bash
npm run dev
```

- Frontend: `http://localhost:5173`
- Backend API: `http://localhost:5000`

## 4) API Endpoints

- `GET /api/todos` - list all todos
- `POST /api/todos` - create todo
- `PUT /api/todos/:id` - update todo
- `DELETE /api/todos/:id` - delete todo

## 5) Build Frontend

```bash
npm run build
```

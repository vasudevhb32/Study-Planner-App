# 📚 Study Planner

A full-stack study task manager built with **React (Vite)** on the frontend and **Express + MongoDB (Mongoose)** on the backend. Add tasks with a title, subject, and deadline, mark them complete, and delete them — all backed by a REST API.

![Study Planner](https://img.shields.io/badge/stack-MERN-61DAFB?style=flat-square)
![License](https://img.shields.io/badge/license-ISC-blue?style=flat-square)

---

## ✨ Features

- Create study tasks with title, subject, deadline, and priority
- Mark tasks as complete / undo
- Delete tasks
- Tasks sorted by upcoming deadline
- Retro-styled, responsive UI
- REST API with full CRUD support

---

## 🗂 Project Structure

```
.
├── backend/
│   ├── server.js          # Express app + MongoDB models + routes
│   ├── package.json
│   └── .env               # (not committed) Mongo URL, port
│
└── frontend/
    ├── src/
    │   ├── api/
    │   │   └── studyApi.js    # API calls to the backend
    │   ├── App.jsx
    │   ├── App.css
    │   ├── index.css
    │   └── main.jsx
    ├── index.html
    ├── vite.config.js
    ├── eslint.config.js
    └── package.json
```

---

## 🛠 Tech Stack

**Frontend**
- React 19
- Vite 7
- ESLint

**Backend**
- Node.js + Express 5
- MongoDB + Mongoose
- CORS, dotenv
- Nodemon (dev)

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18+ recommended)
- A MongoDB connection string ([MongoDB Atlas](https://www.mongodb.com/atlas) or local MongoDB)

### 1. Clone the repository

```bash
git clone https://github.com/<your-username>/study-planner.git
cd study-planner
```

### 2. Backend setup

```bash
cd backend
npm install
```

Create a `.env` file in `backend/`:

```env
PORT=3000
MONGO_URL=your_mongodb_connection_string
```

Run the backend:

```bash
npm run dev      # if you add a dev script using nodemon, e.g. "nodemon server.js"
# or
node server.js
```

The API will be available at `http://localhost:3000/api/study`.

> **Tip:** add this script to `backend/package.json` for convenience:
> ```json
> "scripts": {
>   "dev": "nodemon server.js",
>   "start": "node server.js"
> }
> ```

### 3. Frontend setup

```bash
cd ../frontend
npm install
```

Create a `.env` file in `frontend/` (optional — defaults to `http://localhost:3000/api/study`):

```env
VITE_API_URL=http://localhost:3000/api/study
```

Run the frontend:

```bash
npm run dev
```

Visit `http://localhost:5173` in your browser.

---

## 📡 API Reference

Base URL: `/api/study`

| Method | Endpoint          | Description          |
|--------|-------------------|----------------------|
| GET    | `/api/study`      | Get all tasks        |
| POST   | `/api/study`      | Create a new task     |
| PUT    | `/api/study/:id`  | Update a task by ID   |
| DELETE | `/api/study/:id`  | Delete a task by ID   |

**Task schema**

```json
{
  "title": "String (required)",
  "subject": "String (required)",
  "deadline": "Date (required)",
  "priority": "Low | Medium | High (default: Medium)",
  "completed": "Boolean (default: false)"
}
```

---

## 📦 Building for Production

```bash
cd frontend
npm run build
```

This outputs a production build to `frontend/dist`, which can be served by any static host (Vercel, Netlify, GitHub Pages) or served directly from the Express backend.

---

## ☁️ Deployment Notes

- **Backend:** Deploy to a Node host such as Render, Railway, or Fly.io. Set `MONGO_URL` and `PORT` as environment variables in your host's dashboard.
- **Frontend:** Deploy the `dist` folder to Vercel, Netlify, or GitHub Pages. Set `VITE_API_URL` to point to your deployed backend URL.
- Make sure CORS on the backend allows requests from your deployed frontend's domain.

---

## 📝 License

This project is licensed under the ISC License.

---

## 🤝 Contributing

Pull requests are welcome. For major changes, please open an issue first to discuss what you'd like to change.

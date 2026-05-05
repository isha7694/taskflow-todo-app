# 📋 TaskFlow — Full-Stack To-Do List App

A complete To-Do List application built with **Node.js**, **Express.js**, **MongoDB** (backend) and **React** (frontend).

---

##  Project Structure

```
todo-app/
├── backend/                  # Node.js + Express REST API
│   ├── config/
│   │   └── db.js             # MongoDB connection
│   ├── controllers/
│   │   └── todoController.js # Request handlers
│   ├── middleware/
│   │   └── validators.js     # express-validator rules
│   ├── models/
│   │   └── Todo.js           # Mongoose schema
│   ├── routes/
│   │   └── todoRoutes.js     # API route definitions
│   ├── services/
│   │   └── todoService.js    # Business logic / DB queries
│   ├── .env.example
│   ├── .gitignore
│   ├── package.json
│   └── server.js             # Express app entry point
│
└── frontend/                 # React app
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── components/
    │   │   ├── Filters.jsx   # Search & filter bar
    │   │   ├── StatsBar.jsx  # Task count summary
    │   │   ├── TodoCard.jsx  # Individual task card
    │   │   └── TodoForm.jsx  # Create / edit form
    │   ├── hooks/
    │   │   └── useTodos.js   # Custom hook (state + API calls)
    │   ├── services/
    │   │   └── todoAPI.js    # Axios API service layer
    │   ├── App.jsx
    │   ├── App.css
    │   └── index.js
    ├── .env.example
    ├── .gitignore
    └── package.json
```

---

## ⚙️ Backend Setup

### Prerequisites
- Node.js v18+
- A MongoDB Atlas account (free tier works fine)

### 1. Install dependencies
```bash
cd backend
npm install
```

### 2. Configure environment variables
```bash
cp .env.example .env
```
Edit `.env`:
```
PORT=5000
MONGO_URI=mongodb+srv://<user>:<password>@cluster0.xxxxx.mongodb.net/todoDB?retryWrites=true&w=majority
NODE_ENV=development
CLIENT_URL=http://localhost:3000
```

> **Get your MONGO_URI:** Log in to [MongoDB Atlas](https://cloud.mongodb.com) → your cluster → Connect → Connect your application → copy the connection string.

### 3. Start the server
```bash
# Development (auto-restart)
npm run dev

# Production
npm start
```

Server runs at: `http://localhost:5000`

---

## 🌐 API Reference

**Base URL:** `http://localhost:5000/api`

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/todos` | Get all todos (supports filters) |
| GET | `/todos/stats` | Get task counts by status |
| GET | `/todos/:id` | Get a single todo |
| POST | `/todos` | Create a new todo |
| PUT | `/todos/:id` | Update a todo (full) |
| PATCH | `/todos/:id/status` | Update status only |
| DELETE | `/todos/:id` | Delete a todo |

### Query Parameters for GET `/todos`
| Param | Values | Description |
|-------|--------|-------------|
| `search` | any string | Search in title & description |
| `status` | `pending`, `in-progress`, `completed` | Filter by status |
| `priority` | `low`, `medium`, `high` | Filter by priority |
| `sortBy` | `createdAt`, `dueDate`, `priority`, `title` | Sort field |
| `order` | `asc`, `desc` | Sort direction |

### Request Body for POST / PUT
```json
{
  "title": "Buy groceries",
  "description": "Milk, eggs, bread",
  "priority": "medium",
  "status": "pending",
  "dueDate": "2024-12-31",
  "tags": ["shopping", "personal"]
}
```

### PATCH `/todos/:id/status`
```json
{ "status": "completed" }
```

---

## 🧪 Testing with Postman

1. Import the requests manually or test via the UI below.
2. Create a new collection "To-Do API".
3. Add requests for each endpoint above.

**Example — Create Todo:**
- Method: `POST`
- URL: `http://localhost:5000/api/todos`
- Body → raw → JSON:
```json
{
  "title": "Complete assignment",
  "description": "Node.js and React todo app",
  "priority": "high",
  "dueDate": "2024-12-25"
}
```

---

## ⚛️ Frontend Setup

### 1. Install dependencies
```bash
cd frontend
npm install
```

### 2. Configure environment variables
```bash
cp .env.example .env
```
Edit `.env`:
```
REACT_APP_API_URL=http://localhost:5000/api
```

### 3. Start the app
```bash
npm start
```

App runs at: `http://localhost:3000`

---

## 🚀 Deployment

### Backend → Render

1. Push your code to GitHub.
2. Go to [render.com](https://render.com) → New → Web Service.
3. Connect your GitHub repo.
4. Set:
   - **Build command:** `npm install`
   - **Start command:** `node server.js`
   - **Root directory:** `backend`
5. Add environment variables:
   - `MONGO_URI` → your Atlas URI
   - `NODE_ENV` → `production`
   - `CLIENT_URL` → your Netlify URL (add after deploying frontend)
6. Deploy. Copy the Render URL.

### Frontend → Netlify

1. Go to [netlify.com](https://netlify.com) → Add new site → Import from Git.
2. Connect your GitHub repo.
3. Set:
   - **Base directory:** `frontend`
   - **Build command:** `npm run build`
   - **Publish directory:** `frontend/build`
4. Add environment variable:
   - `REACT_APP_API_URL` → `https://your-render-app.onrender.com/api`
5. Deploy.

> After deploying both, update the backend's `CLIENT_URL` env var in Render to your Netlify URL to allow CORS.

---

## ✨ Features

- ✅ Full CRUD for tasks
- 🔍 Search tasks by title/description
- 🔀 Filter by status and priority
- ↕️ Sort by date, priority, or title
- 📊 Live task stats dashboard
- 🎯 Click status badge to cycle through statuses
- 📅 Due date tracking with overdue highlight
- 🏷️ Tag support
- ⚠️ Form validation (frontend + backend)
- 📱 Responsive design

---

## 🧩 Challenges & Solutions

| Challenge | Solution |
|-----------|----------|
| CORS errors between frontend and backend | Configured `cors` middleware with `CLIENT_URL` env variable |
| Search debouncing causing too many API calls | Used `setTimeout` in the Filters component (400ms debounce) |
| Mongoose ObjectId cast errors on invalid IDs | Added `CastError` check in controller error handlers |
| Stats endpoint conflicting with `/:id` route | Placed `/stats` route before `/:id` in Express router |
| Keeping UI in sync after mutations | Used optimistic state updates in `useTodos` hook |

---

## 🛠️ Tech Stack

**Backend:** Node.js, Express.js, MongoDB, Mongoose, express-validator, cors, morgan  
**Frontend:** React 18, Axios, CSS3 (no UI library)  
**Deployment:** Render (backend), Netlify (frontend)

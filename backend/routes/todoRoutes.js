const express = require("express");
const router = express.Router();
const {
  getAllTodos,
  getTodoById,
  createTodo,
  updateTodo,
  deleteTodo,
  updateStatus,
  getTodoStats,
} = require("../controllers/todoController");
const { validateCreateTodo, validateUpdateTodo } = require("../middleware/validators");

// GET /api/todos/stats  — must be before /:id to avoid conflict
router.get("/stats", getTodoStats);

// GET    /api/todos          — get all (supports ?search=&status=&priority=&sortBy=&order=)
// POST   /api/todos          — create new todo
router.route("/").get(getAllTodos).post(validateCreateTodo, createTodo);

// GET    /api/todos/:id      — get one
// PUT    /api/todos/:id      — full update
// DELETE /api/todos/:id      — delete
router.route("/:id").get(getTodoById).put(validateUpdateTodo, updateTodo).delete(deleteTodo);

// PATCH  /api/todos/:id/status  — update status only
router.patch("/:id/status", updateStatus);

module.exports = router;

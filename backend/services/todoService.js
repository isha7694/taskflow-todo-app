const Todo = require("../models/Todo");

// Get all todos with optional filtering & search
const getAllTodos = async ({ search, status, priority, sortBy, order }) => {
  const query = {};

  // Filter by status
  if (status && status !== "all") {
    query.status = status;
  }

  // Filter by priority
  if (priority && priority !== "all") {
    query.priority = priority;
  }

  // Search by title or description
  if (search) {
    query.$or = [
      { title: { $regex: search, $options: "i" } },
      { description: { $regex: search, $options: "i" } },
    ];
  }

  const sortOptions = {};
  const sortField = sortBy || "createdAt";
  sortOptions[sortField] = order === "asc" ? 1 : -1;

  const todos = await Todo.find(query).sort(sortOptions);
  return todos;
};

// Get a single todo by ID
const getTodoById = async (id) => {
  const todo = await Todo.findById(id);
  return todo;
};

// Create a new todo
const createTodo = async (data) => {
  const todo = await Todo.create(data);
  return todo;
};

// Update a todo
const updateTodo = async (id, data) => {
  const todo = await Todo.findByIdAndUpdate(id, data, {
    new: true,         // return updated document
    runValidators: true,
  });
  return todo;
};

// Delete a todo
const deleteTodo = async (id) => {
  const todo = await Todo.findByIdAndDelete(id);
  return todo;
};

// Update status only
const updateStatus = async (id, status) => {
  const todo = await Todo.findByIdAndUpdate(
    id,
    { status },
    { new: true, runValidators: true }
  );
  return todo;
};

// Get todo stats
const getTodoStats = async () => {
  const stats = await Todo.aggregate([
    {
      $group: {
        _id: "$status",
        count: { $sum: 1 },
      },
    },
  ]);
  return stats;
};

module.exports = {
  getAllTodos,
  getTodoById,
  createTodo,
  updateTodo,
  deleteTodo,
  updateStatus,
  getTodoStats,
};

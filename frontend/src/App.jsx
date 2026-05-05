import { useState } from "react";
import { useTodos } from "./hooks/useTodos";
import TodoForm from "./components/TodoForm";
import TodoCard from "./components/TodoCard";
import Filters from "./components/Filters";
import StatsBar from "./components/StatsBar";
import "./App.css";

export default function App() {
  const {
    todos,
    stats,
    loading,
    error,
    filters,
    setFilters,
    createTodo,
    updateTodo,
    updateStatus,
    deleteTodo,
  } = useTodos();

  const [showForm, setShowForm] = useState(false);
  const [editTodo, setEditTodo] = useState(null);
  const [notification, setNotification] = useState(null);

  const notify = (msg, type = "success") => {
    setNotification({ msg, type });
    setTimeout(() => setNotification(null), 3000);
  };

  const handleCreate = async (data) => {
    const result = await createTodo(data);
    if (result.success) {
      setShowForm(false);
      notify("Task created!");
    }
    return result;
  };

  const handleUpdate = async (data) => {
    const result = await updateTodo(editTodo._id, data);
    if (result.success) {
      setEditTodo(null);
      notify("Task updated!");
    }
    return result;
  };

  const handleDelete = async (id) => {
    const result = await deleteTodo(id);
    if (result.success) notify("Task deleted!", "info");
    else notify(result.error, "error");
  };

  const handleStatusChange = async (id, status) => {
    const result = await updateStatus(id, status);
    if (!result.success) notify(result.error, "error");
  };

  const handleFilterChange = (newFilters) => {
    setFilters((prev) => ({ ...prev, ...newFilters }));
  };

  return (
    <div className="app">
      {/* Notification */}
      {notification && (
        <div className={`notification ${notification.type}`}>
          {notification.msg}
        </div>
      )}

      {/* Header */}
      <header className="app-header">
        <div className="header-inner">
          <h1>📋 TaskFlow</h1>
          <button
            className="btn btn-primary"
            onClick={() => { setShowForm(true); setEditTodo(null); }}
          >
            + New Task
          </button>
        </div>
      </header>

      <main className="app-main">
        {/* Stats */}
        <StatsBar stats={stats} />

        {/* Create/Edit Form Modal */}
        {(showForm || editTodo) && (
          <div className="modal-overlay" onClick={(e) => {
            if (e.target.classList.contains("modal-overlay")) {
              setShowForm(false);
              setEditTodo(null);
            }
          }}>
            <div className="modal">
              <TodoForm
                initialData={editTodo}
                onSubmit={editTodo ? handleUpdate : handleCreate}
                onCancel={() => { setShowForm(false); setEditTodo(null); }}
              />
            </div>
          </div>
        )}

        {/* Filters */}
        <Filters filters={filters} onChange={handleFilterChange} />

        {/* Error */}
        {error && (
          <div className="error-banner">
            ⚠️ {error}
          </div>
        )}

        {/* Todo List */}
        {loading ? (
          <div className="loading">
            <div className="spinner" />
            <p>Loading tasks...</p>
          </div>
        ) : todos.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📭</div>
            <h3>No tasks found</h3>
            <p>Create a new task or adjust your filters.</p>
          </div>
        ) : (
          <div className="todo-grid">
            {todos.map((todo) => (
              <TodoCard
                key={todo._id}
                todo={todo}
                onDelete={handleDelete}
                onEdit={(t) => { setEditTodo(t); setShowForm(false); }}
                onStatusChange={handleStatusChange}
              />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

import { useState } from "react";

const PRIORITY_COLORS = { low: "#22c55e", medium: "#f59e0b", high: "#ef4444" };
const STATUS_LABELS = {
  pending: "⏳ Pending",
  "in-progress": "🔄 In Progress",
  completed: "✅ Completed",
};

export default function TodoCard({ todo, onDelete, onEdit, onStatusChange }) {
  const [deleting, setDeleting] = useState(false);
  const [statusChanging, setStatusChanging] = useState(false);

  const handleDelete = async () => {
    if (!window.confirm("Delete this task?")) return;
    setDeleting(true);
    await onDelete(todo._id);
    setDeleting(false);
  };

  const handleStatusCycle = async () => {
    const cycle = { pending: "in-progress", "in-progress": "completed", completed: "pending" };
    const next = cycle[todo.status];
    setStatusChanging(true);
    await onStatusChange(todo._id, next);
    setStatusChanging(false);
  };

  const isOverdue =
    todo.dueDate &&
    todo.status !== "completed" &&
    new Date(todo.dueDate) < new Date();

  return (
    <div className={`todo-card priority-${todo.priority} ${todo.status === "completed" ? "completed" : ""}`}>
      <div
        className="priority-bar"
        style={{ background: PRIORITY_COLORS[todo.priority] }}
      />

      <div className="card-body">
        <div className="card-header">
          <h3 className="todo-title">{todo.title}</h3>
          <div className="card-actions">
            <button className="icon-btn edit" onClick={() => onEdit(todo)} title="Edit">
              ✏️
            </button>
            <button
              className="icon-btn delete"
              onClick={handleDelete}
              disabled={deleting}
              title="Delete"
            >
              🗑️
            </button>
          </div>
        </div>

        {todo.description && (
          <p className="todo-desc">{todo.description}</p>
        )}

        <div className="card-meta">
          <button
            className={`status-badge status-${todo.status}`}
            onClick={handleStatusCycle}
            disabled={statusChanging}
            title="Click to cycle status"
          >
            {statusChanging ? "..." : STATUS_LABELS[todo.status]}
          </button>

          <span className={`due-date ${isOverdue ? "overdue" : ""}`}>
            {todo.dueDate
              ? `📅 ${new Date(todo.dueDate).toLocaleDateString()} ${isOverdue ? "(Overdue)" : ""}`
              : ""}
          </span>
        </div>

        {todo.tags?.length > 0 && (
          <div className="tags">
            {todo.tags.map((tag) => (
              <span key={tag} className="tag">#{tag}</span>
            ))}
          </div>
        )}

        <div className="card-footer">
          <small>Created {new Date(todo.createdAt).toLocaleDateString()}</small>
        </div>
      </div>
    </div>
  );
}

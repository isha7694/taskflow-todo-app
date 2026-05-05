import { useState, useEffect } from "react";

export default function Filters({ filters, onChange }) {
  const [search, setSearch] = useState(filters.search);

  // Debounce search
  useEffect(() => {
    const t = setTimeout(() => onChange({ search }), 400);
    return () => clearTimeout(t);
  }, [search]); // eslint-disable-line

  return (
    <div className="filters">
      <input
        type="search"
        placeholder="🔍 Search tasks..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="search-input"
      />

      <select
        value={filters.status}
        onChange={(e) => onChange({ status: e.target.value })}
      >
        <option value="all">All Status</option>
        <option value="pending">⏳ Pending</option>
        <option value="in-progress">🔄 In Progress</option>
        <option value="completed">✅ Completed</option>
      </select>

      <select
        value={filters.priority}
        onChange={(e) => onChange({ priority: e.target.value })}
      >
        <option value="all">All Priority</option>
        <option value="low">🟢 Low</option>
        <option value="medium">🟡 Medium</option>
        <option value="high">🔴 High</option>
      </select>

      <select
        value={filters.sortBy}
        onChange={(e) => onChange({ sortBy: e.target.value })}
      >
        <option value="createdAt">Sort: Date Created</option>
        <option value="dueDate">Sort: Due Date</option>
        <option value="priority">Sort: Priority</option>
        <option value="title">Sort: Title</option>
      </select>

      <button
        className="btn btn-sm"
        onClick={() => onChange({ order: filters.order === "asc" ? "desc" : "asc" })}
      >
        {filters.order === "asc" ? "↑ Asc" : "↓ Desc"}
      </button>
    </div>
  );
}

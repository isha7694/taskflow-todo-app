import { useState, useEffect, useCallback } from "react";
import { todoAPI } from "../services/todoAPI";

export const useTodos = () => {
  const [todos, setTodos] = useState([]);
  const [stats, setStats] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState({
    search: "",
    status: "all",
    priority: "all",
    sortBy: "createdAt",
    order: "desc",
  });

  const fetchTodos = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const params = {};
      if (filters.search) params.search = filters.search;
      if (filters.status !== "all") params.status = filters.status;
      if (filters.priority !== "all") params.priority = filters.priority;
      params.sortBy = filters.sortBy;
      params.order = filters.order;

      const res = await todoAPI.getAll(params);
      setTodos(res.data.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [filters]);

  const fetchStats = useCallback(async () => {
    try {
      const res = await todoAPI.getStats();
      setStats(res.data.data);
    } catch (err) {
      console.error("Stats error:", err.message);
    }
  }, []);

  useEffect(() => {
    fetchTodos();
    fetchStats();
  }, [fetchTodos, fetchStats]);

  const createTodo = async (data) => {
    try {
      const res = await todoAPI.create(data);
      setTodos((prev) => [res.data.data, ...prev]);
      fetchStats();
      return { success: true };
    } catch (err) {
      return { success: false, error: err.message };
    }
  };

  const updateTodo = async (id, data) => {
    try {
      const res = await todoAPI.update(id, data);
      setTodos((prev) => prev.map((t) => (t._id === id ? res.data.data : t)));
      fetchStats();
      return { success: true };
    } catch (err) {
      return { success: false, error: err.message };
    }
  };

  const updateStatus = async (id, status) => {
    try {
      const res = await todoAPI.updateStatus(id, status);
      setTodos((prev) => prev.map((t) => (t._id === id ? res.data.data : t)));
      fetchStats();
      return { success: true };
    } catch (err) {
      return { success: false, error: err.message };
    }
  };

  const deleteTodo = async (id) => {
    try {
      await todoAPI.delete(id);
      setTodos((prev) => prev.filter((t) => t._id !== id));
      fetchStats();
      return { success: true };
    } catch (err) {
      return { success: false, error: err.message };
    }
  };

  return {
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
    refetch: fetchTodos,
  };
};

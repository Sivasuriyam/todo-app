import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { todoService } from "./api/todoService.js";

import Header from "./components/Header.jsx";
import TodoForm from "./components/TodoForm.jsx";
import Toolbar from "./components/Toolbar.jsx";
import TodoList from "./components/TodoList.jsx";
import EmptyState from "./components/EmptyState.jsx";
import SkeletonList from "./components/SkeletonList.jsx";
import ErrorBanner from "./components/ErrorBanner.jsx";
import Pagination from "./components/Pagination.jsx";

import "./App.css";

const PAGE_SIZE = 8;

export default function App() {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(null);

  const [creating, setCreating] = useState(false);

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all"); // all | completed | pending
  const [page, setPage] = useState(1);

  const [busyIds, setBusyIds] = useState(() => new Set());
  // JSONPlaceholder's mock POST endpoint always echoes back id: 201 and
  // never actually persists anything server-side, so newly created todos
  // are given their own stable local id to avoid key collisions.
  const nextLocalId = useRef(10001);

  const setBusy = (id, on) => {
    setBusyIds((prev) => {
      const next = new Set(prev);
      on ? next.add(id) : next.delete(id);
      return next;
    });
  };

  const loadTodos = useCallback(async (isRefresh = false) => {
    isRefresh ? setRefreshing(true) : setLoading(true);
    setError(null);
    try {
      const data = await todoService.getTodos();
      setTodos(data);
    } catch (e) {
      setError("Couldn't load todos from the server. Check your connection and try again.");
    } finally {
      isRefresh ? setRefreshing(false) : setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadTodos();
  }, [loadTodos]);

  // ---- CREATE ----
  const handleCreate = async (title) => {
    setCreating(true);
    try {
      await todoService.createTodo({ title, completed: false, userId: 1 });
      const localTodo = { id: nextLocalId.current++, title, completed: false, userId: 1 };
      setTodos((prev) => [localTodo, ...prev]);
      return true;
    } catch (e) {
      setError("Couldn't add that task. Please try again.");
      return false;
    } finally {
      setCreating(false);
    }
  };

  // ---- UPDATE: toggle completed ----
  const handleToggle = async (todo) => {
    setBusy(todo.id, true);
    const next = { ...todo, completed: !todo.completed };
    try {
      await todoService.updateTodo(todo.id, { completed: next.completed });
      setTodos((prev) => prev.map((t) => (t.id === todo.id ? next : t)));
    } catch (e) {
      setError(`Couldn't update "${todo.title}". Please try again.`);
    } finally {
      setBusy(todo.id, false);
    }
  };

  // ---- UPDATE: edit title ----
  const handleSaveTitle = async (id, changes) => {
    setBusy(id, true);
    try {
      await todoService.updateTodo(id, changes);
      setTodos((prev) => prev.map((t) => (t.id === id ? { ...t, ...changes } : t)));
    } catch (e) {
      setError("Couldn't save that edit. Please try again.");
    } finally {
      setBusy(id, false);
    }
  };

  // ---- DELETE ----
  const handleDelete = async (todo) => {
    setBusy(todo.id, true);
    try {
      await todoService.deleteTodo(todo.id);
      setTodos((prev) => prev.filter((t) => t.id !== todo.id));
    } catch (e) {
      setError(`Couldn't delete "${todo.title}". Please try again.`);
      setBusy(todo.id, false);
    }
  };

  // ---- derived: search + filter + pagination ----
  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return todos.filter((t) => {
      const matchesQuery = !q || t.title.toLowerCase().includes(q);
      const matchesFilter = filter === "all" || (filter === "completed" ? t.completed : !t.completed);
      return matchesQuery && matchesFilter;
    });
  }, [todos, search, filter]);

  useEffect(() => setPage(1), [search, filter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const pageItems = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const completedCount = todos.filter((t) => t.completed).length;

  const clearFilters = () => {
    setSearch("");
    setFilter("all");
  };

  return (
    <div className="tl-app">
      <div className="tl-shell">
        <Header onRefresh={() => loadTodos(true)} disabled={loading || refreshing} refreshing={refreshing} />

        <div className="tl-sheet">
          <ErrorBanner message={error} onRetry={() => loadTodos()} />

          <TodoForm onCreate={handleCreate} creating={creating} />

          <Toolbar search={search} onSearchChange={setSearch} filter={filter} onFilterChange={setFilter} />

          {!loading && (
            <div className="tl-count">
              {filtered.length} of {todos.length} entries shown · {completedCount} completed overall
            </div>
          )}

          {loading ? (
            <SkeletonList />
          ) : filtered.length === 0 ? (
            <EmptyState hasQuery={!!search || filter !== "all"} onClear={clearFilters} />
          ) : (
            <>
              <TodoList
                todos={pageItems}
                busyIds={busyIds}
                onToggle={handleToggle}
                onDelete={handleDelete}
                onSave={handleSaveTitle}
              />
              <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
            </>
          )}
        </div>

        <div className="tl-footnote">
          Note: JSONPlaceholder is a mock API — writes return success but aren't persisted server-side, so
          creates/edits/deletes are reflected here locally after each confirmed request.
        </div>
      </div>
    </div>
  );
}

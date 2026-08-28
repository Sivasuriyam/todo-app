import { useEffect, useRef, useState } from "react";
import { IconEdit, IconTrash } from "./icons.jsx";

export default function TodoItem({ todo, busy, onToggle, onDelete, onSave }) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(todo.title);
  const inputRef = useRef(null);

  useEffect(() => {
    if (editing) inputRef.current?.focus();
  }, [editing]);

  const startEdit = () => {
    setDraft(todo.title);
    setEditing(true);
  };

  const commit = () => {
    const trimmed = draft.trim();
    if (!trimmed || trimmed === todo.title) {
      setEditing(false);
      return;
    }
    onSave(todo.id, { title: trimmed });
    setEditing(false);
  };

  return (
    <div className={`tl-row ${todo.completed ? "done" : "pending"}`}>
      <input
        type="checkbox"
        className="tl-check"
        checked={todo.completed}
        disabled={busy}
        onChange={() => onToggle(todo)}
        aria-label={`Mark "${todo.title}" as ${todo.completed ? "pending" : "completed"}`}
      />

      <div className="tl-row-body">
        {editing ? (
          <>
            <input
              ref={inputRef}
              className="tl-edit-input"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") commit();
                if (e.key === "Escape") setEditing(false);
              }}
              maxLength={150}
            />
            <div className="tl-edit-actions">
              <button className="tl-mini-btn save" onClick={commit}>
                Save
              </button>
              <button className="tl-mini-btn" onClick={() => setEditing(false)}>
                Cancel
              </button>
            </div>
          </>
        ) : (
          <>
            <div className="tl-row-title">{todo.title}</div>
            <div className="tl-row-meta">
              <span className="tl-tag done">#{todo.id}</span>
              <span className={`tl-tag ${todo.completed ? "done" : "pending"}`}>
                {todo.completed ? "Completed" : "Pending"}
              </span>
              <span>user {todo.userId}</span>
            </div>
          </>
        )}
      </div>

      {!editing && (
        <div className="tl-row-actions">
          <button className="tl-icon-btn" onClick={startEdit} disabled={busy} title="Edit">
            <IconEdit />
          </button>
          <button className="tl-icon-btn danger" onClick={() => onDelete(todo)} disabled={busy} title="Delete">
            <IconTrash />
          </button>
        </div>
      )}
    </div>
  );
}

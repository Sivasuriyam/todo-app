import { useState } from "react";

export default function TodoForm({ onCreate, creating }) {
  const [title, setTitle] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmed = title.trim();

    if (!trimmed) {
      setError("Give the task a title before adding it.");
      return;
    }
    if (trimmed.length > 150) {
      setError("Keep the title under 150 characters.");
      return;
    }

    setError("");
    const ok = await onCreate(trimmed);
    if (ok) setTitle("");
  };

  return (
    <form className="tl-form" onSubmit={handleSubmit}>
      <input
        className="tl-input"
        placeholder="Add a new entry to the ledger…"
        value={title}
        onChange={(e) => {
          setTitle(e.target.value);
          if (error) setError("");
        }}
        maxLength={150}
        disabled={creating}
      />
      <button className="tl-btn amber" type="submit" disabled={creating}>
        {creating ? "Adding…" : "+ Add task"}
      </button>
      {error && <div className="tl-form-error">{error}</div>}
    </form>
  );
}

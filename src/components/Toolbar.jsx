import { IconSearch } from "./icons.jsx";

const FILTERS = [
  { key: "all", label: "All" },
  { key: "pending", label: "Pending" },
  { key: "completed", label: "Completed" },
];

export default function Toolbar({ search, onSearchChange, filter, onFilterChange }) {
  return (
    <div className="tl-toolbar">
      <div className="tl-search">
        <IconSearch />
        <input
          className="tl-input"
          placeholder="Search tasks…"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>
      <div className="tl-filters">
        {FILTERS.map((f) => (
          <button
            key={f.key}
            className={`tl-filter-btn ${filter === f.key ? "active" : ""}`}
            onClick={() => onFilterChange(f.key)}
          >
            {f.label}
          </button>
        ))}
      </div>
    </div>
  );
}

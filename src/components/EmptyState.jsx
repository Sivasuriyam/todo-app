export default function EmptyState({ hasQuery, onClear }) {
  return (
    <div className="tl-empty">
      <div className="stamp">{hasQuery ? "no matches" : "ledger empty"}</div>
      <h3>{hasQuery ? "Nothing matches that search" : "Nothing on the books yet"}</h3>
      <p>
        {hasQuery
          ? "Try a different keyword, or clear the filters to see everything."
          : "Add your first task above to open a new entry."}
      </p>
      {hasQuery && (
        <div style={{ marginTop: 14 }}>
          <button className="tl-mini-btn" onClick={onClear}>
            Clear search &amp; filters
          </button>
        </div>
      )}
    </div>
  );
}

import { IconRefresh } from "./icons.jsx";

export default function Header({ onRefresh, disabled, refreshing }) {
  return (
    <div className="tl-masthead">
      <div>
        <h1 className="tl-title">
          Task<span>Ledger</span>
        </h1>
        <div className="tl-sub">jsonplaceholder.typicode.com/todos — live CRUD demo</div>
      </div>
      <button className="tl-refresh" onClick={onRefresh} disabled={disabled}>
        <IconRefresh spinning={refreshing} /> {refreshing ? "Refreshing" : "Refresh"}
      </button>
    </div>
  );
}

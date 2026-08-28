export default function Pagination({ page, totalPages, onPageChange }) {
  if (totalPages <= 1) return null;
  return (
    <div className="tl-pager">
      <button onClick={() => onPageChange(Math.max(1, page - 1))} disabled={page === 1}>
        ‹
      </button>
      <span>
        page {page} / {totalPages}
      </span>
      <button onClick={() => onPageChange(Math.min(totalPages, page + 1))} disabled={page === totalPages}>
        ›
      </button>
    </div>
  );
}

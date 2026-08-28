export default function ErrorBanner({ message, onRetry }) {
  if (!message) return null;
  return (
    <div className="tl-error">
      <span>⚠ {message}</span>
      <button onClick={onRetry}>Retry</button>
    </div>
  );
}

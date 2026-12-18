export function Spinner({ small = false }) {
  return <span className={small ? 'spinner spinner-sm' : 'spinner'} aria-label="Loading" />;
}

export function PageLoader({ text = 'Loading…' }) {
  return (
    <div className="page-loader">
      <Spinner />
      <p>{text}</p>
    </div>
  );
}

export function ErrorBox({ message, onRetry }) {
  if (!message) return null;
  return (
    <div className="alert alert-error">
      <span>{message}</span>
      {onRetry && (
        <button className="btn btn-sm btn-outline" onClick={onRetry}>
          Try again
        </button>
      )}
    </div>
  );
}

export function EmptyState({ icon = '📭', title, text, children }) {
  return (
    <div className="empty-state">
      <div className="empty-icon">{icon}</div>
      <h3>{title}</h3>
      {text && <p>{text}</p>}
      {children}
    </div>
  );
}

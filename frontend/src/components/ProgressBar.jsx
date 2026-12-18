// Horizontal bar showing value / target, e.g. calories eaten vs. calorie goal
function ProgressBar({ value, max, color = 'var(--primary)' }) {
  const percent = max > 0 ? Math.min((value / max) * 100, 100) : 0;
  return (
    <div className="progress-track" role="progressbar" aria-valuenow={Math.round(percent)} aria-valuemin="0" aria-valuemax="100">
      <div className="progress-fill" style={{ width: `${percent}%`, background: color }} />
    </div>
  );
}

export default ProgressBar;

// Simple product illustration drawn with SVG: a tub, a pouch or a bottle with a coloured label.
function SupplementArt({ form, color, label }) {
  const text = (
    <text x="100" y="98" textAnchor="middle" fontSize={label.length > 8 ? 11 : 13} fontWeight="800" fill="#fff" fontFamily="Inter, sans-serif">
      {label}
    </text>
  );

  return (
    <svg viewBox="0 0 200 150" width="200" height="150" role="img" aria-label={`${label} illustration`}>
      <ellipse cx="100" cy="138" rx="58" ry="7" fill="rgba(0,0,0,0.08)" />
      {form === 'tub' && (
        <>
          <rect x="58" y="22" width="84" height="18" rx="5" fill="#2b2f38" />
          <path d="M54 40h92l-6 94a6 6 0 0 1-6 5H66a6 6 0 0 1-6-5z" fill="#ffffff" stroke="#e3e6eb" strokeWidth="2" />
          <rect x="60" y="74" width="80" height="40" rx="4" fill={color} />
          {text}
        </>
      )}
      {form === 'pouch' && (
        <>
          <path d="M62 24h76l6 108a6 6 0 0 1-6 6H62a6 6 0 0 1-6-6z" fill="#ffffff" stroke="#e3e6eb" strokeWidth="2" />
          <rect x="62" y="24" width="76" height="12" fill="#2b2f38" />
          <rect x="64" y="74" width="72" height="40" rx="4" fill={color} />
          {text}
        </>
      )}
      {form === 'bottle' && (
        <>
          <rect x="80" y="18" width="40" height="18" rx="4" fill="#2b2f38" />
          <rect x="74" y="34" width="52" height="8" rx="3" fill="#d5d9e0" />
          <rect x="64" y="42" width="72" height="96" rx="14" fill="#ffffff" stroke="#e3e6eb" strokeWidth="2" />
          <rect x="64" y="74" width="72" height="40" fill={color} />
          {text}
        </>
      )}
    </svg>
  );
}

export default SupplementArt;

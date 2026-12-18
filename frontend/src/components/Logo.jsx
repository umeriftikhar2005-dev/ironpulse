import logo from '../assets/logo.svg';

// IronPulse logo mark with optional name
function Logo({ showName = true, size = 36 }) {
  return (
    <span className="logo">
      <img src={logo} alt="" width={size} height={size} />
      {showName && (
        <span className="logo-name">
          Iron<span>Pulse</span>
        </span>
      )}
    </span>
  );
}

export default Logo;

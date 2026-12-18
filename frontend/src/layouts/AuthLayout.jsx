import { Link } from 'react-router-dom';
import Logo from '../components/Logo';
import Icon from '../components/Icon';

// Two-column layout shared by the Login and Register pages
function AuthLayout({ children }) {
  return (
    <div className="auth-page">
      <div className="auth-side">
        <Link to="/" aria-label="IronPulse home">
          <Logo />
        </Link>
        <div>
          <h2>Your personal AI fitness coach is waiting.</h2>
          <p>Personalised workouts, diet plans, tracking and progress analytics, all in one place.</p>
          <ul className="check-list" style={{ color: '#e2e4e9' }}>
            {['AI-generated workout & diet plans', 'Meal, water and workout tracking', 'Progress charts and achievements'].map((t) => (
              <li key={t} style={{ color: '#e2e4e9' }}>
                <Icon name="check" size={18} /> {t}
              </li>
            ))}
          </ul>
        </div>
        <p className="small" style={{ margin: 0 }}>
          © {new Date().getFullYear()} IronPulse
        </p>
      </div>
      <div className="auth-main">
        <div className="auth-card">{children}</div>
      </div>
    </div>
  );
}

export default AuthLayout;

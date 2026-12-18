import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Icon from './Icon';
import Logo from './Logo';
import Avatar from './Avatar';

// The navigation structure, grouped into sections
const NAV_SECTIONS = [
  { title: 'Overview', links: [{ to: '/dashboard', label: 'Dashboard', icon: 'dashboard' }] },
  {
    title: 'Training',
    links: [
      { to: '/workouts', label: 'Workout Planner', icon: 'dumbbell' },
      { to: '/exercises', label: 'Exercise Library', icon: 'book' },
      { to: '/track-record', label: 'Track Record', icon: 'clipboard' },
      { to: '/progress', label: 'Progress', icon: 'trending' },
    ],
  },
  {
    title: 'Nutrition',
    links: [
      { to: '/diet-plan', label: 'Diet Plan', icon: 'apple' },
      { to: '/nutrition', label: 'Nutrition Tracker', icon: 'utensils' },
      { to: '/supplements', label: 'Supplements', icon: 'pill' },
    ],
  },
  {
    title: 'Wellbeing',
    links: [
      { to: '/medical', label: 'Medical Guidance', icon: 'stethoscope' },
      { to: '/articles', label: 'News & Articles', icon: 'news' },
    ],
  },
  {
    title: 'Account',
    links: [
      { to: '/settings', label: 'Profile & Settings', icon: 'settings' },
      { to: '/help', label: 'Help & FAQ', icon: 'help' },
    ],
  },
];

// collapsed: narrow icon-only mode (desktop)
// mobileOpen: slide-out drawer is visible (mobile)
function Sidebar({ collapsed, onToggleCollapse, mobileOpen, onCloseMobile }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate('/login');
  }

  return (
    <>
      {mobileOpen && <div className="sidebar-overlay" onClick={onCloseMobile} />}
      <aside className={`sidebar ${collapsed ? 'collapsed' : ''} ${mobileOpen ? 'mobile-open' : ''}`}>
        <div className="sidebar-brand">
          <NavLink to="/dashboard" onClick={onCloseMobile} aria-label="IronPulse home">
            <Logo showName={!collapsed} />
          </NavLink>
          <button className="icon-btn sidebar-collapse-btn" onClick={onToggleCollapse} aria-label="Collapse sidebar">
            <Icon name={collapsed ? 'chevronRight' : 'chevronLeft'} size={18} />
          </button>
          <button className="icon-btn sidebar-close-btn" onClick={onCloseMobile} aria-label="Close menu">
            <Icon name="x" />
          </button>
        </div>

        <nav className="sidebar-nav">
          {NAV_SECTIONS.map((section) => (
            <div key={section.title} className="nav-section">
              <p className="nav-section-title">{section.title}</p>
              {section.links.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
                  onClick={onCloseMobile}
                  title={collapsed ? link.label : undefined}
                >
                  <Icon name={link.icon} size={19} />
                  <span>{link.label}</span>
                </NavLink>
              ))}
            </div>
          ))}
        </nav>

        <div className="sidebar-user">
          <Avatar user={user} size={38} />
          <div className="sidebar-user-info">
            <strong>{user.name}</strong>
            <span>{user.email}</span>
          </div>
          <button className="icon-btn" onClick={handleLogout} aria-label="Log out" title="Log out">
            <Icon name="logout" size={19} />
          </button>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;

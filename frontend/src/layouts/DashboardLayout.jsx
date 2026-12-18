import { useState } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import Icon from '../components/Icon';
import Logo from '../components/Logo';

// Layout for every logged-in page: sidebar on the left, page content on the right.
function DashboardLayout() {
  const [collapsed, setCollapsed] = useState(localStorage.getItem('ironpulse_sidebar') === 'collapsed');
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  function toggleCollapse() {
    const next = !collapsed;
    setCollapsed(next);
    localStorage.setItem('ironpulse_sidebar', next ? 'collapsed' : 'open');
  }

  return (
    <div className={`app-shell ${collapsed ? 'sidebar-collapsed' : ''}`}>
      <Sidebar
        collapsed={collapsed}
        onToggleCollapse={toggleCollapse}
        mobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
      />

      <div className="app-main">
        {/* Top bar, only visible on small screens */}
        <div className="mobile-topbar">
          <button className="icon-btn" onClick={() => setMobileOpen(true)} aria-label="Open menu">
            <Icon name="menu" />
          </button>
          <Logo size={30} />
          <span style={{ width: 40 }} />
        </div>

        <main className="page-content">
          <Outlet />
        </main>
      </div>

      {/* Floating button to open the AI coach from any page */}
      {location.pathname !== '/coach' && (
        <Link to="/coach" className="coach-fab" aria-label="Ask the IronPulse AI coach">
          <Icon name="sparkles" size={20} />
          <span>Ask AI Coach</span>
        </Link>
      )}
    </div>
  );
}

export default DashboardLayout;

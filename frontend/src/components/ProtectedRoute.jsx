import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { PageLoader } from './Loader';

// Only shows its children to logged-in users.
// requireProfile: also send users who have not finished onboarding to /onboarding.
function ProtectedRoute({ children, requireProfile = true }) {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) return <PageLoader />;
  if (!user) return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  if (requireProfile && !user.onboarded) return <Navigate to="/onboarding" replace />;

  return children;
}

export default ProtectedRoute;

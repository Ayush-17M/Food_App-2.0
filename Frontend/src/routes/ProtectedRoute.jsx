import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import Loader from '../components/common/Loader.jsx';

const roleHome = { USER: '/user/dashboard', RESTAURANT: '/restaurant/dashboard' };

// Wrap a route tree with <ProtectedRoute allow={['USER']}> to require both
// authentication and a matching role. A USER can never see /restaurant/*
// and vice versa — mismatched roles are bounced to their own dashboard.
export default function ProtectedRoute({ allow, children }) {
  const { user, loading, isAuthenticated } = useAuth();

  if (loading) return <Loader label="Checking your session" />;
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  if (allow && !allow.includes(user.role)) {
    return <Navigate to={roleHome[user.role] || '/login'} replace />;
  }
  return children;
}

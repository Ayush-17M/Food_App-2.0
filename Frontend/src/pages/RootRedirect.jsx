import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import Loader from '../components/common/Loader.jsx';

const roleHome = { USER: '/user/dashboard', RESTAURANT: '/restaurant/dashboard' };

export default function RootRedirect() {
  const { user, loading, isAuthenticated } = useAuth();
  if (loading) return <Loader label="Loading Forkline" />;
  if (isAuthenticated) return <Navigate to={roleHome[user.role] || '/login'} replace />;
  return <Navigate to="/login" replace />;
}

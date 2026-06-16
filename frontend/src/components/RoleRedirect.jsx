import { useSelector } from 'react-redux';
import { Navigate } from 'react-router-dom';

export default function RoleRedirect() {
  const { user, token } = useSelector((state) => state.auth);

  if (!token) return <Navigate to="/login" replace />;
  if (!user) return <div className="page-loader">Preparing dashboard...</div>;

  if (user.role === 'ADMIN') return <Navigate to="/admin" replace />;
  if (user.role === 'OWNER') return <Navigate to="/owner" replace />;
  return <Navigate to="/stores" replace />;
}

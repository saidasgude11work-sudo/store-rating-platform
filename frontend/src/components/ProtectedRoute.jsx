import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Navigate, Outlet } from 'react-router-dom';
import { fetchMe } from '../features/auth/authSlice';

export default function ProtectedRoute({ roles }) {
  const dispatch = useDispatch();
  const { user, token } = useSelector((state) => state.auth);

  useEffect(() => {
    if (token && !user) dispatch(fetchMe());
  }, [dispatch, token, user]);

  if (!token) return <Navigate to="/login" replace />;
  if (!user) return <div className="page-loader">Loading account...</div>;
  if (roles?.length && !roles.includes(user.role)) return <Navigate to="/" replace />;

  return <Outlet />;
}

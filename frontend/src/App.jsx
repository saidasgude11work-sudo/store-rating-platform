import { RouterProvider, createBrowserRouter } from 'react-router-dom';
import AppLayout from './components/AppLayout';
import ProtectedRoute from './components/ProtectedRoute';
import RoleRedirect from './components/RoleRedirect';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminStoreForm from './pages/admin/AdminStoreForm';
import AdminStores from './pages/admin/AdminStores';
import AdminUserDetails from './pages/admin/AdminUserDetails';
import AdminUserForm from './pages/admin/AdminUserForm';
import AdminUsers from './pages/admin/AdminUsers';
import Login from './pages/Login';
import OwnerDashboard from './pages/owner/OwnerDashboard';
import PasswordPage from './pages/shared/PasswordPage';
import Signup from './pages/Signup';
import UserStores from './pages/user/UserStores';
import RouteError from './pages/RouteError';

const router = createBrowserRouter([
  {
    path: '/login',
    element: <Login />,
    errorElement: <RouteError />
  },
  {
    path: '/signup',
    element: <Signup />,
    errorElement: <RouteError />
  },
  {
    path: '/',
    element: <RoleRedirect />,
    errorElement: <RouteError />
  },

  {
    element: <ProtectedRoute roles={['ADMIN', 'USER', 'OWNER']} />,
    errorElement: <RouteError />,
    children: [
      {
        element: <AppLayout />,
        children: [
          { path: '/password', element: <PasswordPage /> }
        ]
      }
    ]
  },

  {
    element: <ProtectedRoute roles={['ADMIN']} />,
    errorElement: <RouteError />,
    children: [
      {
        element: <AppLayout />,
        children: [
          { path: '/admin', element: <AdminDashboard /> },
          { path: '/admin/users', element: <AdminUsers /> },
          { path: '/admin/users/new', element: <AdminUserForm /> },
          { path: '/admin/users/:id', element: <AdminUserDetails /> },
          { path: '/admin/stores', element: <AdminStores /> },
          { path: '/admin/stores/new', element: <AdminStoreForm /> }
        ]
      }
    ]
  },

  {
    element: <ProtectedRoute roles={['USER']} />,
    errorElement: <RouteError />,
    children: [
      {
        element: <AppLayout />,
        children: [
          { path: '/stores', element: <UserStores /> }
        ]
      }
    ]
  },

  {
    element: <ProtectedRoute roles={['OWNER']} />,
    errorElement: <RouteError />,
    children: [
      {
        element: <AppLayout />,
        children: [
          { path: '/owner', element: <OwnerDashboard /> }
        ]
      }
    ]
  },

  {
    path: '*',
    element: <RouteError />,
    errorElement: <RouteError />
  }
]);
export default function App() {
  return <RouterProvider router={router} />;
}

import { useDispatch, useSelector } from 'react-redux';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { logout } from '../features/auth/authSlice';

const links = {
  ADMIN: [
    { to: '/admin', label: 'Dashboard' },
    { to: '/admin/users', label: 'Users' },
    { to: '/admin/users/new', label: 'Add User' },
    { to: '/admin/stores', label: 'Stores' },
    { to: '/admin/stores/new', label: 'Add Store' },
    { to: '/password', label: 'Password' }
  ],
  USER: [
    { to: '/stores', label: 'Stores' },
    { to: '/password', label: 'Password' }
  ],
  OWNER: [
    { to: '/owner', label: 'Dashboard' },
    { to: '/password', label: 'Password' }
  ]
};

export default function AppLayout() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark">SR</div>
          <div>
            <h2>StoreRate</h2>
            <p>{user?.role}</p>
          </div>
        </div>

        <nav className="nav-links">
          {(links[user?.role] || []).map((item) => (
            <NavLink key={item.to} to={item.to} end={item.to === '/admin' || item.to === '/owner'}>
              {item.label}
            </NavLink>
          ))}
        </nav>
      </aside>

      <main className="main-panel">
        <header className="topbar">
          <div>
            <p className="eyebrow">Welcome back</p>
            <h1>{user?.name}</h1>
          </div>
          <button className="btn btn-ghost" onClick={handleLogout}>Logout</button>
        </header>
        <Outlet />
      </main>
    </div>
  );
}

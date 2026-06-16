import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import Button from '../../components/Button';
import Toast from '../../components/Toast';
import { fetchAdminUsers } from '../../features/admin/adminSlice';

export default function AdminUsers() {
  const dispatch = useDispatch();
  const { users, loading, error } = useSelector((state) => state.admin);
  const [filters, setFilters] = useState({ name: '', email: '', address: '', role: '', sortBy: 'created_at', order: 'desc' });

  useEffect(() => {
    dispatch(fetchAdminUsers(filters));
  }, [dispatch]);

  const search = (event) => {
    event.preventDefault();
    dispatch(fetchAdminUsers(filters));
  };

  return (
    <section className="content-card">
      <div className="section-head">
        <div>
          <p className="eyebrow">User Management</p>
          <h2>All Users</h2>
        </div>
        <Link className="btn btn-primary" to="/admin/users/new">Add User</Link>
      </div>
      <Toast type="error">{error}</Toast>

      <form className="filter-grid" onSubmit={search}>
        <input className="input" placeholder="Filter by name" value={filters.name} onChange={(e) => setFilters({ ...filters, name: e.target.value })} />
        <input className="input" placeholder="Filter by email" value={filters.email} onChange={(e) => setFilters({ ...filters, email: e.target.value })} />
        <input className="input" placeholder="Filter by address" value={filters.address} onChange={(e) => setFilters({ ...filters, address: e.target.value })} />
        <select className="input" value={filters.role} onChange={(e) => setFilters({ ...filters, role: e.target.value })}>
          <option value="">All roles</option>
          <option value="ADMIN">Admin</option>
          <option value="USER">Normal User</option>
          <option value="OWNER">Store Owner</option>
        </select>
        <select className="input" value={filters.sortBy} onChange={(e) => setFilters({ ...filters, sortBy: e.target.value })}>
          <option value="created_at">Sort by Created</option>
          <option value="name">Sort by Name</option>
          <option value="email">Sort by Email</option>
          <option value="address">Sort by Address</option>
          <option value="role">Sort by Role</option>
        </select>
        <select className="input" value={filters.order} onChange={(e) => setFilters({ ...filters, order: e.target.value })}>
          <option value="asc">Ascending</option>
          <option value="desc">Descending</option>
        </select>
        <Button disabled={loading}>{loading ? 'Searching...' : 'Apply'}</Button>
      </form>

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Address</th>
              <th>Role</th>
              <th>Owner Rating</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id}>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>{user.address}</td>
                <td><span className="badge">{user.role}</span></td>
                <td>{user.role === 'OWNER' ? user.rating : '-'}</td>
                <td><Link to={`/admin/users/${user.id}`}>View</Link></td>
              </tr>
            ))}
            {!users.length ? <tr><td colSpan="6" className="empty">No users found</td></tr> : null}
          </tbody>
        </table>
      </div>
    </section>
  );
}

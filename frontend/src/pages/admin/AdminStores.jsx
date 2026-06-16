import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import Button from '../../components/Button';
import RatingStars from '../../components/RatingStars';
import Toast from '../../components/Toast';
import { fetchAdminStores } from '../../features/admin/adminSlice';

export default function AdminStores() {
  const dispatch = useDispatch();
  const { stores, loading, error } = useSelector((state) => state.admin);
  const [filters, setFilters] = useState({ name: '', email: '', address: '', sortBy: 'created_at', order: 'desc' });

  useEffect(() => {
    dispatch(fetchAdminStores(filters));
  }, [dispatch]);

  const search = (event) => {
    event.preventDefault();
    dispatch(fetchAdminStores(filters));
  };

  return (
    <section className="content-card">
      <div className="section-head">
        <div>
          <p className="eyebrow">Store Management</p>
          <h2>All Stores</h2>
        </div>
        <Link className="btn btn-primary" to="/admin/stores/new">Add Store</Link>
      </div>
      <Toast type="error">{error}</Toast>

      <form className="filter-grid" onSubmit={search}>
        <input className="input" placeholder="Filter by store name" value={filters.name} onChange={(e) => setFilters({ ...filters, name: e.target.value })} />
        <input className="input" placeholder="Filter by email" value={filters.email} onChange={(e) => setFilters({ ...filters, email: e.target.value })} />
        <input className="input" placeholder="Filter by address" value={filters.address} onChange={(e) => setFilters({ ...filters, address: e.target.value })} />
        <select className="input" value={filters.sortBy} onChange={(e) => setFilters({ ...filters, sortBy: e.target.value })}>
          <option value="created_at">Sort by Created</option>
          <option value="name">Sort by Name</option>
          <option value="email">Sort by Email</option>
          <option value="address">Sort by Address</option>
          <option value="rating">Sort by Rating</option>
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
              <th>Owner</th>
              <th>Rating</th>
              <th>Total</th>
            </tr>
          </thead>
          <tbody>
            {stores.map((store) => (
              <tr key={store.id}>
                <td>{store.name}</td>
                <td>{store.email}</td>
                <td>{store.address}</td>
                <td>{store.ownerName || 'Not assigned'}</td>
                <td><RatingStars value={Math.round(store.rating)} readonly /> {store.rating}</td>
                <td>{store.totalRatings}</td>
              </tr>
            ))}
            {!stores.length ? <tr><td colSpan="6" className="empty">No stores found</td></tr> : null}
          </tbody>
        </table>
      </div>
    </section>
  );
}

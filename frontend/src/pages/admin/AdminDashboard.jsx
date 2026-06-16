import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import StatCard from '../../components/StatCard';
import Toast from '../../components/Toast';
import { fetchAdminDashboard } from '../../features/admin/adminSlice';

export default function AdminDashboard() {
  const dispatch = useDispatch();
  const { dashboard, loading, error } = useSelector((state) => state.admin);

  useEffect(() => {
    dispatch(fetchAdminDashboard());
  }, [dispatch]);

  return (
    <section className="content-card">
      <div className="section-head">
        <div>
          <p className="eyebrow">Admin Dashboard</p>
          <h2>Platform Overview</h2>
        </div>
      </div>
      <Toast type="error">{error}</Toast>
      {loading ? <div className="page-loader small">Loading statistics...</div> : null}
      <div className="stats-grid">
        <StatCard title="Total Users" value={dashboard?.totalUsers} caption="Admins, owners and normal users" />
        <StatCard title="Total Stores" value={dashboard?.totalStores} caption="Registered stores" />
        <StatCard title="Total Ratings" value={dashboard?.totalRatings} caption="Submitted ratings" />
      </div>
    </section>
  );
}

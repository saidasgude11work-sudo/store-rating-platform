import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import RatingStars from '../../components/RatingStars';
import StatCard from '../../components/StatCard';
import Toast from '../../components/Toast';
import { fetchOwnerDashboard } from '../../features/owner/ownerSlice';

export default function OwnerDashboard() {
  const dispatch = useDispatch();
  const { data, loading, error } = useSelector((state) => state.owner);

  useEffect(() => {
    dispatch(fetchOwnerDashboard());
  }, [dispatch]);

  const totalRatings = data.ratings.length;
  const averageAcrossStores = data.stores.length
    ? (data.stores.reduce((sum, store) => sum + Number(store.averageRating || 0), 0) / data.stores.length).toFixed(2)
    : 0;

  return (
    <section className="content-card">
      <div className="section-head">
        <div>
          <p className="eyebrow">Store Owner Dashboard</p>
          <h2>Your Store Ratings</h2>
        </div>
      </div>
      <Toast type="error">{error}</Toast>
      {loading ? <div className="page-loader small">Loading dashboard...</div> : null}

      <div className="stats-grid">
        <StatCard title="Your Stores" value={data.stores.length} caption="Assigned by admin" />
        <StatCard title="Total Ratings" value={totalRatings} caption="All submitted ratings" />
        <StatCard title="Average Rating" value={averageAcrossStores} caption="Across assigned stores" />
      </div>

      <h3 className="subheading">Stores</h3>
      <div className="store-grid small-grid">
        {data.stores.map((store) => (
          <article className="store-card" key={store.id}>
            <span className="badge">{store.totalRatings} ratings</span>
            <h3>{store.name}</h3>
            <p>{store.address}</p>
            <RatingStars value={Math.round(store.averageRating)} readonly />
            <strong>Average: {store.averageRating}</strong>
          </article>
        ))}
        {!data.stores.length ? <div className="empty full">No store assigned yet.</div> : null}
      </div>

      <h3 className="subheading">Users Who Rated Your Store</h3>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>User</th>
              <th>Email</th>
              <th>Address</th>
              <th>Store</th>
              <th>Rating</th>
              <th>Updated</th>
            </tr>
          </thead>
          <tbody>
            {data.ratings.map((rating) => (
              <tr key={rating.id}>
                <td>{rating.userName}</td>
                <td>{rating.userEmail}</td>
                <td>{rating.userAddress}</td>
                <td>{rating.storeName}</td>
                <td><RatingStars value={rating.rating} readonly /></td>
                <td>{new Date(rating.updatedAt).toLocaleDateString()}</td>
              </tr>
            ))}
            {!data.ratings.length ? <tr><td colSpan="6" className="empty">No ratings yet</td></tr> : null}
          </tbody>
        </table>
      </div>
    </section>
  );
}

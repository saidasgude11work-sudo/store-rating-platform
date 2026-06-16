import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import RatingStars from '../../components/RatingStars';
import Toast from '../../components/Toast';
import { fetchUserDetails } from '../../features/admin/adminSlice';

export default function AdminUserDetails() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { selectedUser, loading, error } = useSelector((state) => state.admin);

  useEffect(() => {
    dispatch(fetchUserDetails(id));
  }, [dispatch, id]);

  if (loading && !selectedUser) return <div className="page-loader small">Loading user...</div>;

  return (
    <section className="content-card narrow">
      <p className="eyebrow">User Details</p>
      <Toast type="error">{error}</Toast>
      {selectedUser ? (
        <div className="detail-card">
          <h2>{selectedUser.name}</h2>
          <p><strong>Email:</strong> {selectedUser.email}</p>
          <p><strong>Address:</strong> {selectedUser.address}</p>
          <p><strong>Role:</strong> <span className="badge">{selectedUser.role}</span></p>
          {selectedUser.role === 'OWNER' ? (
            <div className="owner-block">
              <h3>Store Owner Rating</h3>
              <RatingStars value={Math.round(selectedUser.rating)} readonly />
              <p>Average rating: {selectedUser.rating}</p>
              <h3>Owned Stores</h3>
              {selectedUser.ownedStores?.map((store) => (
                <div className="mini-card" key={store.id}>
                  <strong>{store.name}</strong>
                  <span>{store.email}</span>
                  <span>{store.address}</span>
                  <span>Rating: {store.rating}</span>
                </div>
              ))}
              {!selectedUser.ownedStores?.length ? <p className="muted">No store assigned yet.</p> : null}
            </div>
          ) : null}
        </div>
      ) : null}
    </section>
  );
}

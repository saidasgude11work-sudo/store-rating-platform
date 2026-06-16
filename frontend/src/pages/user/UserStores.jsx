import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Button from '../../components/Button';
import RatingStars from '../../components/RatingStars';
import Toast from '../../components/Toast';
import { clearStoreMessage, fetchStores, submitStoreRating } from '../../features/stores/storesSlice';

export default function UserStores() {
  const dispatch = useDispatch();
  const { stores, loading, error, message } = useSelector((state) => state.stores);

  const [filters, setFilters] = useState({
    name: '',
    address: '',
    sortBy: 'name',
    order: 'asc'
  });

  const [activeStore, setActiveStore] = useState(null);
  const [selectedRating, setSelectedRating] = useState(0);

  useEffect(() => {
    dispatch(fetchStores(filters));
  }, [dispatch]);

  const search = (event) => {
    event.preventDefault();
    dispatch(fetchStores(filters));
  };

  const openRatingModal = (store) => {
    setActiveStore(store);
    setSelectedRating(Number(store.myRating || 0));
  };

  const closeRatingModal = () => {
    setActiveStore(null);
    setSelectedRating(0);
  };

  const saveRating = async () => {
    if (!selectedRating) {
      alert('Please select rating first');
      return;
    }

    dispatch(clearStoreMessage());

    try {
      await dispatch(
        submitStoreRating({
          storeId: activeStore.id,
          rating: selectedRating
        })
      ).unwrap();

      closeRatingModal();
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <section className="content-card">
      <div className="section-head">
        <div>
          <p className="eyebrow">Normal User</p>
          <h2>Registered Stores</h2>
        </div>
      </div>

      <Toast type="error">{error}</Toast>
      <Toast>{message}</Toast>

      <form className="filter-grid compact" onSubmit={search}>
        <input
          className="input"
          placeholder="Search by store name"
          value={filters.name}
          onChange={(e) => setFilters({ ...filters, name: e.target.value })}
        />

        <input
          className="input"
          placeholder="Search by address"
          value={filters.address}
          onChange={(e) => setFilters({ ...filters, address: e.target.value })}
        />

        <select
          className="input"
          value={filters.sortBy}
          onChange={(e) => setFilters({ ...filters, sortBy: e.target.value })}
        >
          <option value="name">Sort by Name</option>
          <option value="address">Sort by Address</option>
          <option value="rating">Sort by Rating</option>
        </select>

        <select
          className="input"
          value={filters.order}
          onChange={(e) => setFilters({ ...filters, order: e.target.value })}
        >
          <option value="asc">Ascending</option>
          <option value="desc">Descending</option>
        </select>

        <Button disabled={loading}>{loading ? 'Searching...' : 'Search'}</Button>
      </form>

      <div className="store-grid">
        {stores.map((store) => {
          const overallRating = Number(store.overallRating || 0);
          const myRating = Number(store.myRating || 0);

          return (
            <article className="store-card" key={store.id}>
              <div>
                <span className="badge">{store.totalRatings} ratings</span>
                <h3>{store.name}</h3>
                <p>{store.address}</p>
              </div>

              <div className="rating-row">
                <span>Overall</span>
                <RatingStars value={Math.round(overallRating)} readonly />
                <strong>{overallRating.toFixed(2)}</strong>
              </div>

              <div className="rating-row">
                <span>Your rating</span>
                <RatingStars value={myRating} readonly />
                <strong>{myRating ? myRating : 'Not rated'}</strong>
              </div>

              <Button
                variant={myRating ? 'secondary' : 'primary'}
                onClick={() => openRatingModal(store)}
              >
                {myRating ? 'Modify Rating' : 'Submit Rating'}
              </Button>
            </article>
          );
        })}

        {!stores.length ? <div className="empty full">No stores found</div> : null}
      </div>

      {activeStore && (
        <div className="rating-modal-backdrop">
          <div className="rating-modal">
            <button className="modal-close-btn" onClick={closeRatingModal}>
              ×
            </button>

            <p className="eyebrow">Rate Store</p>
            <h2>{activeStore.name}</h2>
            <p className="muted">{activeStore.address}</p>

            <div className="big-rating-box">
              <RatingStars
                value={selectedRating}
                onChange={(value) => setSelectedRating(value)}
              />

              <strong>
                {selectedRating
                  ? `${selectedRating} out of 5 selected`
                  : 'Select your rating'}
              </strong>
            </div>

            <div className="modal-actions">
              <Button variant="ghost" onClick={closeRatingModal}>
                Cancel
              </Button>

              <Button disabled={loading} onClick={saveRating}>
                {loading ? 'Saving...' : 'Save Rating'}
              </Button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
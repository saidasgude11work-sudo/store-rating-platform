export default function RatingStars({ value = 0, onChange, readonly = false }) {
  return (
    <div className="stars" aria-label={`Rating ${value} out of 5`}>
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          className={star <= Number(value) ? 'star active' : 'star'}
          disabled={readonly}
          onClick={() => onChange?.(star)}
          title={`${star} star`}
        >
          ★
        </button>
      ))}
    </div>
  );
}

export default function StatCard({ title, value, caption }) {
  return (
    <div className="stat-card">
      <span>{title}</span>
      <strong>{value ?? 0}</strong>
      {caption ? <small>{caption}</small> : null}
    </div>
  );
}

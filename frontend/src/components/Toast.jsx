export default function Toast({ type = 'success', children }) {
  if (!children) return null;
  return <div className={`toast toast-${type}`}>{children}</div>;
}

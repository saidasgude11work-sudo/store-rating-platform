export default function FormInput({ label, error, as = 'input', ...props }) {
  const Element = as;
  return (
    <label className="field">
      <span>{label}</span>
      <Element className={error ? 'input input-error' : 'input'} {...props} />
      {error ? <small className="error-text">{error}</small> : null}
    </label>
  );
}

export default function TagPill({ label, active = false, onClick }) {
  return (
    <button
      type="button"
      className={`tag-pill${active ? " active" : ""}`}
      onClick={onClick}
    >
      {label}
    </button>
  );
}

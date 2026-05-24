import TagPill from "./TagPill.jsx";

export default function StatusCard({ title, tags }) {
  return (
    <div className="card">
      <div className="section-title" style={{ marginTop: 0 }}>
        {title}
      </div>
      <div className="tag-row">
        {tags.map((tag) => (
          <TagPill key={tag} label={tag} />
        ))}
      </div>
    </div>
  );
}

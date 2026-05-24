import PhoneFrame from "../components/PhoneFrame.jsx";
import TagPill from "../components/TagPill.jsx";
import { mockHistory } from "../data/mockHistory.js";

export default function History() {
  return (
    <PhoneFrame title="我的记录" subtitle="状态与偏好的轻量追踪">
      <div className="fade-stagger">
        <div className="card">
          <div className="section-title" style={{ marginTop: 0 }}>
            我的偏好变化
          </div>
          <div style={{ fontSize: 13, color: "var(--muted)", marginBottom: 10 }}>
            {mockHistory.summary}
          </div>
          <div className="tag-row">
            {mockHistory.preferences.map((tag) => (
              <TagPill key={tag} label={tag} />
            ))}
          </div>
        </div>

        <div className="card">
          <div className="section-title" style={{ marginTop: 0 }}>
            历史推荐
          </div>
          {mockHistory.records.map((item) => (
            <div key={item.id} style={{ marginBottom: 12 }}>
              <div style={{ fontWeight: 600 }}>{item.drink}</div>
              <div style={{ fontSize: 12, color: "var(--muted)" }}>{item.note}</div>
            </div>
          ))}
        </div>
      </div>
    </PhoneFrame>
  );
}

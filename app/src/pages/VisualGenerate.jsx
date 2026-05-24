import PhoneFrame from "../components/PhoneFrame.jsx";
import VisualPattern from "../components/VisualPattern.jsx";
import { mockVisualMap } from "../data/mockVisualMap.js";

export default function VisualGenerate() {
  return (
    <PhoneFrame title="今日杯身图案生成依据" subtitle="从状态到视觉的轻量映射">
      <div className="fade-stagger">
        <div className="card">
          <div className="section-title" style={{ marginTop: 0 }}>
            映射关系
          </div>
          <ul style={{ margin: 0, paddingLeft: 16, color: "var(--muted)", lineHeight: 1.6 }}>
            {mockVisualMap.map((item) => (
              <li key={item.key}>
                {item.key} → {item.value}
              </li>
            ))}
          </ul>
        </div>

        <div className="card">
          <div className="section-title" style={{ marginTop: 0 }}>
            杯身图案预览
          </div>
          <VisualPattern />
        </div>

        <div className="row">
          <button type="button" className="btn secondary">重新生成图案</button>
          <button type="button" className="btn">应用到杯身</button>
        </div>
      </div>
    </PhoneFrame>
  );
}

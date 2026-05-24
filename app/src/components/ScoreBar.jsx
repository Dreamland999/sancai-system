import { formatPercent } from "../utils/scoreFormat.js";

export default function ScoreBar({ label, value }) {
  const percent = formatPercent(value);
  return (
    <div style={{ marginBottom: 12 }}>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, marginBottom: 6 }}>
        <span>{label}</span>
        <span>{percent}</span>
      </div>
      <div className="score-bar">
        <div className="score-bar-fill" style={{ width: percent }} />
      </div>
    </div>
  );
}

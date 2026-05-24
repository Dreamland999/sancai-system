import { Link } from "react-router-dom";
import TagPill from "./TagPill.jsx";
import { formatScore } from "../utils/scoreFormat.js";

export default function DrinkCard({ drink, compact = false }) {
  return (
    <div className="card">
      <div style={{ display: "flex", justifyContent: "space-between", gap: 12 }}>
        <div>
          <div style={{ fontSize: 18, fontWeight: 600 }}>{drink.drink_name}</div>
          <div style={{ fontSize: 12, color: "var(--muted)" }}>
            双塔相似度 {formatScore(drink.twin_tower_similarity)} | MLP {formatScore(drink.mlp_rank_score)}
          </div>
        </div>
        <div style={{ fontSize: 12, color: "var(--tea)" }}>{drink.candidate_source}</div>
      </div>
      <div className="tag-row" style={{ marginTop: 10 }}>
        {drink.tags.map((tag) => (
          <TagPill key={tag} label={tag} />
        ))}
      </div>
      {!compact ? (
        <Link to={`/drink/${drink.recommendation_id}`} className="btn secondary" style={{ marginTop: 12, display: "block", textAlign: "center" }}>
          查看详情
        </Link>
      ) : null}
    </div>
  );
}

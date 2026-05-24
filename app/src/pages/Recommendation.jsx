import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import PhoneFrame from "../components/PhoneFrame.jsx";
import TagPill from "../components/TagPill.jsx";
import ScoreBar from "../components/ScoreBar.jsx";
import DrinkCard from "../components/DrinkCard.jsx";
import TechPanel from "../components/TechPanel.jsx";
import FeedbackSheet from "../components/FeedbackSheet.jsx";
import { mockRecommendation } from "../data/mockRecommendation.js";
import { submitFeedback } from "../services/feedbackService.js";
import { getCachedRecommendation } from "../services/recommendationService.js";
import { formatScore } from "../utils/scoreFormat.js";

export default function Recommendation() {
  const navigate = useNavigate();
  const [sheetOpen, setSheetOpen] = useState(false);
  const [feedbackMsg, setFeedbackMsg] = useState("");

  const recommendation = useMemo(
    () => getCachedRecommendation() || mockRecommendation,
    []
  );

  const top1 = recommendation.top3[0];
  const scores = useMemo(
    () => [
      { label: "状态匹配", value: top1.state_score },
      { label: "口味匹配", value: top1.flavor_score },
      { label: "场景适配", value: top1.scene_score },
      { label: "约束合规", value: top1.health_score },
      { label: "MLP 排序分", value: top1.mlp_rank_score }
    ],
    [top1]
  );

  const handleSubmit = async (payload) => {
    const result = await submitFeedback({
      ...payload,
      recommendationId: top1.recommendation_id
    });
    setFeedbackMsg(result.message || result?.message);
    setSheetOpen(false);
  };

  return (
    <PhoneFrame title="为你生成的今日饮品">
      <div className="fade-stagger">
        <div className="card">
          <div style={{ fontSize: 20, fontWeight: 600 }}>{top1.drink_name}</div>
          <div style={{ fontSize: 13, color: "var(--muted)", margin: "6px 0 12px" }}>{top1.reason}</div>
          <div className="tag-row">
            {top1.tags.map((tag) => (
              <TagPill key={tag} label={tag} />
            ))}
          </div>
          <div style={{ marginTop: 12, fontSize: 12, color: "var(--tea)" }}>
            MLP 排序分 {formatScore(top1.mlp_rank_score)}
          </div>
        </div>

        <div className="card">
          <div className="section-title" style={{ marginTop: 0 }}>
            为什么推荐它？
          </div>
          <ul style={{ margin: 0, paddingLeft: 16, color: "var(--muted)", lineHeight: 1.6 }}>
            <li>
              当前状态：{recommendation.status.body.join("、")}、{recommendation.status.mood.join("、")}
            </li>
            <li>饮品匹配：{top1.tags.join("、")}</li>
            <li>已避开：{recommendation.avoided_items.join("、")}</li>
          </ul>
        </div>

        <div className="card">
          <div className="section-title" style={{ marginTop: 0 }}>
            匹配情况
          </div>
          {scores.map((score) => (
            <ScoreBar key={score.label} label={score.label} value={score.value} />
          ))}
        </div>

        <div>
          <div className="section-title">Top3 推荐</div>
          {recommendation.top3.map((drink) => (
            <DrinkCard key={drink.recommendation_id} drink={drink} />
          ))}
        </div>

        <TechPanel
          data={{
            user_tags: [...recommendation.status.body, ...recommendation.status.mood, ...recommendation.status.scene],
            twin_tower_similarity: top1.twin_tower_similarity,
            rule_score: top1.rule_score,
            baseline_rank_score: top1.baseline_rank_score,
            mlp_rank_score: top1.mlp_rank_score,
            candidate_source: top1.candidate_source
          }}
        />

        <div className="row">
          <button type="button" className="btn secondary" onClick={() => navigate("/visual")}>
            生成杯身图案
          </button>
          <button type="button" className="btn" onClick={() => setSheetOpen(true)}>
            记录反馈
          </button>
        </div>

        {feedbackMsg ? (
          <div className="card" style={{ fontSize: 13, color: "var(--tea)" }}>{feedbackMsg}</div>
        ) : null}
      </div>

      <FeedbackSheet open={sheetOpen} onClose={() => setSheetOpen(false)} onSubmit={handleSubmit} />
    </PhoneFrame>
  );
}

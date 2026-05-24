import { useState } from "react";

export default function TechPanel({ data }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="card">
      <button type="button" className="btn secondary" onClick={() => setOpen((prev) => !prev)}>
        {open ? "收起技术详情" : "展开技术详情"}
      </button>
      {open ? (
        <div style={{ marginTop: 12, fontSize: 13, color: "var(--muted)", lineHeight: 1.6 }}>
          <div>用户标签：{data.user_tags.join("、")}</div>
          <div>双塔召回相似度：{data.twin_tower_similarity}</div>
          <div>规则综合分：{data.rule_score}</div>
          <div>baseline_rank_score：{data.baseline_rank_score}</div>
          <div>mlp_rank_score：{data.mlp_rank_score}</div>
          <div>候选来源：{data.candidate_source}</div>
          <div style={{ marginTop: 8 }}>
            说明：当前 MLP 排序模型使用弱监督目标，后续可替换真实反馈得分。
          </div>
        </div>
      ) : null}
    </div>
  );
}

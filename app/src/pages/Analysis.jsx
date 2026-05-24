import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import PhoneFrame from "../components/PhoneFrame.jsx";
import StatusCard from "../components/StatusCard.jsx";
import { mockRecommendation } from "../data/mockRecommendation.js";
import {
  getCachedRecommendation,
  getRecommendationSafe,
  getUserInput,
  saveRecommendationCache
} from "../services/recommendationService.js";

export default function Analysis() {
  const navigate = useNavigate();
  const [recommendation, setRecommendation] = useState(
    () => getCachedRecommendation() || mockRecommendation
  );
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const userInput = getUserInput();
    if (!userInput) {
      return;
    }
    let active = true;
    setLoading(true);
    getRecommendationSafe(userInput)
      .then((data) => {
        if (!active) return;
        setRecommendation(data);
        saveRecommendationCache(data);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const { status, avoided_items, pipeline } = recommendation;
  const steps = Array.isArray(pipeline)
    ? pipeline
    : "状态解析,约束过滤,双塔召回,MLP 排序".split(",");

  return (
    <PhoneFrame title="正在理解你的此刻状态">
      <div className="fade-stagger">
        <StatusCard title="身" tags={[...status.body]} />
        <StatusCard title="心" tags={[...status.mood]} />
        <StatusCard title="境" tags={[...status.scene]} />
        <StatusCard title="限制" tags={[...status.limits]} />

        <div className="card">
          <div style={{ fontWeight: 600, marginBottom: 6 }}>约束避让</div>
          <div style={{ fontSize: 13, color: "var(--muted)" }}>
            系统将优先避开：{avoided_items.join("、")}
          </div>
          <div className="flow-steps">
            {steps.map((step) => (
              <span key={step} className="flow-step">
                {step}
              </span>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="card" style={{ fontSize: 12, color: "var(--muted)" }}>
            正在连接后端推荐...
          </div>
        ) : null}

        <button type="button" className="btn" onClick={() => navigate("/recommendation")}>
          查看推荐结果
        </button>
      </div>
    </PhoneFrame>
  );
}

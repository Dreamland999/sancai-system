import { useNavigate, useParams } from "react-router-dom";
import PhoneFrame from "../components/PhoneFrame.jsx";
import TagPill from "../components/TagPill.jsx";
import { getRecommendationById } from "../services/recommendationService.js";

export default function DrinkDetail() {
  const navigate = useNavigate();
  const { id } = useParams();
  const drink = getRecommendationById(id);

  if (!drink) {
    return (
      <PhoneFrame title="饮品不存在">
        <button type="button" className="btn" onClick={() => navigate("/recommendation")}>
          返回推荐页
        </button>
      </PhoneFrame>
    );
  }

  return (
    <PhoneFrame title={drink.drink_name} subtitle="饮品详情与适配状态">
      <div className="fade-stagger">
        <div className="card">
          <div className="tag-row">
            {drink.tags.map((tag) => (
              <TagPill key={tag} label={tag} />
            ))}
          </div>
        </div>

        <div className="card">
          <div className="section-title" style={{ marginTop: 0 }}>
            饮品组成
          </div>
          <div style={{ fontSize: 13, color: "var(--muted)", lineHeight: 1.6 }}>
            基底：{drink.ingredients.base}<br />
            风味：{drink.ingredients.flavor}<br />
            甜度：{drink.ingredients.sweetness}<br />
            口感：{drink.ingredients.texture}<br />
            装饰：{drink.ingredients.decoration}
          </div>
        </div>

        <div className="card">
          <div className="section-title" style={{ marginTop: 0 }}>
            适配状态
          </div>
          <div className="tag-row">
            {drink.tags.concat("下午学习").map((tag) => (
              <TagPill key={tag} label={tag} />
            ))}
          </div>
        </div>

        <div className="card">
          <div className="section-title" style={{ marginTop: 0 }}>
            制作步骤
          </div>
          <ol style={{ margin: 0, paddingLeft: 18, color: "var(--muted)", lineHeight: 1.6 }}>
            {drink.steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </div>

        <button type="button" className="btn secondary" onClick={() => navigate("/recommendation")}>
          返回推荐页
        </button>
      </div>
    </PhoneFrame>
  );
}

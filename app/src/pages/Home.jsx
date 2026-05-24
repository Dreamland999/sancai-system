import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import PhoneFrame from "../components/PhoneFrame.jsx";
import TagPill from "../components/TagPill.jsx";
import { mockUserInput } from "../data/mockUserInput.js";
import { saveUserInput } from "../services/recommendationService.js";

export default function Home() {
  const navigate = useNavigate();
  const [selected, setSelected] = useState({
    scene: [],
    feeling: [],
    avoid: []
  });

  const modules = useMemo(
    () => [
      {
        key: "scene",
        title: "你现在更接近哪种状态？",
        options: mockUserInput.scene
      },
      {
        key: "feeling",
        title: "还想补充一点感受吗？",
        options: mockUserInput.feeling
      },
      {
        key: "avoid",
        title: "需要避开什么？",
        options: mockUserInput.avoid
      }
    ],
    []
  );

  const toggle = (key, value) => {
    setSelected((prev) => {
      const current = prev[key];
      const next = current.includes(value) ? current.filter((item) => item !== value) : [...current, value];
      return { ...prev, [key]: next };
    });
  };

  const handleGenerate = () => {
    const payload = {
      scene: selected.scene,
      body: [],
      mood: selected.feeling,
      needs: [],
      limits: selected.avoid.filter((item) => item !== "暂无"),
      flavor_preference: [],
      temperature_preference: []
    };
    saveUserInput(payload);
    navigate("/analysis");
  };

  return (
    <PhoneFrame
      title="今天的状态，适合哪一杯？"
      subtitle="选择几个此刻状态，系统会结合身、心、境生成今日饮品"
    >
      <div className="fade-stagger">
        {modules.map((module) => (
          <div key={module.key} className="card">
            <div style={{ fontWeight: 600, marginBottom: 10 }}>{module.title}</div>
            <div className="tag-row">
              {module.options.map((option) => (
                <TagPill
                  key={option}
                  label={option}
                  active={selected[module.key].includes(option)}
                  onClick={() => toggle(module.key, option)}
                />
              ))}
            </div>
          </div>
        ))}
        <button type="button" className="btn" onClick={handleGenerate}>
          生成今日饮品
        </button>
      </div>
    </PhoneFrame>
  );
}

import { useState } from "react";
import TagPill from "./TagPill.jsx";

const FEEDBACKS = ["接住了", "还可以", "不太适合"];
const REASONS = ["太甜", "奶味重", "不够清爽", "不够提神", "不适合当前状态", "图案不喜欢"];

export default function FeedbackSheet({ open, onClose, onSubmit }) {
  const [choice, setChoice] = useState("");
  const [reasons, setReasons] = useState([]);

  const toggleReason = (reason) => {
    setReasons((prev) => (prev.includes(reason) ? prev.filter((item) => item !== reason) : [...prev, reason]));
  };

  const handleSubmit = () => {
    onSubmit({ choice, reasons });
    setChoice("");
    setReasons([]);
  };

  return (
    <>
      <div className={`sheet-backdrop${open ? " open" : ""}`} onClick={onClose} />
      <div className={`sheet${open ? " open" : ""}`}>
        <div style={{ fontWeight: 600, marginBottom: 8 }}>这杯接住你了吗？</div>
        <div className="tag-row" style={{ marginBottom: 10 }}>
          {FEEDBACKS.map((item) => (
            <TagPill key={item} label={item} active={choice === item} onClick={() => setChoice(item)} />
          ))}
        </div>
        {choice && choice !== "接住了" ? (
          <div>
            <div style={{ fontSize: 12, color: "var(--muted)", marginBottom: 6 }}>原因</div>
            <div className="tag-row">
              {REASONS.map((item) => (
                <TagPill key={item} label={item} active={reasons.includes(item)} onClick={() => toggleReason(item)} />
              ))}
            </div>
          </div>
        ) : null}
        <button
          type="button"
          className="btn"
          style={{ marginTop: 12 }}
          disabled={!choice}
          onClick={handleSubmit}
        >
          提交反馈
        </button>
      </div>
    </>
  );
}

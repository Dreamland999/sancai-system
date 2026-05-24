import { API_BASE_URL } from "./recommendationService.js";

const localFeedbackFallback = (payload) => {
  if (!payload.choice) {
    return { message: "请先选择反馈选项。" };
  }

  if (payload.choice === "接住了") {
    return { message: "已记录，下次会更好地维持清爽与低刺激体验。" };
  }

  return {
    message: "已记录，下次会调整甜度、风味和视觉偏好。"
  };
};

export const submitFeedback = async (payload) => {
  const fallback = localFeedbackFallback(payload);
  try {
    const response = await fetch(`${API_BASE_URL}/api/feedback`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        recommendation_id: payload.recommendationId || "API_REC000",
        state_feedback: payload.choice || "",
        taste_feedback: payload.reasons || [],
        visual_feedback: "",
        retry_intention: ""
      })
    });
    if (!response.ok) {
      return fallback;
    }
    return await response.json();
  } catch {
    return fallback;
  }
};

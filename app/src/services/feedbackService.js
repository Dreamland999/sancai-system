export const submitFeedback = (payload) => {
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

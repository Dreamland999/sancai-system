import { mockRecommendation } from "../data/mockRecommendation.js";

export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000";

const USER_INPUT_KEY = "sancai_user_input";
const RECOMMENDATION_CACHE_KEY = "sancai_last_recommendation";

export const getMockRecommendation = () => mockRecommendation;

export const getRecommendationById = (recommendationId) =>
  mockRecommendation.top3.find((item) => item.recommendation_id === recommendationId);

export const saveUserInput = (payload) => {
  sessionStorage.setItem(USER_INPUT_KEY, JSON.stringify(payload));
};

export const getUserInput = () => {
  const raw = sessionStorage.getItem(USER_INPUT_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
};

export const saveRecommendationCache = (payload) => {
  sessionStorage.setItem(RECOMMENDATION_CACHE_KEY, JSON.stringify(payload));
};

export const getCachedRecommendation = () => {
  const raw = sessionStorage.getItem(RECOMMENDATION_CACHE_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
};

export const getRecommendationFromApi = async (userInput) => {
  const response = await fetch(`${API_BASE_URL}/api/recommend`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(userInput)
  });

  if (!response.ok) {
    throw new Error("Backend request failed");
  }

  const data = await response.json();
  saveRecommendationCache(data);
  return data;
};

export const getRecommendationSafe = async (userInput) => {
  try {
    return await getRecommendationFromApi(userInput);
  } catch {
    return mockRecommendation;
  }
};

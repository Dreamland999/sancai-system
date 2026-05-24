import { mockRecommendation } from "../data/mockRecommendation.js";

export const getMockRecommendation = () => mockRecommendation;

export const getRecommendationById = (recommendationId) =>
  mockRecommendation.top3.find((item) => item.recommendation_id === recommendationId);

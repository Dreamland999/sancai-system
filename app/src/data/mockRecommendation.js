export const mockRecommendation = {
  session_id: "S001",
  user_id: "U001",
  status: {
    body: ["疲惫", "睡眠不足"],
    mood: ["紧张", "想放松"],
    scene: ["下午学习", "图书馆"],
    limits: ["低咖啡因", "低糖"]
  },
  avoided_items: ["高咖啡因", "强刺激", "过甜饮品"],
  top3: [
    {
      recommendation_id: "REC001",
      recipe_id: "R015",
      drink_name: "桃桃乌龙",
      rank: 1,
      twin_tower_similarity: 0.292,
      rule_score: 0.4522,
      state_score: 0.86,
      flavor_score: 0.78,
      scene_score: 0.82,
      health_score: 1.0,
      visual_score: 0.0,
      baseline_rank_score: 0.4185,
      mlp_rank_score: 0.5732,
      final_score: 0.5732,
      candidate_source: "主候选",
      reason: "该饮品适合疲惫的下午学习场景，同时兼顾低咖啡因和清爽口感。",
      tags: ["低咖啡因", "清爽", "茶香", "轻补充"],
      ingredients: {
        base: "乌龙茶",
        flavor: "桃子",
        sweetness: "低糖",
        texture: "轻盈",
        decoration: "果片"
      },
      steps: ["选择低因茶基", "加入桃子风味", "调整为低糖", "生成专属杯身图案"]
    },
    {
      recommendation_id: "REC002",
      recipe_id: "R021",
      drink_name: "青柠薄荷冷泡",
      rank: 2,
      twin_tower_similarity: 0.241,
      rule_score: 0.4118,
      state_score: 0.82,
      flavor_score: 0.74,
      scene_score: 0.76,
      health_score: 0.96,
      visual_score: 0.1,
      baseline_rank_score: 0.4021,
      mlp_rank_score: 0.5484,
      final_score: 0.5484,
      candidate_source: "主候选",
      reason: "薄荷和青柠能带来清爽感，适合紧张时降压。",
      tags: ["低咖啡因", "清爽", "草本", "轻补水"],
      ingredients: {
        base: "冷泡绿茶",
        flavor: "青柠",
        sweetness: "微糖",
        texture: "清透",
        decoration: "薄荷叶"
      },
      steps: ["冷泡绿茶", "加入青柠汁", "点缀薄荷", "调整甜度"]
    },
    {
      recommendation_id: "REC003",
      recipe_id: "R033",
      drink_name: "桂花轻乳茶",
      rank: 3,
      twin_tower_similarity: 0.195,
      rule_score: 0.3875,
      state_score: 0.74,
      flavor_score: 0.7,
      scene_score: 0.69,
      health_score: 0.9,
      visual_score: 0.2,
      baseline_rank_score: 0.3761,
      mlp_rank_score: 0.5172,
      final_score: 0.5172,
      candidate_source: "兜底补足",
      reason: "桂花香气安定情绪，轻乳感不会过甜。",
      tags: ["低糖", "花香", "轻乳", "安神"],
      ingredients: {
        base: "红茶",
        flavor: "桂花",
        sweetness: "低糖",
        texture: "柔滑",
        decoration: "桂花瓣"
      },
      steps: ["温热红茶", "加入桂花酿", "点入少量乳", "控制甜度"]
    }
  ]
};

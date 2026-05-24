from __future__ import annotations

import json
import sys
from datetime import datetime
from pathlib import Path
from typing import Any, Dict, List

import numpy as np

BACKEND_DIR = Path(__file__).resolve().parent
PROJECT_ROOT = BACKEND_DIR.parent
if str(PROJECT_ROOT) not in sys.path:
    sys.path.insert(0, str(PROJECT_ROOT))
if str(BACKEND_DIR) not in sys.path:
    sys.path.insert(0, str(BACKEND_DIR))

import algorithm.twin_tower_recommendation as algo
from schemas import FeedbackRequest, FeedbackResponse, OptionsResponse, UserStateRequest


DEFAULT_OPTIONS = {
    "scene_options": ["下午学习", "图书馆", "夜间放松", "运动后补充", "通勤恢复"],
    "body_options": ["疲惫", "睡眠不足", "胃敏感", "喉咙干"],
    "mood_options": ["紧张", "想放松", "想清爽", "开心"],
    "need_options": ["清爽", "轻补充", "提神", "暖身"],
    "limit_options": ["低咖啡因", "低糖", "无乳", "低刺激"],
    "flavor_options": ["茶香", "果香", "花香", "草本"],
    "temperature_options": ["冷饮", "热饮", "常温"],
}

CATEGORY_MAP = {
    "场景": "scene_options",
    "身体": "body_options",
    "情绪": "mood_options",
    "心情": "mood_options",
    "体验": "need_options",
    "需求": "need_options",
    "限制": "limit_options",
    "口味": "flavor_options",
    "冷热": "temperature_options",
    "温度": "temperature_options",
}


class RecommenderService:
    def __init__(self) -> None:
        self.root_dir = Path(__file__).resolve().parents[1]
        self.feedback_path = Path(__file__).resolve().parent / "feedback_log.jsonl"
        self.model_mode = "fallback"

        self.label_df, self.ingredient_df, self.recipe_df, _user_df, _missing_fields = algo.prepare_tables()
        self.ingredient_lookup = algo.build_ingredient_lookup(self.ingredient_df)
        self.recipe_metadata, _missing_ingredients = algo.build_recipe_side_metadata(self.recipe_df, self.ingredient_lookup)

        vocab_path = self.root_dir / "algorithm" / "twin_tower_vocab.json"
        self.vocab, self.token_to_idx, self.vocab_size, vocab_loaded = self._load_vocab_json(vocab_path)
        if not vocab_loaded:
            print("[backend] Warning: twin_tower_vocab.json not found. Using fallback vocab and ranking.")
            vocab_sources = [meta.get("tags", []) for meta in self.recipe_metadata.values()]
            self.vocab, self.token_to_idx = algo.build_vocab(vocab_sources)
            self.vocab_size = len(self.vocab)

        self.twin_tower_model = None
        self.ranker_model = None
        if vocab_loaded:
            self.twin_tower_model = self._load_twin_tower_model(
                self.root_dir / "algorithm" / "twin_tower_model.pt",
                self.vocab_size,
            )
            if self.twin_tower_model is None:
                print("[backend] Warning: twin_tower_model.pt load failed. Using fallback ranking.")
            else:
                self.ranker_model = self._load_mlp_ranker_model(self.root_dir / "algorithm" / "mlp_ranker_model.pt")
                if self.ranker_model is None:
                    print("[backend] Warning: mlp_ranker_model.pt load failed. Using baseline ranking.")
                else:
                    self.model_mode = "twin_tower_mlp"

        self.recipe_rows = [row for _, row in self.recipe_df.iterrows()]
        self.recipe_vectors = [
            algo.encode_multihot(self.recipe_metadata.get(algo.clean_text(row.get("recipe_id", "")), {}).get("tags", []), self.token_to_idx)
            for row in self.recipe_rows
        ]
        self.recipe_embeddings = self._build_recipe_embeddings(self.recipe_vectors)

    def _load_twin_tower_model(self, model_path: Path, vocab_size: int) -> Any:
        if not model_path.exists():
            return None
        if algo.TORCH_AVAILABLE:
            model = algo.TwinTowerNet(vocab_size)
            try:
                state = algo.torch.load(model_path, map_location="cpu")
                if isinstance(state, dict):
                    model.load_state_dict(state, strict=True)
                return model
            except RuntimeError as exc:
                print(f"[backend] Warning: twin_tower_model size mismatch. {exc}")
                return None
            except Exception:
                return None
        try:
            import pickle

            with model_path.open("rb") as file_handle:
                _state = pickle.load(file_handle)
            model = algo.TwinTowerNet(vocab_size)
            return model
        except Exception:
            return None

    def _load_mlp_ranker_model(self, model_path: Path) -> Any:
        if not model_path.exists() or not algo.TORCH_AVAILABLE:
            return None
        model = algo.MLPRanker(input_dim=8)
        try:
            state = algo.torch.load(model_path, map_location="cpu")
            if isinstance(state, dict):
                model.load_state_dict(state, strict=True)
                weight = state.get("net.0.weight")
                if weight is not None and hasattr(weight, "shape") and weight.shape[-1] != 8:
                    return None
            return model
        except Exception:
            return None

    def _load_vocab_json(self, vocab_path: Path) -> tuple[List[str], Dict[str, int], int, bool]:
        if not vocab_path.exists():
            return [], {}, 0, False
        try:
            payload = json.loads(vocab_path.read_text(encoding="utf-8"))
            vocab = [algo.clean_text(item) for item in payload.get("vocab", []) if algo.clean_text(item)]
            raw_map = payload.get("token_to_idx", {})
            token_to_idx = {str(key): int(value) for key, value in raw_map.items()}
            vocab_size = int(payload.get("vocab_size", len(vocab)))
            if vocab_size != len(vocab):
                vocab_size = len(vocab)
            return vocab, token_to_idx, vocab_size, bool(vocab and token_to_idx)
        except Exception:
            return [], {}, 0, False

    def _build_recipe_embeddings(self, recipe_vectors: List[np.ndarray]) -> np.ndarray:
        if not recipe_vectors:
            return np.zeros((0, 1), dtype=np.float32)
        if algo.TORCH_AVAILABLE and self.twin_tower_model is not None:
            self.twin_tower_model.eval()
            with algo.torch.no_grad():
                recipe_tensor = algo.torch.tensor(np.stack(recipe_vectors), dtype=algo.torch.float32)
                embeddings = algo.F.normalize(self.twin_tower_model.recipe_tower(recipe_tensor), p=2, dim=-1).cpu().numpy()
            return embeddings
        return np.stack(recipe_vectors).astype(np.float32)

    def _infer_avoided_items(self, payload: UserStateRequest) -> List[str]:
        combined = "、".join(payload.limits + payload.body + payload.mood + payload.scene)
        avoided: List[str] = []
        if algo.contains_any(combined, algo.CAFFEINE_LIMIT_KEYWORDS):
            avoided.extend(["高咖啡因", "强刺激"])
        if algo.contains_any(combined, algo.LOW_SUGAR_KEYWORDS):
            avoided.append("过甜饮品")
        if algo.contains_any(combined, algo.MILK_LIMIT_KEYWORDS):
            avoided.append("含乳饮品")
        if algo.contains_any(combined, algo.GASTRIC_SENSITIVE_KEYWORDS):
            avoided.append("强酸/气泡")
        return algo.dedupe_preserve_order(avoided)

    def get_options(self) -> OptionsResponse:
        options = {key: list(values) for key, values in DEFAULT_OPTIONS.items()}
        if not self.label_df.empty and "标签分类" in self.label_df.columns and "标签名" in self.label_df.columns:
            for _, row in self.label_df.iterrows():
                category = algo.clean_text(row.get("标签分类", ""))
                tag_name = algo.clean_text(row.get("标签名", ""))
                if not category or not tag_name:
                    continue
                for keyword, target_key in CATEGORY_MAP.items():
                    if keyword in category:
                        if tag_name not in options[target_key]:
                            options[target_key].append(tag_name)
        return OptionsResponse(**options)

    def recommend(self, payload: UserStateRequest) -> Dict[str, Any]:
        top3 = algo.recommend_for_user_input(
            payload.model_dump(),
            self.recipe_df,
            self.ingredient_lookup,
            self.twin_tower_model,
            self.token_to_idx,
            self.ranker_model,
            recipe_metadata=self.recipe_metadata,
            recipe_vectors=self.recipe_vectors,
            recipe_rows=self.recipe_rows,
            recipe_embeddings=self.recipe_embeddings,
            top_k=3,
        )

        status = {
            "body": payload.body,
            "mood": payload.mood,
            "scene": payload.scene,
            "limits": payload.limits,
        }

        return {
            "session_id": "DEMO_SESSION",
            "status": status,
            "avoided_items": self._infer_avoided_items(payload),
            "pipeline": ["状态解析", "约束过滤", "双塔召回", "MLP排序"],
            "model_mode": self.model_mode,
            "top3": top3,
        }

    def save_feedback(self, payload: FeedbackRequest) -> FeedbackResponse:
        record = payload.model_dump()
        record["timestamp"] = datetime.utcnow().isoformat()
        with self.feedback_path.open("a", encoding="utf-8") as file_handle:
            file_handle.write(json.dumps(record, ensure_ascii=False) + "\n")
        return FeedbackResponse(status="saved", message="已记录，下次会调整甜度、风味和视觉偏好。")

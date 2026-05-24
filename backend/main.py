from __future__ import annotations

import sys
from pathlib import Path
from typing import Any, Dict

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware

BACKEND_DIR = Path(__file__).resolve().parent
PROJECT_ROOT = BACKEND_DIR.parent
if str(PROJECT_ROOT) not in sys.path:
    sys.path.insert(0, str(PROJECT_ROOT))
if str(BACKEND_DIR) not in sys.path:
    sys.path.insert(0, str(BACKEND_DIR))

try:
    from backend.recommender_service import RecommenderService
    from backend.schemas import FeedbackRequest, FeedbackResponse, OptionsResponse, UserStateRequest
except ImportError:
    from recommender_service import RecommenderService
    from schemas import FeedbackRequest, FeedbackResponse, OptionsResponse, UserStateRequest

app = FastAPI(title="Sancai Backend", version="0.1.0")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://127.0.0.1:5173", "http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

service = RecommenderService()


@app.get("/api/health")
def health() -> Dict[str, str]:
    return {"status": "ok", "message": "Sancai backend is running"}


@app.get("/api/options", response_model=OptionsResponse)
def options() -> OptionsResponse:
    return service.get_options()


@app.post("/api/recommend")
def recommend(payload: UserStateRequest) -> Dict[str, Any]:
    try:
        return service.recommend(payload)
    except Exception as exc:
        raise HTTPException(status_code=500, detail=str(exc)) from exc


@app.post("/api/feedback", response_model=FeedbackResponse)
def feedback(payload: FeedbackRequest) -> FeedbackResponse:
    return service.save_feedback(payload)

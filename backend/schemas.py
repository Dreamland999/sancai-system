from __future__ import annotations

from typing import Any, Dict, List, Optional

from pydantic import BaseModel, Field


class UserStateRequest(BaseModel):
    scene: List[str] = Field(default_factory=list)
    body: List[str] = Field(default_factory=list)
    mood: List[str] = Field(default_factory=list)
    needs: List[str] = Field(default_factory=list)
    limits: List[str] = Field(default_factory=list)
    flavor_preference: List[str] = Field(default_factory=list)
    temperature_preference: List[str] = Field(default_factory=list)


class FeedbackRequest(BaseModel):
    recommendation_id: str
    state_feedback: Optional[str] = None
    taste_feedback: List[str] = Field(default_factory=list)
    visual_feedback: Optional[str] = None
    retry_intention: Optional[str] = None


class FeedbackResponse(BaseModel):
    status: str
    message: str


class OptionsResponse(BaseModel):
    scene_options: List[str] = Field(default_factory=list)
    body_options: List[str] = Field(default_factory=list)
    mood_options: List[str] = Field(default_factory=list)
    need_options: List[str] = Field(default_factory=list)
    limit_options: List[str] = Field(default_factory=list)
    flavor_options: List[str] = Field(default_factory=list)
    temperature_options: List[str] = Field(default_factory=list)

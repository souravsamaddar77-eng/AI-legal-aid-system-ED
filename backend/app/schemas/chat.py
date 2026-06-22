"""
Pydantic schemas for Chat models
"""
from datetime import datetime
from typing import Optional, List
from pydantic import BaseModel, Field


class ChatSessionBase(BaseModel):
    title: Optional[str] = None


class ChatSessionCreate(ChatSessionBase):
    title: Optional[str] = None


class ChatSessionUpdate(BaseModel):
    title: Optional[str] = None
    is_active: Optional[bool] = None


class ChatSessionResponse(ChatSessionBase):
    id: int
    user_id: int
    is_active: bool
    created_at: datetime
    updated_at: Optional[datetime] = None

    class Config:
        from_attributes = True


class ChatMessageBase(BaseModel):
    role: str  # user or assistant
    content: str


class ChatMessageCreate(ChatMessageBase):
    session_id: int


class ChatMessageResponse(ChatMessageBase):
    id: int
    session_id: int
    created_at: datetime

    class Config:
        from_attributes = True


class ChatRequest(BaseModel):
    message: str
    document_ids: Optional[List[int]] = None  # IDs of documents to include in context


class ChatResponse(BaseModel):
    message: str
    session_id: int
    follow_up_prompts: List[str] = Field(default_factory=list)
    usage: Optional[dict] = None
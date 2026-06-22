"""
API Router for v1 endpoints
"""
from fastapi import APIRouter

from app.api.v1.endpoints import auth, documents, chat, legal_analysis

api_router = APIRouter()

# Include auth routes
api_router.include_router(auth.router, prefix="/auth", tags=["authentication"])

# Include document routes
api_router.include_router(documents.router, prefix="/documents", tags=["documents"])

# Include chat routes
api_router.include_router(chat.router, prefix="/chat", tags=["chat"])

# Include legal analysis routes
api_router.include_router(legal_analysis.router, prefix="/legal-analysis", tags=["legal-analysis"])

# TODO: Include other routers as they are created
# etc.
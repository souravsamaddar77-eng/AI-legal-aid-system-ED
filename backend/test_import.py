"""
Test script to verify backend imports work correctly
"""
try:
    print("Testing imports...")

    # Test core imports
    from app.core.config import settings
    print("✓ Config imported")

    from app.core.database import engine, Base
    print("✓ Database imported")

    from app.core.security import pwd_context, create_access_token
    print("✓ Security imported")

    # Test model imports
    from app.models.user import User
    from app.models.document import Document
    from app.models.chat import ChatSession, ChatMessage
    print("✓ Models imported")

    # Test schema imports
    from app.schemas.user import UserCreate, UserResponse
    from app.schemas.document import DocumentCreate, DocumentResponse
    from app.schemas.chat import ChatRequest, ChatResponse
    print("✓ Schemas imported")

    # Test service imports
    from app.services.auth_service import authenticate_user, create_user
    from app.services.nvidia_service import NvidiaService
    from app.services.document_service import DocumentService
    from app.services.chat_service import ChatService
    from app.services.legal_analysis import LegalAnalyzer
    print("✓ Services imported")

    # Test API imports
    from app.main import app
    print("✓ Main app imported")

    from app.api.v1.router import api_router
    print("✓ API router imported")

    print("\n✅ All imports successful!")

except Exception as e:
    print(f"\n❌ Import error: {e}")
    import traceback
    traceback.print_exc()
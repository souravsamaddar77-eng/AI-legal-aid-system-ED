"""
Chat endpoints for AI legal conversations
"""
from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.responses import StreamingResponse
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.core.security import get_current_active_user
from app.models.user import User
from app.models.chat import ChatSession, ChatMessage
from app.schemas.chat import (
    ChatSessionCreate, ChatSessionResponse, ChatSessionUpdate,
    ChatMessageCreate, ChatMessageResponse,
    ChatRequest, ChatResponse
)
from app.services.chat_service import chat_service
import json
from typing import List, AsyncGenerator

router = APIRouter()


@router.post("/sessions", response_model=ChatSessionResponse)
def create_chat_session(
    session_in: ChatSessionCreate,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    """
    Create a new chat session
    """
    db_session = ChatSession(
        title=session_in.title or "New Legal Consultation",
        user_id=current_user.id
    )
    db.add(db_session)
    db.commit()
    db.refresh(db_session)
    return db_session


@router.get("/sessions", response_model=List[ChatSessionResponse])
def list_chat_sessions(
    skip: int = 0,
    limit: int = 100,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    """
    List user's chat sessions
    """
    sessions = db.query(ChatSession).filter(
        ChatSession.user_id == current_user.id
    ).order_by(ChatSession.updated_at.desc()).offset(skip).limit(limit).all()
    return sessions


@router.get("/sessions/{session_id}", response_model=ChatSessionResponse)
def get_chat_session(
    session_id: int,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    """
    Get a specific chat session
    """
    session = db.query(ChatSession).filter(
        ChatSession.id == session_id,
        ChatSession.user_id == current_user.id
    ).first()
    if not session:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Chat session not found"
        )
    return session


@router.put("/sessions/{session_id}", response_model=ChatSessionResponse)
def update_chat_session(
    session_id: int,
    session_update: ChatSessionUpdate,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    """
    Update a chat session
    """
    session = db.query(ChatSession).filter(
        ChatSession.id == session_id,
        ChatSession.user_id == current_user.id
    ).first()
    if not session:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Chat session not found"
        )

    update_data = session_update.dict(exclude_unset=True)
    for field, value in update_data.items():
        setattr(session, field, value)

    db.commit()
    db.refresh(session)
    return session


@router.delete("/sessions/{session_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_chat_session(
    session_id: int,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    """
    Delete a chat session
    """
    session = db.query(ChatSession).filter(
        ChatSession.id == session_id,
        ChatSession.user_id == current_user.id
    ).first()
    if not session:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Chat session not found"
        )

    db.delete(session)
    db.commit()
    return None


@router.post("/sessions/{session_id}/messages", response_model=ChatResponse)
async def send_message(
    session_id: int,
    chat_request: ChatRequest,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    """
    Send a message and get AI response
    """
    # Verify session belongs to user
    session = db.query(ChatSession).filter(
        ChatSession.id == session_id,
        ChatSession.user_id == current_user.id
    ).first()
    if not session:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Chat session not found"
        )

    # Save user message
    user_message = ChatMessage(
        session_id=session_id,
        role="user",
        content=chat_request.message
    )
    db.add(user_message)
    db.commit()

    # Get conversation history for context
    history_messages = db.query(ChatMessage).filter(
        ChatMessage.session_id == session_id
    ).order_by(ChatMessage.created_at.asc()).all()

    # Convert to format expected by chat service
    conversation_history = [
        {"role": msg.role, "content": msg.content}
        for msg in history_messages[:-1]  # Exclude the current message we just added
    ]

    # Get document context if document IDs are provided
    context_documents = []
    if chat_request.document_ids:
        from app.services.document_service import document_service
        for doc_id in chat_request.document_ids:
            document = document_service.get_document(
                document_id=doc_id,
                user_id=current_user.id,
                db=db
            )
            if document and document.ocr_text:
                context_documents.append(document.ocr_text[:1000])  # Limit context size

    # Generate AI response
    chat_response = await chat_service.generate_legal_response(
        user_message=chat_request.message,
        conversation_history=conversation_history,
        context_documents=context_documents,
        user_location="West Bengal"  # This could come from user profile
    )

    # Save assistant message
    assistant_message = ChatMessage(
        session_id=session_id,
        role="assistant",
        content=chat_response["response"]
    )
    db.add(assistant_message)
    db.commit()

    # Update session timestamp
    session.updated_at = db.query(ChatSession).filter(ChatSession.id == session_id).first().updated_at
    db.commit()

    return ChatResponse(
        message=chat_response["response"],
        session_id=session_id,
        follow_up_prompts=chat_response["follow_up_prompts"],
        usage=chat_response.get("usage", {})
    )


@router.post("/sessions/{session_id}/messages/stream")
async def stream_message(
    session_id: int,
    chat_request: ChatRequest,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    """
    Send a message and get streaming AI response
    """
    # Verify session belongs to user
    session = db.query(ChatSession).filter(
        ChatSession.id == session_id,
        ChatSession.user_id == current_user.id
    ).first()
    if not session:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Chat session not found"
        )

    # Save user message
    user_message = ChatMessage(
        session_id=session_id,
        role="user",
        content=chat_request.message
    )
    db.add(user_message)
    db.commit()

    # Get conversation history
    history_messages = db.query(ChatMessage).filter(
        ChatMessage.session_id == session_id
    ).order_by(ChatMessage.created_at.asc()).all()

    conversation_history = [
        {"role": msg.role, "content": msg.content}
        for msg in history_messages[:-1]
    ]

    # Get document context
    context_documents = []
    if chat_request.document_ids:
        from app.services.document_service import document_service
        for doc_id in chat_request.document_ids:
            document = document_service.get_document(
                document_id=doc_id,
                user_id=current_user.id,
                db=db
            )
            if document and document.ocr_text:
                context_documents.append(document.ocr_text[:1000])

    # Create streaming response generator
    async def generate_stream() -> AsyncGenerator[str, None]:
        try:
            # For now, we'll send the full response as one chunk
            # In a full implementation, we'd use Claude's streaming API
            chat_response = await chat_service.generate_legal_response(
                user_message=chat_request.message,
                conversation_history=conversation_history,
                context_documents=context_documents,
                user_location="West Bengal"
            )

            # Save assistant message
            assistant_message = ChatMessage(
                session_id=session_id,
                role="assistant",
                content=chat_response["response"]
            )
            db.add(assistant_message)
            db.commit()

            # Update session
            session.updated_at = db.query(ChatSession).filter(ChatSession.id == session_id).first().updated_at
            db.commit()

            # Yield the response as a JSON chunk
            chunk_data = {
                'message': chat_response['response'],
                'session_id': session_id,
                'follow_up_prompts': chat_response['follow_up_prompts'],
                'done': True
            }
            yield f"data: {json.dumps(chunk_data)}\n\n"

        except Exception as e:
            yield f"data: {json.dumps({'error': str(e), 'done': True})}\n\n"

    return StreamingResponse(
        generate_stream(),
        media_type="text/plain"
    )


@router.get("/sessions/{session_id}/messages", response_model=List[ChatMessageResponse])
def get_chat_messages(
    session_id: int,
    skip: int = 0,
    limit: int = 100,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    """
    Get messages for a chat session
    """
    # Verify session belongs to user
    session = db.query(ChatSession).filter(
        ChatSession.id == session_id,
        ChatSession.user_id == current_user.id
    ).first()
    if not session:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Chat session not found"
        )

    messages = db.query(ChatMessage).filter(
        ChatMessage.session_id == session_id
    ).order_by(ChatMessage.created_at.asc()).offset(skip).limit(limit).all()
    return messages


@router.delete("/sessions/{session_id}/messages/{message_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_chat_message(
    session_id: int,
    message_id: int,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    """
    Delete a specific message
    """
    # Verify session belongs to user
    session = db.query(ChatSession).filter(
        ChatSession.id == session_id,
        ChatSession.user_id == current_user.id
    ).first()
    if not session:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Chat session not found"
        )

    message = db.query(ChatMessage).filter(
        ChatMessage.id == message_id,
        ChatMessage.session_id == session_id
    ).first()
    if not message:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Message not found"
        )

    db.delete(message)
    db.commit()
    return None
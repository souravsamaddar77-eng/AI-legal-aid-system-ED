"""
Document management endpoints
"""
from fastapi import APIRouter, Depends, HTTPException, status, UploadFile, File
from fastapi.responses import JSONResponse
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.core.security import get_current_active_user
from app.models.user import User
from app.schemas.document import DocumentUploadResponse, DocumentResponse
from app.services.document_service import document_service
import shutil

router = APIRouter()


@router.post("/upload", response_model=DocumentUploadResponse)
async def upload_document(
    file: UploadFile = File(...),
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    """
    Upload a document for processing
    """
    # Read file content
    file_content = await file.read()

    # Reset file pointer for potential reuse
    await file.seek(0)

    # Upload file
    upload_response = await document_service.upload_file(
        file_content=file_content,
        filename=file.filename,
        user_id=current_user.id,
        db=db
    )

    return upload_response


@router.get("/{document_id}", response_model=DocumentResponse)
def get_document(
    document_id: int,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    """
    Get document by ID
    """
    document = document_service.get_document(
        document_id=document_id,
        user_id=current_user.id,
        db=db
    )
    if not document:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Document not found"
        )
    return document


@router.get("/", response_model=list[DocumentResponse])
def list_documents(
    skip: int = 0,
    limit: int = 100,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    """
    List user's documents
    """
    documents = document_service.get_user_documents(
        user_id=current_user.id,
        db=db,
        skip=skip,
        limit=limit
    )
    return documents


@router.post("/{document_id}/process")
async def process_document(
    document_id: int,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    """
    Trigger document processing (OCR, analysis)
    """
    await document_service.process_document(
        document_id=document_id,
        user_id=current_user.id,
        db=db
    )
    return {"message": "Document processing started"}


@router.delete("/{document_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_document(
    document_id: int,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    """
    Delete a document
    """
    document = document_service.get_document(
        document_id=document_id,
        user_id=current_user.id,
        db=db
    )
    if not document:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Document not found"
        )

    # Delete from S3 if applicable
    if document_service.s3_client and document.s3_key:
        try:
            document_service.s3_client.delete_object(
                Bucket=settings.S3_BUCKET_NAME,
                Key=document.s3_key
            )
        except Exception:
            # Log error but continue with DB deletion
            pass
    elif not document_service.s3_client:
        # Delete local file
        import os
        local_path = os.path.join(document_service.upload_dir, document.s3_key)
        if os.path.exists(local_path):
            os.remove(local_path)

    # Delete from database
    db.delete(document)
    db.commit()

    return None
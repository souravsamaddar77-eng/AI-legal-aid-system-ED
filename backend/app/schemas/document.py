"""
Pydantic schemas for Document model
"""
from datetime import datetime
from typing import Optional
from pydantic import BaseModel, Field


class DocumentBase(BaseModel):
    filename: str
    original_filename: str
    file_size: int = Field(..., gt=0)  # in bytes
    mime_type: str
    s3_key: str


class DocumentCreate(DocumentBase):
    pass


class DocumentUpdate(BaseModel):
    filename: Optional[str] = None
    original_filename: Optional[str] = None
    file_size: Optional[int] = Field(None, gt=0)
    mime_type: Optional[str] = None
    s3_key: Optional[str] = None
    s3_url: Optional[str] = None
    ocr_text: Optional[str] = None
    is_processed: Optional[bool] = None
    processing_status: Optional[str] = None
    processing_error: Optional[str] = None


class DocumentInDBBase(DocumentBase):
    id: int
    s3_url: Optional[str]
    ocr_text: Optional[str]
    is_processed: bool
    processing_status: str
    processing_error: Optional[str]
    user_id: int
    created_at: datetime
    updated_at: Optional[datetime] = None
    processed_at: Optional[datetime]

    class Config:
        from_attributes = True


class DocumentInDB(DocumentInDBBase):
    pass


class DocumentResponse(DocumentInDBBase):
    """Response model for document"""
    pass


class DocumentUploadResponse(BaseModel):
    """Response after document upload"""
    message: str
    document_id: int
    filename: str
    s3_key: str
    upload_url: Optional[str] = None  # For direct upload to S3 if needed
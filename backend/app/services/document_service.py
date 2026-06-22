"""
Document service for handling file uploads, storage, and OCR processing
"""
import os
import uuid
import mimetypes
from typing import Optional, Tuple, BinaryIO
from sqlalchemy.orm import Session
from app.models.document import Document
from app.schemas.document import DocumentCreate, DocumentUploadResponse
from app.core.config import settings
import boto3
from botocore.exceptions import ClientError
from datetime import datetime


class DocumentService:
    def __init__(self):
        # Initialize S3 client if credentials are provided
        if settings.AWS_ACCESS_KEY_ID and settings.AWS_SECRET_ACCESS_KEY:
            self.s3_client = boto3.client(
                's3',
                aws_access_key_id=settings.AWS_ACCESS_KEY_ID,
                aws_secret_access_key=settings.AWS_SECRET_ACCESS_KEY,
                region_name=settings.AWS_REGION
            )
        else:
            self.s3_client = None
            # For development, we'll store files locally
            self.upload_dir = "./uploads"
            os.makedirs(self.upload_dir, exist_ok=True)

    def validate_file(self, file_content: bytes, filename: str) -> Tuple[bool, str]:
        """
        Validate file type and size
        Returns: (is_valid, error_message)
        """
        # Check file size
        if len(file_content) > settings.MAX_FILE_SIZE:
            return False, f"File size exceeds maximum limit of {settings.MAX_FILE_SIZE} bytes"

        # Guess MIME type
        mime_type, _ = mimetypes.guess_type(filename)
        if mime_type is None:
            mime_type = 'application/octet-stream'

        # Check if file type is allowed
        if mime_type not in settings.ALLOWED_FILE_TYPES:
            return False, f"File type '{mime_type}' is not allowed. Allowed types: {', '.join(settings.ALLOWED_FILE_TYPES)}"

        return True, ""

    def generate_s3_key(self, user_id: int, filename: str) -> str:
        """Generate a unique S3 key for the file"""
        file_extension = os.path.splitext(filename)[1]
        unique_id = uuid.uuid4().hex
        timestamp = datetime.utcnow().strftime("%Y/%m/%d")
        return f"users/{user_id}/{timestamp}/{unique_id}{file_extension}"

    async def upload_file(
        self,
        file_content: bytes,
        filename: str,
        user_id: int,
        db: Session
    ) -> DocumentUploadResponse:
        """
        Upload file to storage (S3 or local) and create document record
        """
        # Validate file
        is_valid, error_msg = self.validate_file(file_content, filename)
        if not is_valid:
            raise ValueError(error_msg)

        # Generate S3 key
        s3_key = self.generate_s3_key(user_id, filename)

        # Determine MIME type
        mime_type, _ = mimetypes.guess_type(filename)
        if mime_type is None:
            mime_type = 'application/octet-stream'

        # Upload to storage
        s3_url = None
        if self.s3_client:
            # Upload to S3
            try:
                self.s3_client.put_object(
                    Bucket=settings.S3_BUCKET_NAME,
                    Key=s3_key,
                    Body=file_content,
                    ContentType=mime_type
                )
                # Generate URL (assuming public read access or using presigned URLs)
                s3_url = f"https://{settings.S3_BUCKET_NAME}.s3.{settings.AWS_REGION}.amazonaws.com/{s3_key}"
            except ClientError as e:
                raise Exception(f"Failed to upload to S3: {str(e)}")
        else:
            # Store locally for development
            local_path = os.path.join(self.upload_dir, s3_key)
            os.makedirs(os.path.dirname(local_path), exist_ok=True)
            with open(local_path, "wb") as f:
                f.write(file_content)
            s3_url = f"file://{local_path}"

        # Create document record
        db_document = Document(
            filename=os.path.basename(s3_key),
            original_filename=filename,
            file_size=len(file_content),
            mime_type=mime_type,
            s3_key=s3_key,
            s3_url=s3_url,
            user_id=user_id,
            is_processed=False,
            processing_status="pending"
        )

        db.add(db_document)
        db.commit()
        db.refresh(db_document)

        return DocumentUploadResponse(
            message="File uploaded successfully",
            document_id=db_document.id,
            filename=db_document.filename,
            s3_key=db_document.s3_key,
            upload_url=s3_url
        )

    def get_document(self, document_id: int, user_id: int, db: Session) -> Optional[Document]:
        """Get document by ID, ensuring it belongs to the user"""
        return db.query(Document).filter(
            Document.id == document_id,
            Document.user_id == user_id
        ).first()

    def get_user_documents(self, user_id: int, db: Session, skip: int = 0, limit: int = 100):
        """Get all documents for a user"""
        return db.query(Document).filter(Document.user_id == user_id).offset(skip).limit(limit).all()

    async def extract_text_ocr(self, file_content: bytes, mime_type: str) -> str:
        """
        Extract text from document using OCR
        This is a simplified version - in production you'd use Tesseract or Azure OCR
        """
        if settings.OCR_ENGINE == "tesseract":
            # Placeholder for Tesseract OCR
            # In real implementation, you'd save the file temporarily and run tesseract
            return f"[OCR Text Extraction Placeholder] - File type: {mime_type}, Size: {len(file_content)} bytes"
        elif settings.OCR_ENGINE == "azure":
            # Placeholder for Azure OCR
            return f"[Azure OCR Placeholder] - File type: {mime_type}, Size: {len(file_content)} bytes"
        else:
            return f"[OCR Not Configured] - File type: {mime_type}, Size: {len(file_content)} bytes"

    async def process_document(self, document_id: int, user_id: int, db: Session):
        """
        Process document: extract text, analyze, etc.
        This would be called asynchronously in production
        """
        document = self.get_document(document_id, user_id, db)
        if not document:
            raise ValueError("Document not found or access denied")

        try:
            # Update status to processing
            document.processing_status = "processing"
            db.commit()

            # For now, we'll simulate OCR by reading the file content
            # In production, you'd download from S3 and run OCR
            if self.s3_client:
                # Download from S3
                response = self.s3_client.get_object(
                    Bucket=settings.S3_BUCKET_NAME,
                    Key=document.s3_key
                )
                file_content = response['Body'].read()
            else:
                # Read from local storage
                local_path = os.path.join(self.upload_dir, document.s3_key)
                with open(local_path, "rb") as f:
                    file_content = f.read()

            # Extract text using OCR
            ocr_text = await self.extract_text_ocr(file_content, document.mime_type)

            # Update document with OCR results
            document.ocr_text = ocr_text
            document.is_processed = True
            document.processing_status = "completed"
            document.processed_at = datetime.utcnow()
            db.commit()

        except Exception as e:
            # Update document with error
            document.processing_status = "failed"
            document.processing_error = str(e)
            db.commit()
            raise e


# Create an instance for direct import
document_service = DocumentService()
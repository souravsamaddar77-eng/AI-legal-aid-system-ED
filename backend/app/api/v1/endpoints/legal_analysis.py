"""
Legal analysis endpoints for specific document types
"""
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.core.security import get_current_active_user
from app.models.user import User
from app.services.legal_analysis import legal_analysis
from pydantic import BaseModel
from typing import Optional, Dict, Any

router = APIRouter()


class DocumentAnalysisRequest(BaseModel):
    document_text: str
    document_type: str  # fir, traffic_challan, consumer_complaint, property_dispute


class LegalNoticeRequest(BaseModel):
    notice_type: str
    sender_details: Dict[str, Any]
    recipient_details: Dict[str, Any]
    grievance_details: Dict[str, Any]


class ConsumerComplaintRequest(BaseModel):
    consumer_details: Dict[str, Any]
    opponent_details: Dict[str, Any]
    defect_details: Dict[str, Any]
    relief_sought: Dict[str, Any]


class RTIApplicationRequest(BaseModel):
    applicant_details: Dict[str, Any]
    public_authority: Dict[str, Any]
    information_sought: Dict[str, Any]


@router.post("/analyze-fir")
async def analyze_fir(
    request: DocumentAnalysisRequest,
    current_user: User = Depends(get_current_active_user)
):
    """
    Analyze a First Information Report (FIR)
    """
    if request.document_type.lower() != "fir":
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Document type must be 'fir' for this endpoint"
        )

    result = await legal_analysis.analyze_fir(request.document_text)
    return result


@router.post("/analyze-traffic-challan")
async def analyze_traffic_challan(
    request: DocumentAnalysisRequest,
    current_user: User = Depends(get_current_active_user)
):
    """
    Analyze a traffic challan
    """
    if request.document_type.lower() != "traffic_challan":
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Document type must be 'traffic_challan' for this endpoint"
        )

    result = await legal_analysis.analyze_traffic_challan(request.document_text)
    return result


@router.post("/analyze-consumer-complaint")
async def analyze_consumer_complaint(
    request: DocumentAnalysisRequest,
    current_user: User = Depends(get_current_active_user)
):
    """
    Analyze a consumer complaint document
    """
    if request.document_type.lower() != "consumer_complaint":
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Document type must be 'consumer_complaint' for this endpoint"
        )

    result = await legal_analysis.analyze_consumer_complaint(request.document_text)
    return result


@router.post("/analyze-property-dispute")
async def analyze_property_dispute(
    request: DocumentAnalysisRequest,
    current_user: User = Depends(get_current_active_user)
):
    """
    Analyze a property dispute document
    """
    if request.document_type.lower() != "property_dispute":
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Document type must be 'property_dispute' for this endpoint"
        )

    result = await legal_analysis.analyze_property_dispute(request.document_text)
    return result


@router.post("/general")
async def analyze_general(
    request: DocumentAnalysisRequest,
    current_user: User = Depends(get_current_active_user)
):
    """
    Analyze a general legal document
    """
    result = await legal_analysis.nvidia_service.analyze_legal_document(
        document_text=request.document_text,
        document_type=request.document_type,
        analysis_type="general"
    )
    return result


@router.post("/generate-legal-notice")
async def generate_legal_notice(
    request: LegalNoticeRequest,
    current_user: User = Depends(get_current_active_user)
):
    """
    Generate a legal notice template
    """
    result = await legal_analysis.generate_legal_notice(
        notice_type=request.notice_type,
        user_details=request.sender_details,
        recipient_details=request.recipient_details,
        grievance_details=request.grievance_details
    )
    return result


@router.post("/generate-consumer-complaint")
async def generate_consumer_complaint(
    request: ConsumerComplaintRequest,
    current_user: User = Depends(get_current_active_user)
):
    """
    Generate a consumer complaint template
    """
    result = await legal_analysis.generate_consumer_complaint(
        consumer_details=request.consumer_details,
        opponent_details=request.opponent_details,
        defect_details=request.defect_details,
        relief_sought=request.relief_sought
    )
    return result


@router.post("/generate-rti-application")
async def generate_rti_application(
    request: RTIApplicationRequest,
    current_user: User = Depends(get_current_active_user)
):
    """
    Generate an RTI application template
    """
    result = await legal_analysis.generate_rti_application(
        applicant_details=request.applicant_details,
        public_authority=request.public_authority,
        information_sought=request.information_sought
    )
    return result
"""
Legal analysis service for specific document types using Nvidia AI
"""
from typing import Dict, Any
from app.services.nvidia_service import NvidiaService


class LegalAnalyzer:
    def __init__(self):
        self.nvidia_service = NvidiaService()

    async def analyze_fir(self, document_text: str) -> Dict[str, Any]:
        """Analyze a First Information Report (FIR)"""
        return await self.nvidia_service.analyze_legal_document(
            document_text=document_text,
            document_type="FIR",
            analysis_type="fir"
        )

    async def analyze_traffic_challan(self, document_text: str) -> Dict[str, Any]:
        """Analyze a traffic challan"""
        return await self.nvidia_service.analyze_legal_document(
            document_text=document_text,
            document_type="Traffic Challan",
            analysis_type="traffic_challan"
        )

    async def analyze_consumer_complaint(self, document_text: str) -> Dict[str, Any]:
        """Analyze a consumer complaint document"""
        return await self.nvidia_service.analyze_legal_document(
            document_text=document_text,
            document_type="Consumer Complaint",
            analysis_type="consumer_complaint"
        )

    async def analyze_property_dispute(self, document_text: str) -> Dict[str, Any]:
        """Analyze a property dispute document"""
        return await self.nvidia_service.analyze_legal_document(
            document_text=document_text,
            document_type="Property Dispute",
            analysis_type="property_dispute"
        )

    async def generate_legal_notice(
        self,
        notice_type: str,
        sender_details: Dict[str, Any],
        recipient_details: Dict[str, Any],
        grievance_details: Dict[str, Any]
    ) -> Dict[str, Any]:
        """Generate a legal notice template"""
        user_inputs = {
            "notice_type": notice_type,
            "sender_details": sender_details,
            "recipient_details": recipient_details,
            "grievance_details": grievance_details
        }
        return await self.nvidia_service.generate_legal_document(
            document_type="Legal Notice",
            user_inputs=user_inputs,
            jurisdiction="West Bengal"
        )

    async def generate_consumer_complaint(
        self,
        consumer_details: Dict[str, Any],
        opponent_details: Dict[str, Any],
        defect_details: Dict[str, Any],
        relief_sought: Dict[str, Any]
    ) -> Dict[str, Any]:
        """Generate a consumer complaint template"""
        user_inputs = {
            "consumer_details": consumer_details,
            "opponent_details": opponent_details,
            "defect_details": defect_details,
            "relief_sought": relief_sought
        }
        return await self.nvidia_service.generate_legal_document(
            document_type="Consumer Complaint",
            user_inputs=user_inputs,
            jurisdiction="West Bengal"
        )

    async def generate_rti_application(
        self,
        applicant_details: Dict[str, Any],
        public_authority: Dict[str, Any],
        information_sought: Dict[str, Any]
    ) -> Dict[str, Any]:
        """Generate an RTI application template"""
        user_inputs = {
            "applicant_details": applicant_details,
            "public_authority": public_authority,
            "information_sought": information_sought
        }
        return await self.nvidia_service.generate_legal_document(
            document_type="RTI Application",
            user_inputs=user_inputs,
            jurisdiction="West Bengal"
        )


# Create an instance for direct import
legal_analysis = LegalAnalyzer()
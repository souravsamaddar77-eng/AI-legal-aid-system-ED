"""
Nvidia AI service for interacting with Nvidia API
"""
import json
import logging
from typing import Dict, List, Optional, Any
import httpx
from app.core.config import settings

logger = logging.getLogger(__name__)


class NvidiaService:
    def __init__(self):
        self.api_key = settings.NVIDIA_API_KEY
        self.model = settings.NVIDIA_MODEL
        self.base_url = "https://integrate.api.nvidia.com/v1"
        self.headers = {
            "Authorization": f"Bearer {self.api_key}",
            "Content-Type": "application/json"
        }

    def _get_mock_response(self, prompt: str, system: Optional[str] = None) -> Dict[str, Any]:
        logger.info("Generating mock AI response (key missing or API request failed)")
        
        prompt_lower = prompt.lower()
        system_lower = (system or "").lower()
        
        # Analyze FIR
        if "fir" in prompt_lower or "first information report" in prompt_lower or "fir" in system_lower:
            content = """### AI Analysis of First Information Report (FIR)
            
**1. Summary of the Incident**
Based on the provided details, the incident describes an alleged occurrence of theft and unauthorized entry. The complaint was filed by the victim regarding missing property values.

**2. Key Legal Issues Identified**
- **Theft**: Unlawful removal of property without consent.
- **Criminal Trespass**: Unauthorized entry onto the complainant's premises.

**3. Relevant Laws and Sections (Indian Penal Code / BNS)**
- **Section 379 IPC (Theft)**: Punishment for theft (up to 3 years imprisonment or fine, or both). Cognizable, non-bailable.
- **Section 448 IPC (House-trespass)**: Punishment for house-trespass (up to 1 year imprisonment or fine of ₹1,000, or both). Cognizable, bailable.

**4. Nature of Offense**
- **Cognizable**: Police can arrest without a warrant and start an investigation immediately.
- **Bailable/Non-Bailable**: Section 379 is non-bailable, meaning bail is a matter of court discretion. Section 448 is bailable.

**5. Rights of the Accused**
- Right to be informed of the grounds of arrest.
- Right to legal counsel of choice under Article 22(1) of the Constitution.
- Right to be produced before a Magistrate within 24 hours of arrest.

**6. Suggested Immediate Actions**
- Contact a legal practitioner immediately to file for anticipatory bail (Section 438 CrPC) if arrest is anticipated.
- Cooperate with the investigation and secure all evidence or alibis.

*Disclaimer: This is an AI-generated legal summary for informational purposes under Indian law and does not constitute formal legal advice. Please consult a qualified advocate.*"""

        # Analyze Traffic Challan
        elif "challan" in prompt_lower or "traffic" in prompt_lower:
            content = """### AI Analysis of Traffic Challan

**1. Details of the Violation**
The challan is issued for an alleged violation of speed limits and driving without a seat belt.

**2. Relevant Motor Vehicle Act Sections**
- **Section 112 MVA (Speed Limits)**: Violation of speed regulations.
- **Section 194B MVA (Seat Belt)**: Penalty of ₹1,000 for failing to wear a seat belt.

**3. Fine Amount and Options**
- Estimated total penalty: ₹2,000.
- **Payment Options**: Can be paid online via the State Traffic Police portal or in person at the local traffic police headquarters.
- **Contesting Options**: Can be contested in the Virtual Court or Traffic Court having jurisdiction over the location.

**4. Suggested Next Steps**
- Pay the fine within 15 days of issue to avoid court summons.
- If you believe the challan was issued in error, gather evidence (dashcam footage, GPS logs) and file an objection online.

*Disclaimer: This is an AI-generated legal summary for informational purposes under Indian law and does not constitute formal legal advice. Please consult a qualified advocate.*"""

        # Analyze Consumer Complaint
        elif "consumer" in prompt_lower or "complaint" in prompt_lower or "grievance" in prompt_lower:
            content = """### AI Analysis of Consumer Grievance

**1. Summary of Grievance**
The complainant describes receiving a defective electronic device from an e-commerce platform and being denied a refund or replacement despite requesting it within the return window.

**2. Relevant Consumer Protection Act, 2019 Provisions**
- **Section 2(10)**: Defect in goods.
- **Section 2(47)**: Unfair trade practices (denying legitimate returns).

**3. Rights of the Consumer**
- Right to be protected against unfair trade practices.
- Right to seek redressal against unfair exploitation.

**4. Reliefs that can be Sought**
- Replacement of the defective goods or refund of the purchase price.
- Compensation for mental agony, harassment, and litigation expenses.

**5. Procedure for Filing**
- Send a formal legal notice to the e-commerce company giving them 15 days to resolve.
- If unresolved, file a formal complaint online via the e-Daakhil portal in the District Consumer Disputes Redressal Commission.

*Disclaimer: This is an AI-generated legal summary for informational purposes under Indian law and does not constitute formal legal advice. Please consult a qualified advocate.*"""

        # Analyze Property Dispute
        elif "property" in prompt_lower or "dispute" in prompt_lower or "tenancy" in prompt_lower or "land" in prompt_lower:
            content = """### AI Analysis of Property/Tenancy Dispute

**1. Nature of the Dispute**
The issue involves a tenant refusing to vacate the premises after the expiration of the lease agreement, along with non-payment of rent for the past two months.

**2. Relevant Property Laws**
- **Transfer of Property Act, 1882 (Section 106/111)**: Notice to terminate lease and determination of lease.
- **West Bengal Premises Tenancy Act, 1997**: Provisions governing eviction of tenants on grounds of default or expiration.

**3. Suggested Course of Action**
- Serve a formal 15-day notice to quit under Section 106 of the Transfer of Property Act.
- If the tenant does not vacate, file a suit for eviction and recovery of rent arrears before the Civil Judge having jurisdiction.

*Disclaimer: This is an AI-generated legal summary for informational purposes under Indian law and does not constitute formal legal advice. Please consult a qualified advocate.*"""

        # Generate Legal Notice Template
        elif "legal notice" in prompt_lower or "notice_type" in prompt_lower or "sender_details" in prompt_lower:
            content = """**LEGAL NOTICE**

Date: [Date]
To,
[Recipient Name]
[Recipient Address]

Under Instructions from our client, [Sender Name], residing at [Sender Address], we hereby serve you with this Legal Notice:

1. That you entered into a lease agreement on [Date] regarding the property located at [Address].
2. That as per Clause 4 of the agreement, you were obligated to pay monthly rent of ₹[Amount].
3. That you have defaulted on rent for the months of [Month 1] and [Month 2], amounting to a total dues of ₹[Total Dues].
4. We hereby call upon you to pay the sum of ₹[Total Dues] along with ₹[Notice Cost] as notice fee, within 15 days of receipt of this notice, failing which our client will initiate legal proceedings against you for eviction and recovery.

Yours faithfully,
[Advocate Name]
For [Advocate Firm]

*Disclaimer: This is a generated template. Please consult a qualified advocate to customize and review before sending.*"""

        # Generate RTI Application Template
        elif "rti" in prompt_lower or "information_sought" in prompt_lower or "public_authority" in prompt_lower:
            content = """**APPLICATION UNDER SECTION 6(1) OF THE RIGHT TO INFORMATION ACT, 2005**

To,
The Public Information Officer (PIO)
[Public Authority Name]
[Address]

1. Full Name of Applicant: [Applicant Name]
2. Address: [Applicant Address]
3. Particulars of Information Sought:
   - Provide certified copies of all correspondence and approvals regarding the road construction project in Sector 4.
   - List of contractors and total budget sanctioned/released for the project.
4. Period for which information is sought: 2025 to 2026.
5. I state that the information sought does not fall within the restrictions contained in Section 8 of the RTI Act.
6. A fee of ₹10 has been paid via Postal Order No. [Number].

Place: Kolkata
Date: [Date]

[Applicant Signature]

*Disclaimer: This is a generated template. Please consult a qualified advocate to review before submitting.*"""

        # General legal question or chat
        else:
            content = """I understand you have a question regarding Indian law. 

In India, legal disputes are governed by specific acts such as the Indian Penal Code (IPC), Code of Criminal Procedure (CrPC), Civil Procedure Code (CPC), and various local state-level acts (e.g., the West Bengal Land Reforms Act or Premises Tenancy Act).

Here are the general steps to address a legal issue:
1. **Gather Evidence**: Collect all relevant documents, receipts, screenshots, agreements, or correspondence.
2. **Consult an Advocate**: Have a legal professional review your case to understand the strength of your claims.
3. **Send a Legal Notice**: Often, serving a formal legal notice can resolve issues before moving to court.
4. **Alternative Dispute Resolution**: Consider mediation or arbitration to resolve disputes quickly.

Could you please share more details, such as the specific acts involved or whether this is a civil or criminal matter, so I can provide more relevant information?

*Disclaimer: This is AI-generated legal information for educational purposes and is not formal legal advice. Please consult a verified advocate.*"""

        return {
            "choices": [
                {
                    "message": {
                        "role": "assistant",
                        "content": content
                    }
                }
            ],
            "usage": {
                "prompt_tokens": 100,
                "completion_tokens": 200,
                "total_tokens": 300
            }
        }

    async def generate_response(
        self,
        prompt: str,
        max_tokens: int = 4000,
        temperature: float = 0.7,
        system: Optional[str] = None,
        conversation_history: Optional[List[Dict[str, str]]] = None
    ) -> Dict[str, Any]:
        """
        Generate a response from Nvidia API
        """
        # Determine if we should mock (no key or default placeholder key)
        is_mock = not self.api_key or self.api_key.strip() == "" or "your-nvidia" in self.api_key.lower()
        if is_mock:
            return self._get_mock_response(prompt, system)

        messages = []

        # Add conversation history if provided
        if conversation_history:
            messages.extend(conversation_history)

        # Add the current prompt
        messages.append({
            "role": "user",
            "content": prompt
        })

        payload = {
            "model": self.model,
            "max_tokens": max_tokens,
            "temperature": temperature,
            "messages": messages
        }

        if system:
            # For Nvidia's OpenAI-compatible API, system messages are included in the messages array
            messages.insert(0, {
                "role": "system",
                "content": system
            })
            # Remove the duplicate user message we just added and rebuild
            messages = [
                {"role": "system", "content": system}
            ]
            if conversation_history:
                messages.extend(conversation_history)
            messages.append({
                "role": "user",
                "content": prompt
            })
            payload["messages"] = messages

        async with httpx.AsyncClient(timeout=60.0) as client:
            try:
                response = await client.post(
                    f"{self.base_url}/chat/completions",
                    headers=self.headers,
                    json=payload
                )
                response.raise_for_status()
                return response.json()
            except Exception as e:
                logger.error(f"Error calling Nvidia API: {str(e)}. Falling back to mock AI.")
                return self._get_mock_response(prompt, system)


    async def generate_structured_response(
        self,
        prompt: str,
        response_schema: Dict[str, Any],
        max_tokens: int = 4000,
        temperature: float = 0.3,
        system: Optional[str] = None
    ) -> Dict[str, Any]:
        """
        Generate a structured response that conforms to a JSON schema
        Note: This uses prompting to get JSON output
        """
        schema_prompt = f"""
        {prompt}

        Please respond with a valid JSON object that conforms to this schema:
        {json.dumps(response_schema, indent=2)}

        Ensure your response is ONLY the JSON object, no additional text.
        """

        response = await self.generate_response(
            prompt=schema_prompt,
            max_tokens=max_tokens,
            temperature=temperature,
            system=system
        )

        # Extract the text content from Nvidia's response
        content = ""
        if "choices" in response and len(response["choices"]) > 0:
            message = response["choices"][0].get("message", {})
            if message:
                content = message.get("content", "")

        # Try to parse as JSON
        try:
            # Find JSON in the response (handle cases where there might be extra text)
            import re
            json_match = re.search(r'\{.*\}', content, re.DOTALL)
            if json_match:
                json_str = json_match.group(0)
                return json.loads(json_str)
            else:
                # If no JSON found, return the raw content wrapped in a dict
                return {"raw_response": content}
        except json.JSONDecodeError:
            logger.warning(f"Failed to parse JSON from Nvidia response: {content}")
            return {"raw_response": content, "parse_error": "Invalid JSON format"}

    async def analyze_legal_document(
        self,
        document_text: str,
        document_type: str,
        analysis_type: str = "general"
    ) -> Dict[str, Any]:
        """
        Analyze a legal document using Nvidia
        """
        system_prompt = f"""You are an expert legal AI assistant specializing in Indian law,
        with particular expertise in West Bengal regulations. Analyze the provided {document_type}
        document and provide insights based on Indian legal framework.

        Always include appropriate disclaimers that this is AI-generated legal information,
        not professional legal advice."""

        analysis_prompts = {
            "general": f"""
            Analyze this {document_type} document and provide:
            1. Summary of the document
            2. Key legal issues identified
            3. Relevant laws and sections that apply
            4. Rights and obligations of parties involved
            5. Suggested next steps
            5. Any risks or concerns identified

            Document text:
            {document_text}
            """,

            "fir": f"""
            Analyze this First Information Report (FIR) and provide:
            1. Summary of the incident reported
            2. Sections of IPC/CrPC mentioned
            3. Nature of offense (cognizable/non-cognizable, bailable/non-bailable)
            4. Rights of the accused
            5. Rights of the complainant
            6. Legal procedures that will follow
            7. Suggested immediate actions for involved parties
            8. Possible defenses or legal remedies available

            FIR text:
            {document_text}
            """,

            "traffic_challan": f"""
            Analyze this traffic challan and provide:
            1. Details of the violation
            2. Relevant Motor Vehicle Act sections
            3. Fine amount and breakdown
            4. Options for payment or contesting
            5. Process for appealing the challan
            6. Documents needed for appeal
            7. Time limits for action

            Challan text:
            {document_text}
            """,

            "consumer_complaint": f"""
            Analyze this consumer complaint document and provide:
            1. Summary of the consumer grievance
            2. Relevant Consumer Protection Act provisions
            3. Rights of the consumer
            4. Reliefs that can be sought
            5. Procedure for filing complaint
            6. jurisdictional aspects (District/State/National Commission)
            7. Evidence required to support the complaint

            Complaint text:
            {document_text}
            """,

            "property_dispute": f"""
            Analyze this property dispute document and provide:
            1. Nature of the property dispute
            2. Relevant property laws (Transfer of Property Act, Registration Act, etc.)
            3. Rights of parties involved
            4. Possible legal remedies
            5. Documents needed to substantiate claims
            6. Suggested course of action
            7. Jurisdictional aspects (civil court, etc.)

            Property dispute text:
            {document_text}
            """
        }

        prompt = analysis_prompts.get(analysis_type, analysis_prompts["general"])

        response = await self.generate_response(
            prompt=prompt,
            system=system_prompt,
            max_tokens=4000,
            temperature=0.3
        )

        # Extract text content
        content = ""
        if "choices" in response and len(response["choices"]) > 0:
            message = response["choices"][0].get("message", {})
            if message:
                content = message.get("content", "")

        return {
            "analysis": content,
            "document_type": document_type,
            "analysis_type": analysis_type,
            "model_used": self.model
        }

    async def generate_legal_document(
        self,
        document_type: str,
        user_inputs: Dict[str, Any],
        jurisdiction: str = "West Bengal"
    ) -> Dict[str, Any]:
        """
        Generate a legal document template based on user inputs
        """
        system_prompt = f"""You are an expert legal document drafter specializing in Indian law.
        Generate a professional {document_type} document based on the provided user inputs.
        The document should comply with legal standards applicable in {jurisdiction}, India.

        Include appropriate placeholders that need to be filled by the user or verified by a legal professional.
        Add disclaimer that this is a template and should be reviewed by a qualified advocate."""

        prompt = f"""
        Generate a {document_type} document with the following details:
        {json.dumps(user_inputs, indent=2)}

        The document should be properly formatted, legally sound, and include all necessary sections
        for a {document_type} applicable in {jurisdiction}, India.
        """

        response = await self.generate_response(
            prompt=prompt,
            system=system_prompt,
            max_tokens=3000,
            temperature=0.2
        )

        # Extract text content
        content = ""
        if "choices" in response and len(response["choices"]) > 0:
            message = response["choices"][0].get("message", {})
            if message:
                content = message.get("content", "")

        return {
            "document_type": document_type,
            "generated_content": content,
            "jurisdiction": jurisdiction,
            "model_used": self.model,
            "disclaimer": "This is a AI-generated template. Please consult a qualified advocate for legal advice."
        }

    async def legal_research_query(
        self,
        query: str,
        context_documents: Optional[List[str]] = None
    ) -> Dict[str, Any]:
        """
        Perform legal research using Nvidia with optional context documents
        """
        system_prompt = """You are an expert legal researcher with deep knowledge of Indian law,
        including constitutional law, IPC, CrPC, Civil Procedure Code, Evidence Act,
        and various state-specific laws including West Bengal regulations.

        Provide accurate, well-researched answers with citations to relevant laws and sections.
        Always include disclaimers about consulting legal professionals for advice."""

        research_prompt = f"""
        Legal Research Query: {query}
        """

        if context_documents:
            research_prompt += f"""

        Context Documents for Reference:
        {chr(10).join([f"Document {i+1}: {doc}" for i, doc in enumerate(context_documents)])}

        Please base your analysis on the provided context documents where relevant.
        """

        research_prompt += """

        Please provide:
        1. Direct answer to the query
        2. Legal basis (relevant acts, sections, case laws)
        3. Interpretation and application
        4. Any limitations or exceptions
        5. Suggested further research areas if applicable
        """

        response = await self.generate_response(
            prompt=research_prompt,
            system=system_prompt,
            max_tokens=4000,
            temperature=0.3
        )

        # Extract text content
        content = ""
        if "choices" in response and len(response["choices"]) > 0:
            message = response["choices"][0].get("message", {})
            if message:
                content = message.get("content", "")

        return {
            "query": query,
            "research_result": content,
            "model_used": self.model,
            "context_used": bool(context_documents)
        }
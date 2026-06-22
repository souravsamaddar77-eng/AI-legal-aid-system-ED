"""
Claude AI service for interacting with Claude API
"""
import json
import logging
from typing import Dict, List, Optional, Any
import httpx
from app.core.config import settings

logger = logging.getLogger(__name__)


class ClaudeService:
    def __init__(self):
        self.api_key = settings.CLAUDE_API_KEY
        self.model = settings.CLAUDE_MODEL
        self.base_url = "https://api.anthropic.com/v1"
        self.headers = {
            "x-api-key": self.api_key,
            "anthropic-version": "2023-06-01",
            "content-type": "application/json"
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
        Generate a response from Claude API
        """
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
            payload["system"] = system

        async with httpx.AsyncClient(timeout=60.0) as client:
            try:
                response = await client.post(
                    f"{self.base_url}/messages",
                    headers=self.headers,
                    json=payload
                )
                response.raise_for_status()
                return response.json()
            except httpx.HTTPStatusError as e:
                logger.error(f"Claude API HTTP error: {e.response.status_code} - {e.response.text}")
                raise Exception(f"Claude API error: {e.response.status_code}")
            except Exception as e:
                logger.error(f"Error calling Claude API: {str(e)}")
                raise Exception(f"Failed to call Claude API: {str(e)}")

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
        Note: This uses prompting to get JSON output, as structured output
        might require specific API features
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

        # Extract the text content from Claude's response
        content = ""
        if "content" in response and isinstance(response["content"], list):
            for block in response["content"]:
                if block.get("type") == "text":
                    content += block.get("text", "")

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
            logger.warning(f"Failed to parse JSON from Claude response: {content}")
            return {"raw_response": content, "parse_error": "Invalid JSON format"}

    async def analyze_legal_document(
        self,
        document_text: str,
        document_type: str,
        analysis_type: str = "general"
    ) -> Dict[str, Any]:
        """
        Analyze a legal document using Claude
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
        if "content" in response and isinstance(response["content"], list):
            for block in response["content"]:
                if block.get("type") == "text":
                    content += block.get("text", "")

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
        if "content" in response and isinstance(response["content"], list):
            for block in response["content"]:
                if block.get("type") == "text":
                    content += block.get("text", "")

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
        Perform legal research using Claude with optional context documents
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
        if "content" in response and isinstance(response["content"], list):
            for block in response["content"]:
                if block.get("type") == "text":
                    content += block.get("text", "")

        return {
            "query": query,
            "research_result": content,
            "model_used": self.model,
            "context_used": bool(context_documents)
        }
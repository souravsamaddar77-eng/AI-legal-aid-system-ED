"""
Chat service for handling conversations with Nvidia AI
"""
from typing import List, Dict, Optional
from app.services.nvidia_service import NvidiaService
from app.core.config import settings


class ChatService:
    def __init__(self):
        self.nvidia_service = NvidiaService()

    async def generate_legal_response(
        self,
        user_message: str,
        conversation_history: Optional[List[Dict[str, str]]] = None,
        context_documents: Optional[List[str]] = None,
        user_location: str = "West Bengal"
    ) -> Dict[str, Any]:
        """
        Generate a legal response to user's message using Nvidia
        """
        system_prompt = f"""You are an AI legal assistant designed to help citizens of {user_location}, India
        with legal information and guidance. You provide accurate information about Indian laws,
        rights, procedures, and documentation requirements.

        IMPORTANT GUIDELINES:
        1. Always clarify that you provide legal information, not legal advice
        2. Include appropriate disclaimers in your responses
        3. Cite relevant laws, acts, and sections when possible
        4. Be empathetic and understanding of users' legal concerns
        5. If uncertain, state your limitations clearly
        6. Suggest consulting a qualified advocate for personalized legal advice
        7. Focus on practical, actionable information
        8. Be culturally sensitive to Indian context

        When users share legal documents or describe legal situations:
        - Help them understand the implications
        - Explain relevant laws in simple terms
        - Suggest next steps they can take
        - Warn about time limits or critical deadlines when relevant
        """

        # Enhance the user message with context if documents are provided
        enhanced_message = user_message
        if context_documents:
            enhanced_message += f"""

        Context: The user has shared or referenced the following documents:
        {chr(10).join([f"- Document {i+1}: {doc[:200]}..." for i, doc in enumerate(context_documents)])}

        Please consider these documents in your response if relevant to the user's query.
        """

        # Prepare conversation history for Nvidia
        messages = []
        if conversation_history:
            # Limit history to last 10 exchanges to avoid too long prompts
            recent_history = conversation_history[-10:] if len(conversation_history) > 10 else conversation_history
            messages.extend(recent_history)

        # Add current user message
        messages.append({"role": "user", "content": enhanced_message})

        # Generate response from Nvidia
        response = await self.nvidia_service.generate_response(
            prompt=enhanced_message,
            system=system_prompt,
            conversation_history=messages[:-1],  # Exclude the current message as it's in prompt
            max_tokens=2000,
            temperature=0.7
        )

        # Extract the response text (Nvidia returns OpenAI-compatible format)
        response_text = ""
        if "choices" in response and len(response["choices"]) > 0:
            message = response["choices"][0].get("message", {})
            if message:
                response_text = message.get("content", "")

        # Generate follow-up suggestions
        follow_up_prompts = await self._generate_follow_up_suggestions(
            user_message=user_message,
            assistant_response=response_text,
            context_documents=context_documents
        )

        return {
            "response": response_text,
            "follow_up_prompts": follow_up_prompts,
            "model_used": settings.NVIDIA_MODEL,
            "usage": response.get("usage", {})
        }

    async def _generate_follow_up_suggestions(
        self,
        user_message: str,
        assistant_response: str,
        context_documents: Optional[List[str]] = None
    ) -> List[str]:
        """
        Generate suggested follow-up questions based on the conversation
        """
        system_prompt = """You are an expert at suggesting relevant follow-up questions
        in legal conversations. Based on the user's query and the assistant's response,
        suggest 3-4 logical follow-up questions the user might want to ask next."""

        prompt = f"""
        User's original message: {user_message}

        Assistant's response: {assistant_response}

        Context documents mentioned: {bool(context_documents)}

        Generate 3-4 relevant follow-up questions that the user might want to ask next
        to get more specific information or clarification on their legal situation.
        Return ONLY a JSON array of strings, like: ["Question 1?", "Question 2?", "Question 3?"]
        """

        try:
            response = await self.nvidia_service.generate_response(
                prompt=prompt,
                system=system_prompt,
                max_tokens=500,
                temperature=0.3
            )

            # Extract text content (Nvidia returns OpenAI-compatible format)
            content = ""
            if "choices" in response and len(response["choices"]) > 0:
                message = response["choices"][0].get("message", {})
                if message:
                    content = message.get("content", "")

            # Try to parse as JSON array
            import re
            json_match = re.search(r'\[.*\]', content, re.DOTALL)
            if json_match:
                json_str = json_match.group(0)
                follow_ups = json.loads(json_str)
                if isinstance(follow_ups, list):
                    return follow_ups[:4]  # Limit to 4 suggestions
        except Exception as e:
            # Fallback to basic suggestions
            pass

        # Default fallback suggestions
        return [
            "Can you explain this in more simple terms?",
            "What are the next steps I should take?",
            "What documents do I need for this process?",
            "Are there any time limits I should be aware of?"
        ]

    async def analyze_shared_document(
        self,
        document_text: str,
        document_type: str,
        user_question: Optional[str] = None
    ) -> Dict[str, Any]:
        """
        Analyze a document shared by the user in the chat context
        """
        # Use the Nvidia service's legal document analysis
        analysis_result = await self.nvidia_service.analyze_legal_document(
            document_text=document_text,
            document_type=document_type,
            analysis_type="general"
        )

        # If user has a specific question about the document, enhance the analysis
        if user_question:
            enhanced_prompt = f"""
            Based on the legal document analysis provided, please answer this specific question:
            {user_question}

            Document Analysis Summary:
            {analysis_result.get('analysis', '')[:1000]}...

            Please base your answer on the document analysis and relevant Indian laws.
            """

            enhanced_response = await self.nvidia_service.generate_response(
                prompt=enhanced_prompt,
                system="You are a legal AI assistant. Answer the user's specific question based on the document analysis.",
                max_tokens=1000,
                temperature=0.3
            )

            # Extract text (Nvidia returns OpenAI-compatible format)
            answer_text = ""
            if "choices" in enhanced_response and len(enhanced_response["choices"]) > 0:
                message = enhanced_response["choices"][0].get("message", {})
                if message:
                    answer_text = message.get("content", "")

            analysis_result["user_question_answer"] = answer_text

        return analysis_result


# Create an instance for direct import
chat_service = ChatService()
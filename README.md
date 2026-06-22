# AI-Based Legal Aid System

An AI-powered legal assistance platform for West Bengal, India, built with Next.js 14, FastAPI, and Claude AI.

## Overview

This platform provides affordable, accessible, and intelligent legal assistance to citizens by using Artificial Intelligence to understand legal problems, analyze legal documents, explain rights, generate legal documents, and connect users with qualified advocates.

## Features

- **AI Legal Chat Assistant**: Natural language conversation with legal context awareness
- **Document Upload & Analysis**: Supports PDF, JPG, PNG, DOCX files for OCR and analysis
- **Specialized Analyzers**:
  - FIR (First Information Report) Analyzer
  - Traffic Challan Analyzer
  - Consumer Complaint Assistant
  - Property Dispute Assistant
- **Legal Document Generator**: Create templates for legal notices, complaints, RTI applications, etc.
- **Lawyer Directory**: Search and connect with qualified advocates (Phase 2)
- **User Dashboard**: Track chats, documents, and consultation requests

## Technology Stack

### Frontend
- **Next.js 14** (App Router)
- **React 18**
- **TypeScript**
- **Tailwind CSS**
- **React Dropzone** (file uploads)

### Backend
- **FastAPI** (Python web framework)
- **PostgreSQL** (primary database)
- **AWS S3** (document storage)
- **Pinecone** (vector database for RAG)
- **Claude AI** (Anthropic's Claude Opus 4.8 for all AI interactions)
- **Tesseract OCR** / Azure OCR (document text extraction)
- **JWT** (authentication)

## Architecture

![Architecture Diagram](docs/architecture.png)

The system follows a microservices-inspired architecture with clear separation between frontend and backend:

1. **Frontend**: Next.js application handling user interface and interactions
2. **Backend**: FastAPI server providing RESTful APIs for:
   - Authentication (JWT-based)
   - Document management (upload, storage, OCR)
   - Chat services (AI-powered legal conversations)
   - Legal analysis (specialized document analyzers)
   - Document generation (legal templates)

## Getting Started

### Prerequisites
- Node.js 20+
- Python 3.9+
- PostgreSQL
- AWS account (for S3)
- Pinecone account
- Claude API key from Anthropic

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/ai-legal-aid-system.git
cd ai-legal-aid-system
```

2. **Backend Setup**
```bash
cd backend
pip install -r requirements.txt

# Copy environment example and configure
cp .env.example .env
# Edit .env with your actual configuration

# Initialize database
python init_db.py

# Start the server
python start.py
# OR
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

3. **Frontend Setup**
```bash
cd ../
npm install

# Configure frontend environment
cp .env.local.example .env.local
# Edit .env.local if needed (default points to localhost:8000)

# Start development server
npm run dev
```

### Environment Variables

Backend (`.env`):
- `CLAUDE_API_KEY`: Your Claude API key from Anthropic
- `POSTGRES_SERVER`, `POSTGRES_USER`, `POSTGRES_PASSWORD`, `POSTGRES_DB`: Database connection
- `AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY`, `AWS_REGION`, `S3_BUCKET_NAME`: AWS S3 configuration
- `PINECONE_API_KEY`, `PINECONE_ENVIRONMENT`, `PINECONE_INDEX_NAME`: Pinecone configuration
- `SECRET_KEY`: Secret key for JWT signing
- `OCR_ENGINE`: Either "tesseract" or "azure"

Frontend (`.env.local`):
- `NEXT_PUBLIC_API_URL`: URL of the backend API (default: http://localhost:8000)

## API Documentation

Once the backend is running, visit:
- **Swagger UI**: http://localhost:8000/docs
- **ReDoc**: http://localhost:8000/redoc

## Roadmap

### Phase 1 (Current)
- Web application with chat interface
- Document upload and analysis (FIR, challan, complaints, property)
- Basic lawyer directory (static)
- User authentication and dashboard

### Phase 2
- Full lawyer directory with search, profiles, and ratings
- Appointment scheduling system
- Document generation improvements
- Multi-language support (Bengali, Hindi)

### Phase 3
- Video consultation integration
- Case management system
- Advanced legal research tools

### Phase 4+
- High Court assistance features
- Nationwide expansion
- Predictive legal analytics

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Disclaimer

> **Important**: This platform provides AI-generated legal information and guidance. It does not constitute professional legal advice. Users should consult a qualified advocate before taking legal action. The AI must never:
> - Guarantee success
> - Predict outcomes with certainty
> - Represent itself as a lawyer

## Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- Powered by [Claude AI](https://www.anthropic.com/)
- Inspired by the need for accessible legal aid in West Bengal and across India

## Contact

For questions or support, please open an issue on the GitHub repository.

---
*Developed with ❤️ for access to justice*
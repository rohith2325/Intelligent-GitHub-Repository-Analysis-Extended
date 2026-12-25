Intelligent GitHub Repository Analysis

AI-Powered GitHub Repository Intelligence & Code Analysis Platform

"FastAPI" (https://img.shields.io/badge/FastAPI-Python-009688?logo=fastapi)
"React" (https://img.shields.io/badge/React-TypeScript-61DAFB?logo=react)
"Gemini AI" (https://img.shields.io/badge/AI-Google_Gemini-4285F4?logo=google)
"Supabase" (https://img.shields.io/badge/Database-Supabase-3ECF8E?logo=supabase)
"Tailwind CSS" (https://img.shields.io/badge/Styling-Tailwind_CSS-38B2AC?logo=tailwindcss)

---

1. Project Overview

Intelligent GitHub Repository Analysis is an AI-powered web application designed to analyze GitHub repositories and help developers, students and recruiters understand unfamiliar codebases.

Users can enter a GitHub repository URL and receive detailed information about its structure, technologies, source code, dependencies and architecture.

The extended application also includes user authentication, cloud database persistence, saved analysis history and role-based report generation.

Key Features

- GitHub repository analysis using the GitHub REST API.
- Repository metadata, languages, stars, forks and licensing information.
- Automatic technology and framework detection.
- Static source code and AST analysis.
- Interactive module dependency graph.
- Automated setup instructions.
- Viva preparation questions and answers.
- Google Gemini AI-powered explanations and repository conversations.
- Student, Developer and Recruiter reports.
- Markdown, HTML and JSON report exports.
- Supabase email/password authentication.
- User-specific repository and analysis storage.
- Saved analysis history with the ability to reopen previous analyses.
- Persistent role-based reports.
- User data protection through Supabase Row Level Security (RLS).

---

2. Technology Stack

Technology| Purpose
React 19| Frontend interface
TypeScript| Type-safe frontend development
Vite| Frontend development and build
Tailwind CSS| Responsive UI styling
Python| Backend development
FastAPI| REST API
Google Gemini| AI-powered repository understanding
GitHub REST API| Repository information retrieval
Supabase Auth| User authentication
Supabase PostgreSQL| Persistent data storage
Supabase RLS| User-specific data protection
Pytest| Backend testing
Netlify| Frontend deployment
Render| Backend deployment

---

3. Main Application Modules

Module 1 – Repository Analysis

- Accepts GitHub repository URLs.
- Retrieves repository metadata.
- Handles repository information and GitHub API requests.

Module 2 – Technology Detection

- Identifies programming languages.
- Detects frameworks and dependencies.
- Examines project configuration and dependency files.

Module 3 – Static Code Analysis

- Analyzes supported source files.
- Identifies classes, functions, methods and imports.
- Extracts code structure without executing repository code.

Module 4 – Gemini AI Assistant

- Generates project summaries.
- Explains selected source files.
- Answers questions about the analyzed repository.
- Helps users understand unfamiliar codebases.

Module 5 – Viva Preparation

- Generates technical questions and model answers.
- Provides project setup instructions.
- Helps students prepare for project demonstrations and evaluations.

Module 6 – Reports and Visualization

- Interactive dashboard.
- Module dependency graph.
- Student report.
- Developer report.
- Recruiter report.
- Markdown, HTML and JSON exports.

---

4. Extended Features

User Authentication

Supabase authentication provides:

- User registration.
- Email and password login.
- Logout.
- Session persistence.
- Forgot-password email request.

Password recovery will be verified on the deployed application.

Cloud Database Storage

The application stores user-specific information in Supabase:

- Repository information.
- Complete repository analysis results.
- Analysis history.
- Student reports.
- Developer reports.
- Recruiter reports.

Analysis History

Users can:

- View previously saved analyses.
- Reopen an earlier repository analysis.
- Continue exploring an existing analysis without running it again.
- Access their saved history after refreshing or logging in again.

Data Privacy

Supabase Row Level Security policies restrict access to records belonging to the authenticated user.

---

5. Google Gemini API Configuration

Intelligent GitHub Repository Analysis uses the Google Gemini API for AI-powered functionality.

Get an API key

1. Visit "Google AI Studio" (https://aistudio.google.com/app/apikey).
2. Sign in with your Google account.
3. Create an API key.
4. Configure the key in the application settings or backend environment.

Backend environment variables

Create "backend/.env":

GEMINI_API_KEY=your_gemini_api_key
GEMINI_MODEL=gemini-3.8-flash
GITHUB_TOKEN=your_github_token

The application also supports the "REPOMIND_GEMINI_KEY" environment variable as a fallback for the Gemini API key.

Important: Never upload actual API keys or secret environment files to GitHub.

---

6. Supabase Configuration

The extended application uses Supabase for authentication and persistent data storage.

Configure these frontend environment variables in "frontend/.env":

VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_PUBLISHABLE_KEY=your_supabase_publishable_key

The Supabase project must have the extended database tables and corresponding Row Level Security policies configured.

The frontend uses the Supabase publishable key. Never expose a service-role key in frontend code.

---

7. Installation and Local Execution

Requirements

- Python 3.10 or later.
- Node.js and npm.
- Git.
- Gemini API key.
- Supabase project credentials.

Backend Setup

Open a terminal:

cd backend

Create and activate a virtual environment if one does not already exist:

python -m venv venv
venv\Scripts\activate

Install dependencies:

pip install -r requirements.txt

Start FastAPI:

uvicorn app.main:app --host 127.0.0.1 --port 8002 --reload

API documentation:

"http://127.0.0.1:8002/docs"

Frontend Setup

Open another terminal:

cd frontend
npm install
npm run dev

Open the local URL printed by Vite in the terminal.

Production Build

From the frontend directory:

npm run build

---

8. Running Tests

The backend includes a Pytest test suite.

From the backend directory:

venv\Scripts\python.exe -m pytest tests

The frontend production build can be checked using:

cd frontend
npm run build

---

9. Deployment

The application uses a separate frontend and backend deployment architecture.

Backend – Render

1. Connect the project repository to Render.
2. Deploy the FastAPI backend using the project's Render configuration.
3. Configure the required environment variables.
4. Copy the deployed backend URL.
5. Verify the health endpoint:

"https://your-backend.onrender.com/api/health"

Frontend – Netlify

1. Import the project into Netlify.
2. Configure the frontend build settings using the repository's Netlify configuration.
3. Add "VITE_API_BASE_URL" with the deployed backend URL.
4. Add the Supabase frontend environment variables.
5. Deploy the application.

Supabase Authentication Redirects

After deployment:

1. Open Supabase Authentication settings.
2. Configure the deployed website as the Site URL.
3. Add the deployed website URL to the allowed redirect URLs.
4. Test registration, login, logout and password recovery.

---

10. Project Structure

GitHub-Project-Analyzer-master/
│
├── backend/
│   ├── app/
│   │   ├── config.py
│   │   ├── main.py
│   │   ├── models/
│   │   ├── routers/
│   │   └── services/
│   ├── tests/
│   ├── requirements.txt
│   └── .env.example
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Auth.tsx
│   │   │   ├── Navbar.tsx
│   │   │   ├── HistoryModal.tsx
│   │   │   ├── ExportModal.tsx
│   │   │   ├── OverviewTab.tsx
│   │   │   ├── FileExplorerTab.tsx
│   │   │   ├── CodeAnalysisTab.tsx
│   │   │   ├── DependencyGraphTab.tsx
│   │   │   ├── AIChatTab.tsx
│   │   │   ├── VivaPrepTab.tsx
│   │   │   └── ApiKeyModal.tsx
│   │   │
│   │   ├── services/
│   │   │   ├── api.ts
│   │   │   ├── database.ts
│   │   │   └── history.ts
│   │   │
│   │   ├── lib/
│   │   │   └── supabase.ts
│   │   │
│   │   ├── types/
│   │   ├── App.tsx
│   │   └── main.tsx
│   │
│   ├── index.html
│   └── package.json
│
├── netlify.toml
├── render.yaml
├── start.bat
├── start.ps1
└── README.md

---

11. Future Improvements

- Complete live password recovery verification.
- Final deployment and production testing.
- Additional repository analysis improvements.
- Further enhancements to AI-generated code explanations.

---

12. Project Conclusion

Intelligent GitHub Repository Analysis combines static source code analysis, repository intelligence, Gemini AI and cloud-based user account management into one application.

It helps students understand unfamiliar projects, developers explore codebases and recruiters review technical project structures.

Intelligent GitHub Repository Analysis is an AI-powered repository intelligence platform that analyzes GitHub repositories and generates detailed insights into source code, architecture, technologies and project structure.

**Project Name:** Intelligent GitHub Repository Analysis

**Project Domain:** Artificial Intelligence, Web Development and Static Source Code Analysis.

An enhanced and personalized platform featuring AI-powered repository analysis, secure user authentication, persistent cloud storage, saved analysis history and role-based reports.
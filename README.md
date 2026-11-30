UDYAM – Your Voice. Your Business. Your UDYAM.

An AI-powered, voice-first business ecosystem designed to help entrepreneurs BUILD, EXPAND and INVEST.

UDYAM brings business guidance, AI-powered intelligence and investment discovery into one platform. It aims to make entrepreneurial support more accessible through natural voice interactions.

🚀 Our Vision

Entrepreneurs often struggle to find the right guidance at the right stage of their journey.

UDYAM aims to simplify that journey by understanding the entrepreneur's needs and directing them towards relevant business tools and specialised AI assistance.

🌐 Three Business Pathways

01. BUILD

Turn an idea into a business.

Early-stage business guidance.

Business planning and idea exploration.

Support for aspiring entrepreneurs.

02. EXPAND

Take an existing business further.

Business performance insights.

KUBER AI business mentorship.

Daily business pulse.

Weekly business intelligence.

03. INVEST

Discover investment opportunities.

Funding readiness assessment.

Founder and investor discovery.

SETU AI investment guidance.

TEN SHARKS investor evaluation.

MASTER AI planned for advanced investment decision support.

🧠 AI Architecture

UDYAM uses specialised AI components across its ecosystem.

AI System

Purpose

UDYAM AI

Initial voice-based onboarding and business understanding

KUBER AI

Business mentorship for BUILD and EXPAND

SETU AI

Investment guidance and founder-investor connection

TEN SHARKS

Multiple investor-perspective evaluation

MASTER AI

Planned final synthesis and investment decision support

🛠️ Technology Stack

Next.js

React

TypeScript

Tailwind CSS

Ollama for local AI inference

Qwen 3.5 4B model

Browser speech recognition and speech synthesis

Local browser storage for selected prototype data

Docker and Docker Compose

⚙️ Run Locally

Requirements

Node.js 22 or later

npm

Ollama (for local AI features)

Installation

Clone the repository:

git clone https://github.com/YOUR-USERNAME/UDYAM.git
cd UDYAM

Install dependencies:

npm install

Start the development server:

npm run dev

Open:

http://localhost:3000

🤖 Local AI Setup

Install Ollama and download the model:

ollama pull qwen3.5:4b

Start Ollama:

ollama serve

The application uses the local Ollama service at:

http://127.0.0.1:11434

AI functionality requires Ollama to be running and accessible to the application.

🐳 Run with Docker

Make sure Docker Desktop is installed and running.

Build and start UDYAM:

docker compose up --build

Open the application:

http://localhost:3000

Stop the containers:

docker compose down

Note: The Docker configuration packages the Next.js application. Local Ollama inference requires additional host-to-container connectivity configuration; the default container localhost is not the Windows host.

📁 Project Structure

UDYAM/
├── public/
├── src/
│   └── app/
│       ├── api/
│       ├── assistant/
│       ├── build/
│       ├── expand/
│       ├── invest/
│       ├── kuber/
│       ├── kuber-ai/
│       └── page.tsx
├── Dockerfile
├── docker-compose.yml
├── .dockerignore
├── package.json
└── README.md

🔐 Privacy and Accessibility

Voice-first interaction is central to the experience.

Local AI inference is supported through Ollama.

Selected prototype information is stored in browser local storage.

Browser speech recognition may depend on browser and operating-system capabilities.

📌 Project Status

UDYAM is a working prototype developed to demonstrate an integrated AI-powered entrepreneurial ecosystem.

Some modules are operational prototypes, while others are planned or under development. AI-generated assessments and investor evaluations are preliminary and should not be treated as verified financial or investment advice.

TEN SHARKS generates multiple investor perspectives through an AI evaluation workflow; it does not represent ten independent human investors.

🎯 Our Mission

To make business intelligence and entrepreneurial guidance more accessible.

Your voice. Your business. Your UDYAM.

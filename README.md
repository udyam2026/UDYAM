# 🚀 UDYAM
### Your Voice. Your Business. Your UDYAM.

**An AI-powered, voice-first entrepreneurial ecosystem built to turn ambition into action.**

UDYAM brings business guidance, entrepreneurial development, business intelligence and investment discovery together in one connected platform.

Our vision is simple: make entrepreneurship more accessible by allowing people to communicate naturally, understand their opportunities and discover practical next steps.

---

## 🌟 What is UDYAM?

Entrepreneurs face different challenges at different stages:

- 💡 Turning an idea into a real business.
- 📈 Growing an existing business.
- 🤝 Connecting founders with investment opportunities.
- 🧠 Making informed decisions using business intelligence.

UDYAM connects these journeys through three specialised pathways.

## 🧭 Explore the UDYAM Ecosystem

### 01. BUILD — Turn an idea into a business 💡

Designed for aspiring entrepreneurs and early-stage founders.

- Business Blueprint
- Market Research
- Investment Planner
- KUBER AI business mentorship

### 02. EXPAND — Take your business further 📈

Designed for existing business owners who want to improve and grow.

- Sales and Revenue
- Marketing and Operations
- Expansion Planner
- Daily Pulse
- Weekly Intelligence
- KUBER AI business mentorship

### 03. INVEST — Connect ideas with investment 🤝

Designed for founders seeking investment and investors exploring opportunities.

- Funding Readiness
- Investor Discovery
- Founder Discovery
- Investment Strategy
- SETU AI
- TEN SHARKS venture evaluation

---

## 🤖 Meet the AI Systems

| AI System | Responsibility |
|---|---|
| **UDYAM AI** | Voice-first onboarding and pathway discovery |
| **KUBER AI** | Business mentorship for BUILD and EXPAND |
| **SETU AI** | Investment guidance within INVEST |
| **TEN SHARKS** | Multi-perspective AI venture evaluation |
| **MASTER AI** | Planned advanced investment intelligence and synthesis |

**TEN SHARKS note:** Its current prototype generates simulated investor-style perspectives. These are not ten independent human investors or verified investment recommendations.

---

## 🎙️ Voice-First Experience

UDYAM aims to make entrepreneurship more approachable through natural speech-based interaction.

- Voice input through browser speech recognition.
- Spoken AI responses through browser speech synthesis.
- Visible conversation transcripts.
- Hindi and English support where supported by the browser and speech services.

Language availability and recognition quality depend on the browser, device and speech-service configuration.

---

## 🛠️ Bug Fixes & Development Improvements

We continuously work to improve the reliability, responsiveness and usability of UDYAM.

### ✅ 1. Repeated Onboarding Question — Resolved

**Issue:** UDYAM AI could move forward after receiving an answer but sometimes repeat the previous question in different words.

**Improvement:** The onboarding flow was refined to preserve previously collected answers and follow a more consistent question sequence.

**Result:** Previously collected information is retained, reducing unnecessary repetition during onboarding.

### ⚡ 2. AI Response Latency — Optimised

**Issue:** Processing the entire conversation repeatedly increased the amount of information sent to the local AI model.

**Improvement:** The onboarding inference workflow was optimised by:
- Sending a limited recent conversation context.
- Keeping the local Ollama model loaded for longer.
- Reducing unnecessary generation overhead.
- Using deterministic extraction settings for structured onboarding information.

**Result:** The inference workflow has been optimised to reduce unnecessary processing. Actual response time depends on the device, model and runtime environment.

### 🧩 3. Onboarding Profile Continuity — Improved

**Issue:** Previously collected business information needed to remain available across voice conversation turns.

**Improvement:** Existing profile information is passed between turns and preserved when new answers are extracted.

**Result:** A more consistent onboarding experience with better information continuity.

---

## 💻 Technology Stack

| Technology | Purpose |
|---|---|
| Next.js | Application framework |
| React | Interactive user interface |
| TypeScript | Application logic and type safety |
| Tailwind CSS | Interface styling |
| Ollama | Local AI inference |
| Qwen 3.5 4B | Configured local language model |
| Browser Speech Recognition | Voice input |
| Browser Speech Synthesis | Spoken AI responses |
| Local Storage | Selected prototype data |
| Docker | Containerised application setup |

### 🧠 Local AI Architecture

UDYAM uses Ollama to run its configured language model locally.

This avoids requiring a paid OpenAI API key for the configured local inference workflow.

---

## ⚙️ Getting Started

### Prerequisites

- Node.js and npm
- Ollama
- Qwen 3.5 4B model

### 1. Clone the repository

```bash
git clone https://github.com/udyam2026/UDYAM.git
cd UDYAM
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the development server

```bash
npm run dev
```

### 4. Open UDYAM

```text
http://localhost:3000
```

### 5. Set up the local AI model

Download the configured model:

```bash
ollama pull qwen3.5:4b
```

Start Ollama:

```bash
ollama serve
```

The application communicates with the local Ollama service at:

```text
http://127.0.0.1:11434
```

**Note:** Browser speech capabilities may depend on internet access, browser permissions and operating-system support. Local AI inference does not automatically mean every voice feature operates completely offline.

---

## 🐳 Docker Setup

UDYAM includes Docker configuration for containerised application setup.

Once Docker Desktop is installed and running:

```bash
docker compose up --build
```

Open:

```text
http://localhost:3000
```

To stop the containers:

```bash
docker compose down
```

**Important:** Ollama running on the host machine requires additional host-to-container connectivity configuration before AI requests can reach it from inside the Docker container.

---

## 📁 Project Structure

```text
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
├── package-lock.json
└── README.md
```

---

## 🔐 Privacy & Responsible AI

- Selected prototype information is stored in browser local storage.
- Local AI requests are processed through the configured Ollama service.
- Browser speech recognition may use browser-provided or external speech services.
- Users should avoid entering confidential information into an experimental system unless they understand how the relevant services process it.

AI-generated guidance, business assessments and investor-style evaluations are preliminary. They are not substitutes for professional financial, legal or investment advice.

---

## 🚧 Development Status

UDYAM is a working prototype demonstrating an integrated AI-powered entrepreneurial ecosystem.

Some features are operational prototypes, while others remain planned or under development.

The platform is designed to evolve through improvements in:
- AI responsiveness and reliability.
- Voice interaction and language accessibility.
- Business intelligence and analytics.
- Founder-investor discovery.
- Personalised entrepreneurial guidance.

---

## 🌍 Our Vision

We believe entrepreneurship should not be limited by a lack of guidance, information or access to opportunities.

UDYAM aims to connect business creation, business growth and investment discovery through one intelligent and accessible platform.

**Every ambition deserves a direction. Every business deserves an opportunity to grow. Every entrepreneur deserves access to intelligence.**

# ❤️ Your Voice. Your Business. Your UDYAM.

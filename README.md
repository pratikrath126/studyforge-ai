# ⚡ StudyForge AI

**AI-powered study platform** that helps students learn faster with real AI features — no mock data, no fake responses.

🔗 **Live Demo:** [https://studyforge-ai-five.vercel.app](https://studyforge-ai-five.vercel.app)

## ✨ Features

| Feature | Description |
|---------|-------------|
| 📝 **AI Summarizer** | Paste any text and get structured, bullet-point summaries powered by Gemini AI |
| 🃏 **Flashcard Generator** | Auto-generate study flashcards from any content with flip-card UI |
| ❓ **Quiz Generator** | Create multiple-choice quizzes with scoring, explanations, and instant feedback |
| 🤖 **AI Study Tutor** | Interactive chat with an AI tutor for concept explanations and problem-solving |
| 📒 **Notes Dashboard** | Create, organize, and filter study notes by subject |
| ⏱️ **Session Tracker** | Built-in study timer, session logging, and productivity analytics |

## 🛠️ Tech Stack

- **Frontend:** Next.js 15, React 19, TypeScript, Tailwind CSS 4
- **Backend:** Next.js API Routes (serverless functions)
- **AI:** Google Gemini 2.0 Flash via OpenRouter API
- **Database:** SQLite (local dev) / In-memory store (production)
- **Deployment:** Vercel
- **Styling:** Custom dark theme with glassmorphism effects

## 🚀 Getting Started

```bash
# Clone the repo
git clone https://github.com/Pratik-Rath/studyforge-ai.git
cd studyforge-ai

# Install dependencies
npm install

# Set up environment variables
cp .env.local.example .env.local
# Add your OPENROUTER_API_KEY

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the app.

## 📁 Project Structure

```
src/
├── app/
│   ├── api/           # API routes (AI endpoints + CRUD)
│   │   ├── chat/      # AI tutor chat
│   │   ├── flashcards/# Flashcard generation
│   │   ├── notes/     # Notes CRUD
│   │   ├── quiz/      # Quiz generation
│   │   ├── sessions/  # Study session tracking
│   │   └── summarize/ # Text summarization
│   ├── flashcards/    # Flashcard page
│   ├── notes/         # Notes dashboard
│   ├── quiz/          # Quiz page
│   ├── summarize/     # Summarizer page
│   ├── tracker/       # Session tracker
│   ├── tutor/         # AI chat tutor
│   ├── layout.tsx     # Root layout with navigation
│   └── page.tsx       # Home/landing page
├── lib/
│   ├── ai.ts          # OpenRouter AI integration
│   └── db.ts          # Database layer (SQLite/in-memory)
```

## 🔑 Environment Variables

| Variable | Description |
|----------|-------------|
| `OPENROUTER_API_KEY` | Your OpenRouter API key for AI features |

## 📜 License

MIT © 2026 Pratik Rath

import Link from "next/link";

const features = [
  { icon: "📝", title: "AI Summarizer", desc: "Paste any text and get an instant, structured summary powered by AI.", href: "/summarize", color: "from-emerald-600 to-teal-600" },
  { icon: "🃏", title: "Flashcard Generator", desc: "Auto-generate study flashcards from your notes or any content.", href: "/flashcards", color: "from-blue-600 to-cyan-600" },
  { icon: "❓", title: "Quiz Generator", desc: "Create multiple-choice quizzes from any topic or text instantly.", href: "/quiz", color: "from-purple-600 to-pink-600" },
  { icon: "🤖", title: "AI Study Tutor", desc: "Chat with an AI tutor that explains concepts and solves problems.", href: "/tutor", color: "from-orange-600 to-red-600" },
  { icon: "📒", title: "Notes Dashboard", desc: "Organize and manage your study notes by subject.", href: "/notes", color: "from-yellow-600 to-amber-600" },
  { icon: "⏱️", title: "Session Tracker", desc: "Track your study sessions and analyze your productivity.", href: "/tracker", color: "from-indigo-600 to-violet-600" },
];

export default function Home() {
  return (
    <div className="space-y-12">
      <section className="text-center py-16">
        <div className="text-6xl mb-4">⚡</div>
        <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-emerald-400 to-teal-300 bg-clip-text text-transparent">
          StudyForge AI
        </h1>
        <p className="text-xl text-gray-400 max-w-2xl mx-auto">
          Your AI-powered study companion. Summarize, generate flashcards, take quizzes, chat with an AI tutor, and track your progress — all in one place.
        </p>
      </section>
      <section className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {features.map(f => (
          <Link key={f.href} href={f.href} className="card glow-card group">
            <div className={`text-4xl mb-3 w-14 h-14 rounded-xl bg-gradient-to-br ${f.color} flex items-center justify-center`}>
              {f.icon}
            </div>
            <h3 className="text-lg font-semibold mb-2 group-hover:text-emerald-400 transition">{f.title}</h3>
            <p className="text-gray-400 text-sm">{f.desc}</p>
          </Link>
        ))}
      </section>
      <section className="card text-center">
        <h2 className="text-2xl font-bold mb-2">Powered by Real AI</h2>
        <p className="text-gray-400">StudyForge uses Gemini AI via OpenRouter for all features — no mock data, no fake responses.</p>
        <div className="flex items-center justify-center gap-4 mt-4 text-sm text-gray-500">
          <span>Next.js 15</span>•<span>Tailwind CSS</span>•<span>SQLite</span>•<span>Gemini AI</span>•<span>OpenRouter</span>
        </div>
      </section>
    </div>
  );
}

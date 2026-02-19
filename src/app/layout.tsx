import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Link from "next/link";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "StudyForge AI — Smart Study Platform",
  description: "AI-powered study tools: summarizer, flashcards, quizzes, chat tutor, notes & session tracking",
};

const navItems = [
  { href: "/", label: "🏠 Home" },
  { href: "/summarize", label: "📝 Summarize" },
  { href: "/flashcards", label: "🃏 Flashcards" },
  { href: "/quiz", label: "❓ Quiz" },
  { href: "/tutor", label: "🤖 AI Tutor" },
  { href: "/notes", label: "📒 Notes" },
  { href: "/tracker", label: "⏱️ Tracker" },
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased bg-gray-950 text-gray-100 min-h-screen`}>
        <nav className="sticky top-0 z-50 bg-gray-900/80 backdrop-blur-md border-b border-gray-800">
          <div className="max-w-7xl mx-auto px-4 py-3 flex items-center gap-1 overflow-x-auto">
            <Link href="/" className="font-bold text-lg text-emerald-400 mr-4 whitespace-nowrap">⚡ StudyForge AI</Link>
            {navItems.slice(1).map(item => (
              <Link key={item.href} href={item.href} className="px-3 py-1.5 rounded-lg text-sm hover:bg-gray-800 transition whitespace-nowrap">
                {item.label}
              </Link>
            ))}
          </div>
        </nav>
        <main className="max-w-5xl mx-auto px-4 py-8">{children}</main>
        <footer className="text-center py-6 text-gray-600 text-sm border-t border-gray-800 mt-12">
          Built with Next.js, Tailwind CSS & OpenRouter AI • StudyForge AI © 2026
        </footer>
      </body>
    </html>
  );
}

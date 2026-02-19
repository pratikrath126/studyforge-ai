"use client";
import { useState } from "react";

interface Flashcard { front: string; back: string; }

export default function FlashcardsPage() {
  const [text, setText] = useState("");
  const [count, setCount] = useState(10);
  const [cards, setCards] = useState<Flashcard[]>([]);
  const [flipped, setFlipped] = useState<Set<number>>(new Set());
  const [loading, setLoading] = useState(false);
  const [currentIdx, setCurrentIdx] = useState(0);

  const generate = async () => {
    setLoading(true);
    setCards([]);
    setFlipped(new Set());
    setCurrentIdx(0);
    try {
      const res = await fetch("/api/flashcards/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text, count }),
      });
      const data = await res.json();
      if (data.flashcards) setCards(data.flashcards);
    } catch {}
    setLoading(false);
  };

  const toggleFlip = (i: number) => {
    const s = new Set(flipped);
    s.has(i) ? s.delete(i) : s.add(i);
    setFlipped(s);
  };

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">🃏 AI Flashcard Generator</h1>
      <p className="text-gray-400">Paste your study material and generate flashcards instantly.</p>
      <textarea className="textarea-field" placeholder="Paste content to generate flashcards from..." value={text} onChange={e => setText(e.target.value)} />
      <div className="flex gap-4 items-center">
        <label className="text-sm text-gray-400">Count:</label>
        <input type="number" min={3} max={20} value={count} onChange={e => setCount(+e.target.value)} className="input-field w-24" />
        <button className="btn-primary" onClick={generate} disabled={loading || !text}>
          {loading ? "⏳ Generating..." : "✨ Generate Flashcards"}
        </button>
      </div>
      {cards.length > 0 && (
        <div className="space-y-4">
          <div className="flex gap-2 items-center text-sm text-gray-400">
            <span>{cards.length} cards generated</span>
            <span>•</span>
            <span>Card {currentIdx + 1} of {cards.length}</span>
          </div>
          <div
            onClick={() => toggleFlip(currentIdx)}
            className="card cursor-pointer min-h-[200px] flex items-center justify-center text-center text-lg transition-all hover:scale-[1.01]"
          >
            <div>
              <div className="text-xs text-gray-500 mb-2">{flipped.has(currentIdx) ? "ANSWER" : "QUESTION"} — click to flip</div>
              <div className={flipped.has(currentIdx) ? "text-emerald-400" : ""}>
                {flipped.has(currentIdx) ? cards[currentIdx].back : cards[currentIdx].front}
              </div>
            </div>
          </div>
          <div className="flex gap-3 justify-center">
            <button className="btn-secondary" onClick={() => { setCurrentIdx(Math.max(0, currentIdx - 1)); }} disabled={currentIdx === 0}>← Prev</button>
            <button className="btn-secondary" onClick={() => { setCurrentIdx(Math.min(cards.length - 1, currentIdx + 1)); }} disabled={currentIdx === cards.length - 1}>Next →</button>
          </div>
          <details className="card">
            <summary className="cursor-pointer text-sm text-gray-400">View all cards</summary>
            <div className="grid gap-3 mt-3">
              {cards.map((c, i) => (
                <div key={i} className="bg-gray-800 rounded-xl p-3 text-sm">
                  <div className="font-medium">{c.front}</div>
                  <div className="text-emerald-400 mt-1">{c.back}</div>
                </div>
              ))}
            </div>
          </details>
        </div>
      )}
    </div>
  );
}

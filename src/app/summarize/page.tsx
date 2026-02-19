"use client";
import { useState } from "react";

export default function SummarizePage() {
  const [text, setText] = useState("");
  const [summary, setSummary] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSummarize = async () => {
    if (text.length < 20) return;
    setLoading(true);
    setSummary("");
    try {
      const res = await fetch("/api/summarize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
      });
      const data = await res.json();
      setSummary(data.summary || data.error || "No summary generated.");
    } catch (e) {
      setSummary("Error: " + (e as Error).message);
    }
    setLoading(false);
  };

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">📝 AI Summarizer</h1>
      <p className="text-gray-400">Paste any text — lecture notes, articles, textbook chapters — and get a structured summary.</p>
      <textarea
        className="textarea-field min-h-[200px]"
        placeholder="Paste your text here (minimum 20 characters)..."
        value={text}
        onChange={e => setText(e.target.value)}
      />
      <button className="btn-primary" onClick={handleSummarize} disabled={loading || text.length < 20}>
        {loading ? "⏳ Summarizing..." : "✨ Summarize"}
      </button>
      {summary && (
        <div className="card">
          <h2 className="text-lg font-semibold mb-3 text-emerald-400">Summary</h2>
          <div className="markdown-content whitespace-pre-wrap">{summary}</div>
        </div>
      )}
    </div>
  );
}

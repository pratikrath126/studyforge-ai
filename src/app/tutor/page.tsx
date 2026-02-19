"use client";
import { useState, useRef, useEffect } from "react";

interface Message { role: "user" | "assistant"; content: string; }

export default function TutorPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages]);

  const send = async () => {
    if (!input.trim() || loading) return;
    const userMsg: Message = { role: "user", content: input.trim() };
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setInput("");
    setLoading(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userMsg.content, history: newMessages }),
      });
      const data = await res.json();
      setMessages(prev => [...prev, { role: "assistant", content: data.reply || "Sorry, I couldn't generate a response." }]);
    } catch {
      setMessages(prev => [...prev, { role: "assistant", content: "Error connecting to AI." }]);
    }
    setLoading(false);
  };

  return (
    <div className="space-y-4">
      <h1 className="text-3xl font-bold">🤖 AI Study Tutor</h1>
      <p className="text-gray-400">Ask anything — concepts, problems, explanations. Your personal AI study buddy.</p>
      <div className="card min-h-[400px] max-h-[500px] overflow-y-auto space-y-4">
        {messages.length === 0 && (
          <div className="text-center text-gray-500 py-12">
            <div className="text-4xl mb-3">🎓</div>
            <p>Start a conversation! Ask about any topic.</p>
            <div className="flex flex-wrap gap-2 justify-center mt-4">
              {["Explain quantum computing", "Help me with calculus", "What is machine learning?", "Explain Big O notation"].map(s => (
                <button key={s} className="btn-secondary text-xs" onClick={() => { setInput(s); }}>{s}</button>
              ))}
            </div>
          </div>
        )}
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
            <div className={`max-w-[80%] rounded-2xl px-4 py-3 ${m.role === "user" ? "bg-emerald-600/20 border border-emerald-600/30" : "bg-gray-800"}`}>
              <div className="text-xs text-gray-500 mb-1">{m.role === "user" ? "You" : "🤖 Tutor"}</div>
              <div className="markdown-content whitespace-pre-wrap text-sm">{m.content}</div>
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="bg-gray-800 rounded-2xl px-4 py-3 text-gray-400 animate-pulse">Thinking...</div>
          </div>
        )}
        <div ref={endRef} />
      </div>
      <div className="flex gap-3">
        <input
          className="input-field flex-1"
          placeholder="Ask your question..."
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === "Enter" && send()}
        />
        <button className="btn-primary" onClick={send} disabled={loading || !input.trim()}>Send</button>
      </div>
    </div>
  );
}

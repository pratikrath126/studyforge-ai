"use client";
import { useState } from "react";

interface Question {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export default function QuizPage() {
  const [text, setText] = useState("");
  const [count, setCount] = useState(5);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [answers, setAnswers] = useState<(number | null)[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const generate = async () => {
    setLoading(true);
    setQuestions([]);
    setAnswers([]);
    setSubmitted(false);
    try {
      const res = await fetch("/api/quiz/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text, count }),
      });
      const data = await res.json();
      if (data.questions) {
        setQuestions(data.questions);
        setAnswers(new Array(data.questions.length).fill(null));
      }
    } catch {}
    setLoading(false);
  };

  const score = submitted ? answers.filter((a, i) => a === questions[i]?.correctIndex).length : 0;

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">❓ AI Quiz Generator</h1>
      <p className="text-gray-400">Generate quizzes from any study material and test your knowledge.</p>
      <textarea className="textarea-field" placeholder="Paste content to generate a quiz..." value={text} onChange={e => setText(e.target.value)} />
      <div className="flex gap-4 items-center">
        <label className="text-sm text-gray-400">Questions:</label>
        <input type="number" min={3} max={15} value={count} onChange={e => setCount(+e.target.value)} className="input-field w-24" />
        <button className="btn-primary" onClick={generate} disabled={loading || !text}>
          {loading ? "⏳ Generating..." : "✨ Generate Quiz"}
        </button>
      </div>
      {questions.length > 0 && (
        <div className="space-y-6">
          {submitted && (
            <div className={`card text-center text-2xl font-bold ${score >= questions.length * 0.7 ? "text-emerald-400" : score >= questions.length * 0.4 ? "text-yellow-400" : "text-red-400"}`}>
              Score: {score}/{questions.length} ({Math.round(score / questions.length * 100)}%)
            </div>
          )}
          {questions.map((q, qi) => (
            <div key={qi} className="card">
              <h3 className="font-semibold mb-3">{qi + 1}. {q.question}</h3>
              <div className="space-y-2">
                {q.options.map((opt, oi) => {
                  let cls = "bg-gray-800 border border-gray-700 rounded-xl p-3 cursor-pointer transition-all hover:border-gray-600";
                  if (answers[qi] === oi && !submitted) cls = "bg-emerald-900/30 border border-emerald-500 rounded-xl p-3 cursor-pointer";
                  if (submitted && oi === q.correctIndex) cls = "bg-emerald-900/30 border border-emerald-500 rounded-xl p-3";
                  if (submitted && answers[qi] === oi && oi !== q.correctIndex) cls = "bg-red-900/30 border border-red-500 rounded-xl p-3";
                  return (
                    <div key={oi} className={cls} onClick={() => { if (!submitted) { const a = [...answers]; a[qi] = oi; setAnswers(a); } }}>
                      <span className="text-gray-400 mr-2">{String.fromCharCode(65 + oi)}.</span> {opt}
                    </div>
                  );
                })}
              </div>
              {submitted && <p className="text-sm text-gray-400 mt-3">💡 {q.explanation}</p>}
            </div>
          ))}
          {!submitted && (
            <button className="btn-primary w-full" onClick={() => setSubmitted(true)} disabled={answers.some(a => a === null)}>
              📊 Submit Quiz
            </button>
          )}
        </div>
      )}
    </div>
  );
}

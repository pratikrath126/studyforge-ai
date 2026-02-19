"use client";
import { useState, useEffect } from "react";

interface Note { id: string; title: string; content: string; subject: string; created_at?: string; }

export default function NotesPage() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [subject, setSubject] = useState("General");
  const [filter, setFilter] = useState("All");

  const load = async () => {
    try { const r = await fetch("/api/notes"); const d = await r.json(); setNotes(d.notes || []); } catch {}
  };
  useEffect(() => { load(); }, []);

  const add = async () => {
    if (!title || !content) return;
    await fetch("/api/notes", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ title, content, subject }) });
    setTitle(""); setContent(""); load();
  };

  const remove = async (id: string) => {
    await fetch("/api/notes", { method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id }) });
    load();
  };

  const subjects = ["All", ...new Set(notes.map(n => n.subject))];
  const filtered = filter === "All" ? notes : notes.filter(n => n.subject === filter);

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">📒 Notes Dashboard</h1>
      <div className="card space-y-4">
        <h2 className="font-semibold">Add Note</h2>
        <div className="grid md:grid-cols-2 gap-3">
          <input className="input-field" placeholder="Title" value={title} onChange={e => setTitle(e.target.value)} />
          <input className="input-field" placeholder="Subject" value={subject} onChange={e => setSubject(e.target.value)} />
        </div>
        <textarea className="textarea-field" placeholder="Note content..." value={content} onChange={e => setContent(e.target.value)} />
        <button className="btn-primary" onClick={add} disabled={!title || !content}>💾 Save Note</button>
      </div>
      <div className="flex gap-2 flex-wrap">
        {subjects.map(s => (
          <button key={s} className={`px-3 py-1.5 rounded-lg text-sm transition ${filter === s ? "bg-emerald-600 text-white" : "bg-gray-800 text-gray-400 hover:bg-gray-700"}`} onClick={() => setFilter(s)}>{s}</button>
        ))}
      </div>
      <div className="grid gap-4">
        {filtered.length === 0 && <p className="text-gray-500 text-center py-8">No notes yet. Add your first note above!</p>}
        {filtered.map(n => (
          <div key={n.id} className="card">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="font-semibold text-lg">{n.title}</h3>
                <span className="text-xs bg-gray-800 px-2 py-1 rounded-lg text-gray-400">{n.subject}</span>
              </div>
              <button className="text-red-400 hover:text-red-300 text-sm" onClick={() => remove(n.id)}>🗑️</button>
            </div>
            <p className="text-gray-300 mt-3 text-sm whitespace-pre-wrap">{n.content}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

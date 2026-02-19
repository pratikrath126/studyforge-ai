"use client";
import { useState, useEffect } from "react";

interface Session { id: string; subject: string; duration_minutes: number; notes: string; created_at?: string; }

export default function TrackerPage() {
  const [sessions, setSessions] = useState<Session[]>([]);
  const [subject, setSubject] = useState("");
  const [duration, setDuration] = useState(30);
  const [notes, setNotes] = useState("");
  const [timerActive, setTimerActive] = useState(false);
  const [timerSeconds, setTimerSeconds] = useState(0);

  const load = async () => {
    try { const r = await fetch("/api/sessions"); const d = await r.json(); setSessions(d.sessions || []); } catch {}
  };
  useEffect(() => { load(); }, []);

  useEffect(() => {
    if (!timerActive) return;
    const interval = setInterval(() => setTimerSeconds(s => s + 1), 1000);
    return () => clearInterval(interval);
  }, [timerActive]);

  const log = async () => {
    if (!subject || !duration) return;
    await fetch("/api/sessions", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ subject, duration_minutes: duration, notes }) });
    setSubject(""); setDuration(30); setNotes(""); load();
  };

  const stopTimer = () => {
    setTimerActive(false);
    setDuration(Math.ceil(timerSeconds / 60));
    setTimerSeconds(0);
  };

  const totalMinutes = sessions.reduce((a, s) => a + s.duration_minutes, 0);
  const totalHours = (totalMinutes / 60).toFixed(1);
  const subjectStats = sessions.reduce((acc, s) => { acc[s.subject] = (acc[s.subject] || 0) + s.duration_minutes; return acc; }, {} as Record<string, number>);

  const formatTime = (s: number) => `${Math.floor(s / 60).toString().padStart(2, "0")}:${(s % 60).toString().padStart(2, "0")}`;

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">⏱️ Study Session Tracker</h1>

      {/* Timer */}
      <div className="card text-center">
        <div className="text-5xl font-mono font-bold text-emerald-400 mb-4">{formatTime(timerSeconds)}</div>
        <div className="flex gap-3 justify-center">
          {!timerActive ? (
            <button className="btn-primary" onClick={() => setTimerActive(true)}>▶ Start Timer</button>
          ) : (
            <button className="btn-primary bg-red-600 hover:bg-red-500" onClick={stopTimer}>⏹ Stop</button>
          )}
        </div>
      </div>

      {/* Log session */}
      <div className="card space-y-4">
        <h2 className="font-semibold">Log Study Session</h2>
        <div className="grid md:grid-cols-3 gap-3">
          <input className="input-field" placeholder="Subject" value={subject} onChange={e => setSubject(e.target.value)} />
          <input className="input-field" type="number" min={1} placeholder="Minutes" value={duration} onChange={e => setDuration(+e.target.value)} />
          <input className="input-field" placeholder="Notes (optional)" value={notes} onChange={e => setNotes(e.target.value)} />
        </div>
        <button className="btn-primary" onClick={log} disabled={!subject || !duration}>📊 Log Session</button>
      </div>

      {/* Stats */}
      <div className="grid md:grid-cols-3 gap-4">
        <div className="card text-center">
          <div className="text-3xl font-bold text-emerald-400">{totalHours}h</div>
          <div className="text-sm text-gray-400">Total Study Time</div>
        </div>
        <div className="card text-center">
          <div className="text-3xl font-bold text-blue-400">{sessions.length}</div>
          <div className="text-sm text-gray-400">Total Sessions</div>
        </div>
        <div className="card text-center">
          <div className="text-3xl font-bold text-purple-400">{Object.keys(subjectStats).length}</div>
          <div className="text-sm text-gray-400">Subjects Studied</div>
        </div>
      </div>

      {/* Subject breakdown */}
      {Object.keys(subjectStats).length > 0 && (
        <div className="card">
          <h2 className="font-semibold mb-3">Subject Breakdown</h2>
          {Object.entries(subjectStats).sort((a, b) => b[1] - a[1]).map(([sub, mins]) => (
            <div key={sub} className="flex items-center gap-3 mb-2">
              <span className="text-sm w-32">{sub}</span>
              <div className="flex-1 bg-gray-800 rounded-full h-3">
                <div className="bg-emerald-500 h-3 rounded-full transition-all" style={{ width: `${(mins / totalMinutes) * 100}%` }} />
              </div>
              <span className="text-sm text-gray-400 w-16 text-right">{mins}m</span>
            </div>
          ))}
        </div>
      )}

      {/* Recent sessions */}
      <div className="card">
        <h2 className="font-semibold mb-3">Recent Sessions</h2>
        {sessions.length === 0 && <p className="text-gray-500 text-center py-4">No sessions yet.</p>}
        {sessions.slice(0, 10).map(s => (
          <div key={s.id} className="flex justify-between items-center py-2 border-b border-gray-800 last:border-0">
            <div>
              <span className="font-medium">{s.subject}</span>
              {s.notes && <span className="text-gray-500 text-sm ml-2">— {s.notes}</span>}
            </div>
            <span className="text-emerald-400 font-mono">{s.duration_minutes}m</span>
          </div>
        ))}
      </div>
    </div>
  );
}

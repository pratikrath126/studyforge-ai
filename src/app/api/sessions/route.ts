import { NextRequest, NextResponse } from 'next/server';
import { isUsingDb, getDb, getStore } from '@/lib/db';
import { v4 as uuid } from 'uuid';

export async function GET() {
  if (isUsingDb()) {
    const sessions = getDb()!.prepare('SELECT * FROM study_sessions ORDER BY created_at DESC').all();
    return NextResponse.json({ sessions });
  }
  return NextResponse.json({ sessions: getStore().sessions });
}

export async function POST(req: NextRequest) {
  const { subject, duration_minutes, notes } = await req.json();
  if (!subject || !duration_minutes) return NextResponse.json({ error: 'Subject and duration required' }, { status: 400 });
  const id = uuid();
  const session = { id, subject, duration_minutes, notes: notes || '', created_at: new Date().toISOString() };
  if (isUsingDb()) {
    getDb()!.prepare('INSERT INTO study_sessions (id, subject, duration_minutes, notes) VALUES (?, ?, ?, ?)').run(id, subject, duration_minutes, notes || '');
  } else {
    getStore().sessions.unshift(session);
  }
  return NextResponse.json(session);
}

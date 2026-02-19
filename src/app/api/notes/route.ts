import { NextRequest, NextResponse } from 'next/server';
import { isUsingDb, getDb, getStore } from '@/lib/db';
import { v4 as uuid } from 'uuid';

export async function GET() {
  if (isUsingDb()) {
    const notes = getDb()!.prepare('SELECT * FROM notes ORDER BY updated_at DESC').all();
    return NextResponse.json({ notes });
  }
  return NextResponse.json({ notes: getStore().notes });
}

export async function POST(req: NextRequest) {
  const { title, content, subject } = await req.json();
  if (!title || !content) return NextResponse.json({ error: 'Title and content required' }, { status: 400 });
  const id = uuid();
  const note = { id, title, content, subject: subject || 'General', created_at: new Date().toISOString() };
  if (isUsingDb()) {
    getDb()!.prepare('INSERT INTO notes (id, title, content, subject) VALUES (?, ?, ?, ?)').run(id, title, content, subject || 'General');
  } else {
    getStore().notes.unshift(note);
  }
  return NextResponse.json(note);
}

export async function DELETE(req: NextRequest) {
  const { id } = await req.json();
  if (isUsingDb()) {
    getDb()!.prepare('DELETE FROM notes WHERE id = ?').run(id);
  } else {
    getStore().notes = getStore().notes.filter((n: unknown) => (n as { id: string }).id !== id);
  }
  return NextResponse.json({ success: true });
}

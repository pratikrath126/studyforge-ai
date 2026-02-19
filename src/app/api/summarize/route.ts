import { NextRequest, NextResponse } from 'next/server';
import { aiComplete } from '@/lib/ai';

export async function POST(req: NextRequest) {
  try {
    const { text } = await req.json();
    if (!text || text.length < 20) {
      return NextResponse.json({ error: 'Text must be at least 20 characters' }, { status: 400 });
    }
    const summary = await aiComplete(
      'You are a study assistant. Summarize the given text concisely for a student. Use bullet points and highlight key concepts. Format with markdown.',
      `Summarize this:\n\n${text}`
    );
    return NextResponse.json({ summary });
  } catch (e: unknown) {
    const message = e instanceof Error ? e.message : 'Unknown error';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

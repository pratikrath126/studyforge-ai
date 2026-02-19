import { NextRequest, NextResponse } from 'next/server';
import { aiComplete } from '@/lib/ai';

export async function POST(req: NextRequest) {
  try {
    const { text, count = 10 } = await req.json();
    if (!text) return NextResponse.json({ error: 'Text required' }, { status: 400 });
    const result = await aiComplete(
      `You are a flashcard generator. Create exactly ${count} flashcards from the given text. Return ONLY a JSON array of objects with "front" and "back" keys. No markdown, no explanation.`,
      text
    );
    try {
      const cleaned = result.replace(/```json?\n?/g, '').replace(/```/g, '').trim();
      const flashcards = JSON.parse(cleaned);
      return NextResponse.json({ flashcards });
    } catch {
      return NextResponse.json({ error: 'Failed to parse AI response', raw: result }, { status: 500 });
    }
  } catch (e: unknown) {
    const message = e instanceof Error ? e.message : 'Unknown error';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

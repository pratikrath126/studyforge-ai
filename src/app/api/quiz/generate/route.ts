import { NextRequest, NextResponse } from 'next/server';
import { aiComplete } from '@/lib/ai';

export async function POST(req: NextRequest) {
  try {
    const { text, count = 5 } = await req.json();
    if (!text) return NextResponse.json({ error: 'Text required' }, { status: 400 });
    const result = await aiComplete(
      `You are a quiz generator. Create exactly ${count} multiple-choice questions from the given text. Return ONLY a JSON array of objects with keys: "question" (string), "options" (array of 4 strings), "correctIndex" (number 0-3), "explanation" (string). No markdown.`,
      text
    );
    try {
      const cleaned = result.replace(/```json?\n?/g, '').replace(/```/g, '').trim();
      const questions = JSON.parse(cleaned);
      return NextResponse.json({ questions });
    } catch {
      return NextResponse.json({ error: 'Failed to parse AI response', raw: result }, { status: 500 });
    }
  } catch (e: unknown) {
    const message = e instanceof Error ? e.message : 'Unknown error';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

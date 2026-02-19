import { NextRequest, NextResponse } from 'next/server';
import { aiComplete } from '@/lib/ai';

export async function POST(req: NextRequest) {
  try {
    const { message, history = [] } = await req.json();
    if (!message) return NextResponse.json({ error: 'Message required' }, { status: 400 });
    
    const contextMessages = history.slice(-10).map((m: { role: string; content: string }) => 
      `${m.role}: ${m.content}`
    ).join('\n');
    
    const reply = await aiComplete(
      'You are StudyForge AI Tutor — a friendly, knowledgeable study assistant. Help students understand concepts, solve problems, and learn effectively. Use examples, analogies, and step-by-step explanations. Format responses with markdown.',
      `Previous conversation:\n${contextMessages}\n\nStudent: ${message}`
    );
    return NextResponse.json({ reply });
  } catch (e: unknown) {
    const message = e instanceof Error ? e.message : 'Unknown error';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

const OPENROUTER_KEY = process.env.OPENROUTER_API_KEY || '';
const MODEL = 'stepfun/step-3.5-flash:free';

export async function aiComplete(systemPrompt: string, userMessage: string): Promise<string> {
  if (!OPENROUTER_KEY) {
    throw new Error('OPENROUTER_API_KEY is not configured');
  }
  const res = await fetch('https://openrouter.ai/api/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${OPENROUTER_KEY}`,
      'Content-Type': 'application/json',
      'HTTP-Referer': 'https://studyforge-ai-five.vercel.app',
      'X-Title': 'StudyForge AI',
    },
    body: JSON.stringify({
      model: MODEL,
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userMessage },
      ],
      temperature: 0.7,
      max_tokens: 4000,
    }),
  });
  if (!res.ok) {
    const err = await res.text();
    throw new Error(`AI API error: ${res.status} ${err}`);
  }
  const data = await res.json();
  return data.choices?.[0]?.message?.content || '';
}

/** Minimal Gemini REST client (server only). Returns parsed JSON validated by the caller. */
export async function geminiJson<T>(parts: unknown[], schema: Record<string, unknown>): Promise<T> {
  const key = process.env.GEMINI_API_KEY;
  if (!key) throw new GeminiError('AI is not configured on this server (GEMINI_API_KEY missing).', 503);
  const model = process.env.GEMINI_MODEL || 'gemini-2.0-flash';
  const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
    method: 'POST', headers: { 'content-type': 'application/json', 'x-goog-api-key': key },
    body: JSON.stringify({ contents: [{ role: 'user', parts }], generationConfig: { responseMimeType: 'application/json', responseSchema: schema, temperature: 0.2 } }),
  });
  if (!r.ok) throw new GeminiError(`AI provider error (${r.status}).`, 502);
  const j = await r.json();
  const text = j?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!text) throw new GeminiError('AI returned an empty response.', 502);
  try { return JSON.parse(text) as T; } catch { throw new GeminiError('AI returned malformed JSON.', 502); }
}
export class GeminiError extends Error { constructor(m: string, public status = 500) { super(m); } }

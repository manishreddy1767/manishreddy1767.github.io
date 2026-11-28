/**
 * Nova — Cloudflare Worker that lets the portfolio chat use Google Gemini
 * WITHOUT exposing the API key in the website.
 *
 * Secrets / variables (set in Cloudflare, never in code):
 *   GEMINI_API_KEY   (secret)   your key from https://aistudio.google.com/apikey
 *   ALLOWED_ORIGIN   (variable) https://manishreddy1767.github.io
 *   GEMINI_MODEL     (variable, optional) defaults to gemini-2.5-flash
 *
 * The worker reads the portfolio facts from the live site's data.js, so the
 * bot always matches the website and can only talk about Manish.
 */

const SITE_DATA_URL = "https://manishreddy1767.github.io/data.js";
const MAX_QUESTION = 500;     // characters per message
const MAX_TURNS = 10;         // messages of history sent to the model

let cachedFacts = null, cachedAt = 0;

async function getFacts() {
  if (cachedFacts && Date.now() - cachedAt < 10 * 60 * 1000) return cachedFacts;
  const res = await fetch(SITE_DATA_URL, { cf: { cacheTtl: 600 } });
  cachedFacts = (await res.text()).slice(0, 30000);
  cachedAt = Date.now();
  return cachedFacts;
}

function systemPrompt(facts) {
  return `You are Nova, the friendly assistant on Manish Reddy's portfolio website.
Answer questions about Manish (his projects, skills, internships, education,
achievements, certifications, coding profiles and how to contact him) using ONLY
the facts in PORTFOLIO DATA below. Write about Manish in the third person.

Rules:
- If the answer is not in the data, say you don't know and suggest emailing him.
- Never invent numbers, dates, employers, grades or links.
- Politely decline anything unrelated to Manish or his work (general coding help,
  homework, other people, etc.) and steer back to his portfolio.
- Keep replies short: 2–5 sentences, or a short bullet list. Use **bold** for names.
- Links: use markdown [text](url) with URLs exactly as they appear in the data.

PORTFOLIO DATA (JavaScript object):
${facts}`;
}

function cors(origin, allowed) {
  return {
    "Access-Control-Allow-Origin": origin === allowed ? origin : allowed,
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Vary": "Origin",
  };
}

export default {
  async fetch(request, env) {
    const allowed = env.ALLOWED_ORIGIN || "https://manishreddy1767.github.io";
    const origin = request.headers.get("Origin") || "";
    const headers = { ...cors(origin, allowed), "Content-Type": "application/json" };

    if (request.method === "OPTIONS") return new Response(null, { headers });
    if (request.method !== "POST") return new Response(JSON.stringify({ error: "POST only" }), { status: 405, headers });
    // only your site (and local testing) may use this worker
    const okOrigin = origin === allowed || origin.startsWith("http://localhost") || origin.startsWith("http://127.0.0.1");
    if (!okOrigin) return new Response(JSON.stringify({ error: "forbidden" }), { status: 403, headers });
    if (!env.GEMINI_API_KEY) return new Response(JSON.stringify({ error: "key not configured" }), { status: 500, headers });

    let body;
    try { body = await request.json(); } catch { return new Response(JSON.stringify({ error: "bad json" }), { status: 400, headers }); }
    const messages = Array.isArray(body.messages) ? body.messages.slice(-MAX_TURNS) : [];
    const contents = messages
      .filter((m) => m && typeof m.text === "string" && m.text.trim())
      .map((m) => ({ role: m.role === "model" ? "model" : "user", parts: [{ text: m.text.slice(0, MAX_QUESTION) }] }));
    if (!contents.length || contents[contents.length - 1].role !== "user") {
      return new Response(JSON.stringify({ error: "no question" }), { status: 400, headers });
    }

    const model = env.GEMINI_MODEL || "gemini-2.5-flash";
    const gemini = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-goog-api-key": env.GEMINI_API_KEY },
      body: JSON.stringify({
        system_instruction: { parts: [{ text: systemPrompt(await getFacts()) }] },
        contents,
        generationConfig: { temperature: 0.4, maxOutputTokens: 500 },
      }),
    });

    if (!gemini.ok) {
      return new Response(JSON.stringify({ error: "upstream " + gemini.status }), { status: 502, headers });
    }
    const data = await gemini.json();
    const reply = (data.candidates?.[0]?.content?.parts || []).map((p) => p.text || "").join("").trim();
    return new Response(JSON.stringify({ reply }), { headers });
  },
};

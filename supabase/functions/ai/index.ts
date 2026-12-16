// Deckademy AI server function (Supabase Edge Function named "ai")
// ---------------------------------------------------------------------------
// The browser never sees the AI key. Deckademy sends its request here, this
// function checks who is asking, adds the key and passes the request on to
// Gemini: the assistant chat, reading papers (handwriting too), write-ups.
//
// Secrets (Supabase dashboard > Edge Functions > Secrets):
//   GEMINI_API_KEY      required
//   GEMINI_MODEL        optional, default gemini-3.8-flash
//   DAILY_GEMINI        optional, chat requests per person per day, default 200
//   DAILY_READS         optional, paper reads per person per day, default 20
//
// Who may call: a Deckademy (AS Progress) account. The request carries the
// account id and its password code (the same SHA-256 code the record holds),
// and this function checks them against the record before doing anything.
// Files: only papers in this project's public "pdfs" bucket are fetched.
// ---------------------------------------------------------------------------

import { encodeBase64 } from "jsr:@std/encoding@1/base64";

const SUPABASE_URL = Deno.env.get("SUPABASE_URL") ?? "";
const GEMINI_KEY = Deno.env.get("GEMINI_API_KEY") ?? "";
const GEMINI_MODEL = Deno.env.get("GEMINI_MODEL") || "gemini-3.8-flash";
const DAILY = {
  gemini: Number(Deno.env.get("DAILY_GEMINI") || 200),
  reads: Number(Deno.env.get("DAILY_READS") || 20),
};
// Only for local testing against stand-ins; leave unset in Supabase
const GEMINI_BASE = Deno.env.get("GEMINI_ENDPOINT") || "https://generativelanguage.googleapis.com";
const FILE_PREFIX = `${SUPABASE_URL}/storage/v1/object/public/pdfs/`;
const MAX_FILE = 15 * 1024 * 1024;
const MAX_FILES = 3;

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const reply = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...CORS, "Content-Type": "application/json" } });
const fail = (status: number, error: string, extra: Record<string, unknown> = {}) => reply({ ok: false, error, ...extra }, status);

// A key that can read and write app_storage from here (never sent to the browser)
function dbKey(): string {
  try {
    const named = JSON.parse(Deno.env.get("SUPABASE_SECRET_KEYS") || "{}");
    if (named.default) return named.default;
  } catch (_) { /* fall through */ }
  return Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") || Deno.env.get("SUPABASE_ANON_KEY") || "";
}
function dbHeaders(): Record<string, string> {
  const key = dbKey();
  const h: Record<string, string> = { apikey: key, "Content-Type": "application/json" };
  if (key.startsWith("eyJ")) h.Authorization = `Bearer ${key}`;   // the older keys are JWTs
  return h;
}
async function readRow(key: string): Promise<any> {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/app_storage?key=eq.${encodeURIComponent(key)}&select=value`, { headers: dbHeaders() });
  if (!res.ok) throw new Error(`database ${res.status}`);
  const rows = await res.json();
  return rows.length ? rows[0].value : null;
}
async function writeRow(key: string, value: unknown) {
  await fetch(`${SUPABASE_URL}/rest/v1/app_storage?on_conflict=key`, {
    method: "POST",
    headers: { ...dbHeaders(), Prefer: "resolution=merge-duplicates,return=minimal" },
    body: JSON.stringify({ key, value }),
  });
}

// Dhaka day, as the app counts days
const today = () => new Date(Date.now() + 6 * 3600 * 1000).toISOString().slice(0, 10);

// Counts one request against the person's daily allowance. Returns false when used up.
async function allow(user: string, kind: "gemini" | "reads"): Promise<{ ok: boolean; left: number }> {
  let usage = await readRow("ai:usage").catch(() => null);
  if (!usage || usage.day !== today()) usage = { day: today(), counts: {} };
  const mine = usage.counts[user] || (usage.counts[user] = { gemini: 0, reads: 0 });
  if ((mine[kind] || 0) >= DAILY[kind]) return { ok: false, left: 0 };
  mine[kind] = (mine[kind] || 0) + 1;
  await writeRow("ai:usage", usage).catch(() => {});
  return { ok: true, left: DAILY[kind] - mine[kind] };
}

async function checkUser(user: unknown, hash: unknown): Promise<string | null> {
  if (typeof user !== "string" || !/^[a-z0-9_-]{1,40}$/i.test(user) || typeof hash !== "string" || hash.length < 8) return "Log in again to use the AI.";
  const rec = await readRow(`u:${user}`);
  if (!rec || !rec.pwHash || rec.pwHash !== hash) return "Log in again to use the AI.";
  const state = rec.access && rec.access.state;
  if (state === "blocked" || state === "pending") return "Your account is not admitted yet.";
  return null;
}

// Fetches a paper from the public bucket. Anything else is refused.
async function getFile(url: unknown): Promise<{ type: string; data: string }> {
  if (typeof url !== "string" || !url.startsWith(FILE_PREFIX) || url.includes("..")) throw new Error("That file is not one of your papers.");
  const res = await fetch(url);
  if (!res.ok) throw new Error("The paper could not be fetched from storage.");
  const buf = new Uint8Array(await res.arrayBuffer());
  if (buf.byteLength > MAX_FILE) throw new Error("That paper is over 15 MB.");
  let type = (res.headers.get("content-type") || "").split(";")[0].trim();
  if (!/^(application\/pdf|image\/(png|jpeg|webp|gif))$/.test(type)) {
    type = /\.pdf$/i.test(url) ? "application/pdf" : /\.png$/i.test(url) ? "image/png" : /\.webp$/i.test(url) ? "image/webp" : "image/jpeg";
  }
  return { type, data: encodeBase64(buf) };
}

// Gemini's schema format: OpenAPI style, with the type names in capitals
const KEEP = ["type", "description", "enum", "properties", "items", "required", "nullable", "format", "minimum", "maximum"];
function geminiSchema(x: any): any {
  if (Array.isArray(x)) return x.map(geminiSchema);
  if (!x || typeof x !== "object") return x;
  const out: any = {};
  for (const k of KEEP) {
    if (!(k in x)) continue;
    if (k === "type") out.type = String(x.type).toUpperCase();
    else if (k === "properties") out.properties = Object.fromEntries(Object.entries(x.properties).map(([n, v]) => [n, geminiSchema(v)]));
    else if (k === "items") out.items = geminiSchema(x.items);
    else out[k] = x[k];
  }
  return out;
}

/* ---------- Gemini ----------
   body: { system, contents, tools?, json? (a response schema), files? [urls] }
   Files are added to the last user turn. Returns the first candidate's content. */
async function gemini(body: any) {
  if (!GEMINI_KEY) return fail(503, "The Gemini key is not set up yet. See the README.", { setup: "gemini" });
  const contents = Array.isArray(body.contents) ? body.contents.slice(-40) : [];
  if (!contents.length) return fail(400, "Nothing to send.");
  const files = Array.isArray(body.files) ? body.files.slice(0, MAX_FILES) : [];
  if (files.length) {
    const last = contents[contents.length - 1];
    const fileParts = [];
    for (const f of files) {
      const got = await getFile(f);
      fileParts.push({ inlineData: { mimeType: got.type, data: got.data } });
    }
    contents[contents.length - 1] = { ...last, parts: fileParts.concat(Array.isArray(last.parts) ? last.parts : []) };   // files first, in the order sent
  }
  const req: any = { contents };
  if (body.system) req.systemInstruction = { parts: [{ text: String(body.system).slice(0, 20000) }] };
  if (Array.isArray(body.tools) && body.tools.length) req.tools = [{
    functionDeclarations: body.tools.slice(0, 64).map((t: any) => ({ name: t.name, description: t.description, ...(t.parameters ? { parameters: geminiSchema(t.parameters) } : {}) })),
  }];
  if (body.json) req.generationConfig = { responseMimeType: "application/json", responseSchema: geminiSchema(body.json) };
  const res = await fetch(`${GEMINI_BASE}/v1beta/models/${GEMINI_MODEL}:generateContent`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-goog-api-key": GEMINI_KEY },
    body: JSON.stringify(req),
  });
  const out = await res.json().catch(() => ({}));
  if (!res.ok) {
    const msg = out?.error?.message || `Gemini error ${res.status}`;
    return fail(res.status === 429 ? 429 : 502, res.status === 429 ? "Gemini's free limit is used up for the moment. Try again in a minute." : msg);
  }
  const cand = out?.candidates?.[0];
  if (!cand?.content) return fail(502, "Gemini gave no answer. Try rewording it.", { finish: cand?.finishReason || null });
  return reply({ ok: true, model: GEMINI_MODEL, content: cand.content, finish: cand.finishReason || null });
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  if (req.method !== "POST") return fail(405, "Use POST.");
  let body: any;
  try { body = await req.json(); } catch (_) { return fail(400, "Bad request."); }
  try {
    const denied = await checkUser(body.user, body.hash);
    if (denied) return fail(401, denied);
    if (body.task === "ping") return reply({ ok: true, gemini: Boolean(GEMINI_KEY), models: { gemini: GEMINI_MODEL } });
    // "read" is a paper read (counted on its own), "chat" everything else; both go to Gemini
    const kind = body.task === "read" ? "reads" : body.task === "chat" ? "gemini" : null;
    if (!kind) return fail(400, "Unknown task.");
    const quota = await allow(body.user, kind);
    if (!quota.ok) return fail(429, kind === "reads" ? `You have used today's ${DAILY.reads} paper reads. They reset at midnight.` : "You have used today's AI requests. They reset at midnight.");
    return await gemini(body);
  } catch (e) {
    return fail(500, (e as Error).message || "Something went wrong.");
  }
});

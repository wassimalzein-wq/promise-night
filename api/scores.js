// Promise Night scores API (Vercel serverless function).
// Storage: an Upstash Redis database connected to this Vercel project
// (Vercel → project → Storage → Upstash Redis). Vercel adds the env vars below by itself.
//
// POST   /api/scores            body {id, name, c}  → saves one scout's progress
// GET    /api/scores?viewer=..  → all scouts' progress, only when viewer is one of LEADERS
// DELETE /api/scores?id=..      → removes one scout's progress (their own reset button)

const REDIS_URL = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const REDIS_TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
const KEY = 'pn:scores';
const LEADERS = ['ch.wassim', 'ch.raed', 'ch.lana', 'ch.salma', 'ch.joelle'];

async function redis(command) {
  const r = await fetch(REDIS_URL, {
    method: 'POST',
    headers: { Authorization: `Bearer ${REDIS_TOKEN}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(command),
  });
  const j = await r.json();
  if (j.error) throw new Error(j.error);
  return j.result;
}

const validId = (id) => /^[a-f0-9]{16,40}$/i.test(id);

// keep only known shape: {categoryId: {b: best%, l: last%, n: tries, q: questions, t: time, w: [{q, y, a}] wrong answers of the last try}}
function cleanProgress(c) {
  const out = {};
  if (!c || typeof c !== 'object') return out;
  for (const [k, v] of Object.entries(c).slice(0, 20)) {
    if (!/^[a-z]{1,12}$/.test(k) || !v || typeof v !== 'object') continue;
    const num = (x, max) => Math.max(0, Math.min(max, Math.round(Number(x) || 0)));
    const s = (x) => String(x == null ? '' : x).slice(0, 300);
    const w = Array.isArray(v.w) ? v.w.slice(0, 80).map((e) => ({ q: s(e && e.q), y: s(e && e.y), a: s(e && e.a) })) : undefined;
    out[k] = { b: num(v.b, 100), l: num(v.l, 100), n: num(v.n, 9999), q: num(v.q, 999), t: num(v.t, 9e15) };
    if (w) out[k].w = w;
  }
  return out;
}

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (!REDIS_URL || !REDIS_TOKEN) return res.status(503).json({ error: 'storage not connected' });
  try {
    if (req.method === 'POST') {
      let b = req.body;
      if (typeof b === 'string') b = JSON.parse(b || '{}');
      const id = String((b && b.id) || '');
      if (!validId(id)) return res.status(400).json({ error: 'bad id' });
      const doc = { name: String(b.name || '').trim().slice(0, 60), c: cleanProgress(b.c), at: Date.now() };
      await redis(['HSET', KEY, id, JSON.stringify(doc)]);
      return res.status(200).json({ ok: true });
    }
    if (req.method === 'DELETE') {
      const id = String(req.query.id || '');
      if (!validId(id)) return res.status(400).json({ error: 'bad id' });
      await redis(['HDEL', KEY, id]);
      return res.status(200).json({ ok: true });
    }
    if (req.method === 'GET') {
      const viewer = String(req.query.viewer || '').toLowerCase().replace(/\s+/g, '');
      if (!LEADERS.includes(viewer)) return res.status(403).json({ error: 'forbidden' });
      const flat = (await redis(['HGETALL', KEY])) || [];
      const rows = [];
      for (let i = 0; i < flat.length; i += 2) {
        try { rows.push({ id: flat[i], ...JSON.parse(flat[i + 1]) }); } catch (e) { /* skip bad row */ }
      }
      return res.status(200).json(rows);
    }
    res.setHeader('Allow', 'GET, POST, DELETE');
    return res.status(405).json({ error: 'method not allowed' });
  } catch (e) {
    return res.status(500).json({ error: String((e && e.message) || e) });
  }
};

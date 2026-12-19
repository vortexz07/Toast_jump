// Toast Jump – Bestenliste als Netlify-Funktion (Speicher: Netlify Blobs)
// Routen: GET /api/top?level=N, POST /api/score, POST /api/name
import { getStore } from "@netlify/blobs";

export const config = { path: "/api/*" };

const LEVELS = 20, MIN_T = 3000, MAX_T = 3600000, KEEP = 300;
const json = (o, s = 200) =>
  new Response(JSON.stringify(o), { status: s, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" } });
const cleanName = (n) => (typeof n === "string" ? n.replace(/[\u0000-\u001f<>]/g, "").trim().replace(/\s+/g, " ") : "");
const okPid = (p) => typeof p === "string" && /^[A-Za-z0-9_-]{8,64}$/.test(p);

export default async (req) => {
  const url = new URL(req.url);
  const route = url.pathname.replace(/^\/api\/?/, "").replace(/\/$/, "");
  const lb = getStore({ name: "leaderboard", consistency: "strong" });
  const names = getStore({ name: "names", consistency: "strong" });
  try {
    if (req.method === "GET" && route === "top") {
      const level = Math.floor(+url.searchParams.get("level"));
      if (!(level >= 1 && level <= LEVELS)) return json({ error: "level" }, 400);
      const doc = (await lb.get("L" + level, { type: "json" })) || {};
      const list = Object.values(doc).sort((a, b) => a.t - b.t).slice(0, 25).map(({ n, t }) => ({ n, t }));
      return json(list);
    }
    if (req.method === "POST" && (route === "score" || route === "name")) {
      let b;
      try { b = await req.json(); } catch { return json({ error: "json" }, 400); }
      const n = cleanName(b.n), p = b.p;
      if (n.length < 2 || n.length > 14 || !okPid(p)) return json({ error: "input" }, 400);
      const key = encodeURIComponent(n.toLowerCase());
      const owner = await names.get(key);
      if (owner && owner !== p) return json({ error: "taken" }, 409);
      if (!owner) await names.set(key, p);
      if (route === "name") return json({ ok: true });

      const level = Math.floor(+b.level), t = Math.floor(+b.t);
      if (!(level >= 1 && level <= LEVELS) || !(t >= MIN_T && t <= MAX_T)) return json({ error: "input" }, 400);
      const doc = (await lb.get("L" + level, { type: "json" })) || {};
      const cur = doc[p];
      let improved = false;
      if (!cur || t < cur.t) { doc[p] = { n, t, d: Date.now() }; improved = true; }
      else if (cur.n !== n) cur.n = n;
      let entries = Object.entries(doc).sort((x, y) => x[1].t - y[1].t);
      if (entries.length > KEEP) entries = entries.slice(0, KEEP);
      const out = Object.fromEntries(entries);
      await lb.setJSON("L" + level, out);
      const rank = entries.findIndex((e) => e[0] === p) + 1;
      return json({ ok: true, improved, best: out[p] ? out[p].t : null, rank: rank || null, total: entries.length });
    }
    return json({ error: "not found" }, 404);
  } catch (e) {
    return json({ error: "server" }, 500);
  }
};

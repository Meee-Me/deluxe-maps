// Place search through Foursquare, so the key (env var FSQ_KEY in Vercel) never reaches the browser.
// GET /api/places?q=lulu mall&lat=10.02&lon=76.30  ->  [{ name, address, lat, lon }]
const num = v => (Number.isFinite(+v) && v !== '' ? +v : null);

module.exports = async (req, res) => {
  // shortcut: only stops other websites' browsers from using the key, not curl; add real rate limiting if abused
  if (req.headers['sec-fetch-site'] && req.headers['sec-fetch-site'] !== 'same-origin') return res.status(403).json({ error: 'same-origin only' });
  const q = String(req.query.q || '').trim().slice(0, 100), lat = num(req.query.lat), lon = num(req.query.lon);
  if (q.length < 2) return res.status(400).json({ error: 'q is too short' });
  const key = process.env.FSQ_KEY;
  if (!key) return res.status(503).json({ error: 'FSQ_KEY is not set' });
  const ll = lat !== null && lon !== null ? `&ll=${lat},${lon}&radius=100000` : '';
  const qs = `query=${encodeURIComponent(q)}&limit=6${ll}`;
  try {
    // Foursquare's current API first (service key), the older v3 API (plain key) if that key is rejected.
    let r = await fetch(`https://places-api.foursquare.com/places/search?${qs}`, { headers: { Authorization: `Bearer ${key}`, 'X-Places-Api-Version': '2025-06-17', Accept: 'application/json' } });
    if (r.status === 401 || r.status === 403) r = await fetch(`https://api.foursquare.com/v3/places/search?${qs}`, { headers: { Authorization: key, Accept: 'application/json' } });
    if (!r.ok) return res.status(502).json({ error: `Foursquare answered ${r.status}` });
    const d = await r.json();
    const out = (d.results || []).map(p => ({
      name: p.name,
      address: [p.location?.formatted_address || [p.location?.address, p.location?.locality].filter(Boolean).join(', '), p.location?.country].filter(Boolean).join(', '),
      lat: p.latitude ?? p.geocodes?.main?.latitude, lon: p.longitude ?? p.geocodes?.main?.longitude,
    })).filter(p => p.name && p.lat != null && p.lon != null);
    res.setHeader('Cache-Control', 's-maxage=3600');
    res.status(200).json(out);
  } catch { res.status(502).json({ error: 'Foursquare could not be reached' }); }
};

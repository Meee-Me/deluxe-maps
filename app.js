const KEY = '2In28UEB7B1hhBzhvOfO'; // public by design; locked to this site's domain in MapTiler
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const P = { // Material-style 24px icon paths
  search: 'M15.500 14h-.790l-.280-.270A6.471 6.471 0 0 0 16 9.500 6.500 6.500 0 1 0 9.500 16c1.610 0 3.090-.590 4.230-1.570l.270.280v.790l5 4.990L20.490 19l-4.990-5zm-6 0C7.010 14 5 11.990 5 9.500S7.010 5 9.500 5 14 7.010 14 9.500 11.990 14 9.500 14z',
  dir: 'M21.700 11.300l-9-9a1 1 0 0 0-1.400 0l-9 9a1 1 0 0 0 0 1.400l9 9a1 1 0 0 0 1.400 0l9-9a1 1 0 0 0 0-1.400zM14 14.500V12h-4v3H8v-4a1 1 0 0 1 1-1h5V7.500l3.500 3.500-3.500 3.500z',
  car: 'M18.900 6a1.500 1.500 0 0 0-1.400-1h-11A1.500 1.500 0 0 0 5.100 6L3 12v8a1 1 0 0 0 1 1h1a1 1 0 0 0 1-1v-1h12v1a1 1 0 0 0 1 1h1a1 1 0 0 0 1-1v-8l-2.100-6zM6.500 16a1.500 1.500 0 1 1 0-3 1.500 1.500 0 0 1 0 3zm11 0a1.500 1.500 0 1 1 0-3 1.500 1.500 0 0 1 0 3zM5 11l1.500-4.500h11L19 11H5z',
  bike: 'M15.500 5.500a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM5 12a3.500 3.500 0 1 0 0 7 3.500 3.500 0 0 0 0-7zm0 5.500a2 2 0 1 1 0-4 2 2 0 0 1 0 4zm14-5.500a3.500 3.500 0 1 0 0 7 3.500 3.500 0 0 0 0-7zm0 5.500a2 2 0 1 1 0-4 2 2 0 0 1 0 4zM14.800 10l-2.200-2.200a1.500 1.500 0 0 0-1.800-.2L7 9.800l1 1.600 3-1.700 1.500 1.500V15h2v-4.300l-1.700-.7zm-3.300 3.200h-.1L9 16h2z',
  walk: 'M13.500 5.500a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM9.800 8.900L7 23h2.100l1.800-8 2.100 2v6h2v-7.500l-2.100-2 .6-3A7.300 7.300 0 0 0 19 13v-2c-1.600 0-2.900-.8-3.600-1.900l-1-1.600a2 2 0 0 0-1.700-1c-.3 0-.5.100-.8.100L6 8.300V13h2V9.600l1.800-.7z',
  swap: 'M16 17.010V10h-2v7.010h-3L15 21l4-3.990h-3zM9 3L5 6.990h3V14h2V6.990h3L9 3z',
  close: 'M19 6.400L17.600 5 12 10.600 6.400 5 5 6.400 10.600 12 5 17.600 6.400 19 12 13.400 17.600 19 19 17.600 13.400 12z',
  theme: 'M12 3a9 9 0 1 0 9 9c0-.5 0-.9-.1-1.400A5.500 5.500 0 0 1 12 3z',
  layers: 'M11.990 18.540l-7.370-5.730L3 14.070l9 7 9-7-1.630-1.270-7.380 5.740zM12 16l7.360-5.730L21 9l-9-7-9 7 1.630 1.270L12 16z',
  locate: 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zm8.940 3A8.994 8.994 0 0 0 13 3.060V1h-2v2.060A8.994 8.994 0 0 0 3.060 11H1v2h2.060A8.994 8.994 0 0 0 11 20.940V23h2v-2.060A8.994 8.994 0 0 0 20.940 13H23v-2h-2.060zM12 19a7 7 0 1 1 0-14 7 7 0 0 1 0 14z',
  plus: 'M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6z', minus: 'M19 13H5v-2h14z',
  fork: 'M11 9H9V2H7v7H5V2H3v7c0 2.120 1.660 3.840 3.750 3.970V22h2.500v-9.030C11.340 12.840 13 11.120 13 9V2h-2v7zm5-3v8h2.500v8H21V2c-2.760 0-5 2.240-5 4z',
  bed: 'M7 13c1.660 0 3-1.340 3-3S8.660 7 7 7s-3 1.340-3 3 1.340 3 3 3zm12-6h-8v7H3V5H1v15h2v-3h18v3h2v-9c0-2.210-1.790-4-4-4z',
  cam: 'M9 2L7.170 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-3.170L15 2H9zm3 15a5 5 0 1 1 0-10 5 5 0 0 1 0 10z',
  museum: 'M6.500 10h-2v7h2v-7zm6 0h-2v7h2v-7zm8.500 9H2v2h19v-2zm-2.500-9h-2v7h2v-7zm-7-6.740L16.710 6H6.290l5.210-2.740m0-2.260L2 6v2h19V6l-9.500-5z',
  train: 'M12 2c-4 0-8 .5-8 4v9.500C4 17.430 5.570 19 7.500 19L6 20.500v.5h2l2-2h4l2 2h2v-.5L16.500 19c1.930 0 3.500-1.570 3.500-3.500V6c0-3.500-4-4-8-4zM7.500 17a1.500 1.500 0 1 1 0-3 1.500 1.500 0 0 1 0 3zm3.500-6H6V6h5v5zm5.500 6a1.500 1.500 0 1 1 0-3 1.500 1.500 0 0 1 0 3zm1.500-6h-5V6h5v5z',
  star: 'M12 17.270L18.180 21l-1.640-7.030L22 9.240l-7.190-.610L12 2 9.190 8.630 2 9.240l5.460 4.730L5.820 21z',
  star0: 'M22 9.240l-7.190-.620L12 2 9.190 8.620 2 9.240l5.460 4.730L5.820 21 12 17.270 18.180 21l-1.630-7.030L22 9.240zM12 15.400l-3.760 2.270 1-4.280-3.320-2.880 4.380-.380L12 6.100l1.710 4.040 4.380.380-3.320 2.880 1 4.280L12 15.400z',
  clock: 'M11.990 2C6.470 2 2 6.480 2 12s4.470 10 9.990 10C17.520 22 22 17.520 22 12S17.520 2 11.990 2zM12 20c-4.420 0-8-3.580-8-8s3.580-8 8-8 8 3.580 8 8-3.580 8-8 8zm.5-13H11v6l5.250 3.150.75-1.230-4.500-2.670z',
  pin: 'M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7zm0 9.500A2.500 2.500 0 1 1 12 6a2.500 2.500 0 0 1 0 5.500z',
  turn: 'M12 2L4.500 20.300l.7.700L12 18l6.800 3 .7-.7z'
};
const icon = n => `<svg viewBox="0 0 24 24"><path d="${P[n]}"/></svg>`;
$$('[data-i]').forEach(b => b.innerHTML = icon(b.dataset.i));
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const store = { get: k => { try { return localStorage[k]; } catch { } }, set: (k, v) => { try { localStorage[k] = v; } catch { } } };

// ---- theme + map
const root = document.documentElement;
const setTheme = t => { root.dataset.theme = t; store.set('theme', t); $('meta[name=theme-color]').content = t === 'dark' ? '#0d0914' : '#ffffff'; };
setTheme(store.get('theme') || (matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'));
$('#theme').onclick = () => setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark');

const map = L.map('map', { zoomControl: false, center: [40.73, -73.99], zoom: 12 });
const MT = s => `https://api.maptiler.com/maps/${s}/{z}/{x}/{y}.png?key=${KEY}`;
const attr = '&copy; <a href="https://www.maptiler.com/copyright/">MapTiler</a> &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors';
const tiles = {
  // MapTiler key is public by design; it is locked to this site's domain in their dashboard
  dark: L.tileLayer(MT('dataviz-dark'), { attribution: attr, className: 'base', maxZoom: 20 }),
  light: L.tileLayer(MT('streets-v2'), { attribution: attr, className: 'base', maxZoom: 20 }),
  // realistic mode: photos plus road and place names so it stays readable
  sat: L.layerGroup(['World_Imagery', 'Reference/World_Transportation', 'Reference/World_Boundaries_and_Places'].map((l, i) =>
    L.tileLayer(`https://server.arcgisonline.com/ArcGIS/rest/services/${l}/MapServer/tile/{z}/{y}/{x}`, { attribution: i ? '' : 'Imagery &copy; Esri, Maxar, Earthstar Geographics', maxZoom: 19 })))
};
tiles.terrain = L.tileLayer(MT('outdoor-v2'), { attribution: attr, maxZoom: 20 });
let base = 'map', cur;
const syncTiles = () => { const t = tiles[base === 'map' ? root.dataset.theme : base]; if (cur !== t) { cur && map.removeLayer(cur); (cur = t).addTo(map); } };
new MutationObserver(syncTiles).observe(root, { attributes: true, attributeFilter: ['data-theme'] });
syncTiles();
// overlays. shortcut: Transit shows rail lines only and there is no free live-traffic source, so no Traffic layer.
const OVER = { transit: ['https://{s}.tiles.openrailwaymap.org/standard/{z}/{x}/{y}.png', 'Rail &copy; OpenRailwayMap'], bike: ['https://tile.waymarkedtrails.org/cycling/{z}/{x}/{y}.png', 'Cycle routes &copy; Waymarked Trails'] };
const over = {};
const mark = () => $('#layer').classList.toggle('on', base !== 'map' || Object.values(over).some(l => map.hasLayer(l)));
$('#layer').onclick = e => { e.stopPropagation(); $('#layers').hidden = !$('#layers').hidden; };
document.addEventListener('click', e => { if (!e.target.closest('#layers')) $('#layers').hidden = true; });
$$('#layers [data-b]').forEach(b => b.onclick = () => { base = b.dataset.b; syncTiles(); $$('#layers [data-b]').forEach(x => x.classList.toggle('on', x === b)); mark(); });
$$('#layers [data-o]').forEach(b => b.onclick = () => {
  const k = b.dataset.o, l = over[k] ||= L.tileLayer(OVER[k][0], { attribution: OVER[k][1], maxZoom: 19, zIndex: 10 });
  map.hasLayer(l) ? map.removeLayer(l) : l.addTo(map); b.classList.toggle('on', map.hasLayer(l)); mark(); });
$('#zin').onclick = () => map.zoomIn();
$('#zout').onclick = () => map.zoomOut();

// ---- helpers
const toast = m => { const t = Object.assign(document.createElement('div'), { className: 'toast', textContent: m }); document.body.append(t); setTimeout(() => t.remove(), 3500); };
const get = async (u) => { const r = await fetch(u); if (!r.ok) throw new Error(r.status); return r.json(); };
const adapt = f => ({ name: f.text, display_name: f.place_name, lat: f.center[1], lon: f.center[0], boundingbox: f.bbox && [f.bbox[1], f.bbox[3], f.bbox[0], f.bbox[2]] });
const photon = f => { const p = f.properties, [lon, lat] = f.geometry.coordinates, x = p.extent;
  return { name: p.name || p.street || p.city, display_name: [p.name, p.street, p.district, p.city, p.state, p.country].filter((v, i, r) => v && r.indexOf(v) === i).join(', '),
    lat, lon, boundingbox: x && x[0] !== x[2] ? [x[3], x[1], x[0], x[2]] : null }; };
// Photon (OSM data) knows shops/malls and is typo-tolerant; MapTiler covers streets/areas. shortcut: free public Photon, fair use only
const geocode = async q => { const [la, lo] = me || [map.getCenter().lat, map.getCenter().lng];
  const [fs, ph, mt] = await Promise.all([
    // business listings via our own server function (key stays on the server); empty if it is not set up
    get(`/api/places?q=${encodeURIComponent(q)}&lat=${la}&lon=${lo}`).then(d => d.map(p => ({ name: p.name, display_name: [p.name, p.address].filter(Boolean).join(', '), lat: p.lat, lon: p.lon }))).catch(() => []),
    get(`https://photon.komoot.io/api/?q=${encodeURIComponent(q)}&lat=${la}&lon=${lo}&limit=6&lang=en`).then(d => d.features.map(photon)).catch(() => []),
    get(`https://api.maptiler.com/geocoding/${encodeURIComponent(q)}.json?key=${KEY}&limit=4&proximity=${lo},${la}`).then(d => d.features.map(adapt)).catch(() => [])]);
  const seen = new Set(); // same place from two sources: keep the first (business listing > OSM > MapTiler)
  return [...fs, ...ph, ...mt].filter(p => { const k = nm(p).toLowerCase() + (+p.lat).toFixed(3) + (+p.lon).toFixed(3); return !seen.has(k) && seen.add(k); }); };
const reverse = async ([lat, lon]) => adapt((await get(`https://api.maptiler.com/geocoding/${lon},${lat}.json?key=${KEY}&limit=1`)).features[0]);
const nm = p => p.name || p.display_name.split(',')[0];
const place = p => ({ name: nm(p), addr: p.display_name, ll: [+p.lat, +p.lon], bb: p.boundingbox });

// ---- location
let me = null, meMark;
const setMe = ll => { me = ll; (meMark ||= L.marker(ll, { icon: L.divIcon({ className: '', html: '<div class="me"></div>', iconSize: [18, 18] }) }).addTo(map).bindTooltip('You are here')).setLatLng(ll); };
const locate = (fly = true) => new Promise((ok, no) => {
  if (!navigator.geolocation) return no(new Error('Location is not available'));
  navigator.geolocation.getCurrentPosition(pos => {
    me = [pos.coords.latitude, pos.coords.longitude];
    (meMark ||= L.marker(me, { icon: L.divIcon({ className: '', html: '<div class="me"></div>', iconSize: [18, 18] }), }).addTo(map).bindTooltip('You are here')).setLatLng(me);
    $('#locate').classList.add('on'); fly && (map.flyTo(me, 15), meMark.openTooltip(), setTimeout(() => meMark.closeTooltip(), 3000)); ok(me);
  }, () => no(new Error('Could not get your location')), { enableHighAccuracy: true, timeout: 10000 });
});
$('#locate').onclick = () => locate().catch(e => toast(e.message));


// ---- saved places + recents. Kept in this browser; when signed in with Deluxe Main they sync to the account.
const mem = {};
for (const k of ['saved', 'recents']) { try { mem[k] = JSON.parse(store.get('maps.' + k) || '[]'); } catch { mem[k] = []; } }
const sub = p => p.addr.split(', ').slice(p.addr.startsWith(p.name) ? 1 : 0).join(', ');
const pid = p => p.ll.map(n => n.toFixed(4)).join(',');
const slim = p => ({ name: p.name, addr: p.addr, ll: p.ll });
const persist = k => { store.set('maps.' + k, JSON.stringify(mem[k])); window.Deluxe?.user() && Deluxe.data.put(k, mem[k]).catch(() => { }); };
const isSaved = p => mem.saved.some(x => pid(x) === pid(p));
function addRecent(p) { mem.recents = [slim(p), ...mem.recents.filter(x => pid(x) !== pid(p))].slice(0, 15); persist('recents'); }
function toggleSave(p) { mem.saved = isSaved(p) ? mem.saved.filter(x => pid(x) !== pid(p)) : [slim(p), ...mem.saved]; persist('saved'); }
// signed in: merge what the account has with what this browser has, so nothing is lost either way
window.Deluxe?.ready.then(async u => { if (!u) return; for (const k of ['saved', 'recents']) { try {
  const remote = (await Deluxe.data.get(k)) || [], seen = new Set(mem[k].map(pid));
  mem[k] = [...mem[k], ...remote.filter(x => !seen.has(pid(x)))].slice(0, k === 'saved' ? 200 : 15); persist(k); } catch { } } if (listMode) home(listMode); });

let listMode = null; // 'saved' | 'recents' while that list is open
function home(tab = 'recents') {
  listMode = tab;
  const items = mem[tab], signedIn = window.Deluxe?.user();
  $('#list').innerHTML = `<div class="tabs"><button data-t="recents" class="${tab === 'recents' ? 'on' : ''}">${icon('clock')}Recents</button><button data-t="saved" class="${tab === 'saved' ? 'on' : ''}">${icon('star')}Saved</button></div>`;
  $$('#list .tabs button').forEach(b => b.onclick = () => home(b.dataset.t));
  if (!items.length) $('#list').insertAdjacentHTML('beforeend', `<div class="step">${tab === 'saved' ? 'No saved places yet. Open a place and tap Save.' : 'Places you open will show up here.'}</div>`);
  items.forEach(p => {
    const row = document.createElement('div'); row.className = 'row2';
    row.innerHTML = `<button class="item main">${icon(tab === 'saved' ? 'star' : 'clock')}<div><b>${esc(p.name)}</b><span>${esc(sub(p))}</span></div></button><button class="x" title="Remove" aria-label="Remove">${icon('close')}</button>`;
    row.firstChild.onclick = () => { $('#list').innerHTML = ''; listMode = null; show(p); };
    row.lastChild.onclick = () => { mem[tab] = mem[tab].filter(x => pid(x) !== pid(p)); persist(tab); home(tab); };
    $('#list').append(row);
  });
  if (tab === 'saved' && !signedIn) $('#list').insertAdjacentHTML('beforeend', '<div class="step note">Sign in with Deluxe Main (top right) to keep saved places on all your devices.</div>');
}
$('#q').onfocus = () => { if (!$('#q').value.trim() && $('#dir').hidden) home(listMode || 'recents'); };

// ---- place + card
let pin, dest = null;
const pinIcon = L.divIcon({ className: '', html: '<div class="pin"></div>', iconSize: [30, 30], iconAnchor: [4, 32] });
function show(p) {
  dest = p; pin?.remove(); pin = L.marker(p.ll, { icon: pinIcon }).addTo(map); // re-added so the drop animation replays
  p.bb ? map.flyToBounds([[p.bb[0], p.bb[2]], [p.bb[1], p.bb[3]]], { maxZoom: 17 }) : map.flyTo(p.ll, Math.max(map.getZoom(), 16));
  $('#card').innerHTML = `<h2>${esc(p.name)}</h2><p>${esc(sub(p))}</p>
    <div class="btns"><button class="pill fill" id="cardDir">Directions</button><button class="pill" id="cardSave"></button><button class="pill" id="cardX">Close</button></div>`;
  $('#card').hidden = false;
  addRecent(p);
  const paint = () => $('#cardSave').innerHTML = `${icon(isSaved(p) ? 'star' : 'star0')}${isSaved(p) ? 'Saved' : 'Save'}`;
  paint(); $('#cardSave').onclick = () => { toggleSave(p); paint(); };
  $('#cardDir').onclick = () => openDir(p);
  $('#cardX').onclick = clear;
}
function clear() { $('#card').hidden = true; pin && (pin.remove(), pin = null); dest = null; }
map.on('contextmenu', async e => {
  const ll = [e.latlng.lat, e.latlng.lng];
  show({ name: 'Dropped pin', addr: `${ll[0].toFixed(5)}, ${ll[1].toFixed(5)}`, ll });
  try { const r = await reverse(ll); if (dest?.ll === ll) show({ ...place(r), ll, bb: null }); } catch { }
});
map.on('click', () => { listMode = null; if ($('#dir').hidden) $('#list').innerHTML = ''; });

// ---- search
async function search(q) {
  try {
    const r = await geocode(q);
    $('#list').innerHTML = r.length ? '' : '<div class="step">No results found</div>';
    r.forEach(p => { const b = document.createElement('button'); b.className = 'item';
      b.innerHTML = `${icon('pin')}<div><b>${esc(nm(p))}</b><span>${esc(p.display_name)}</span></div>`;
      b.onclick = () => { $('#list').innerHTML = ''; show(place(p)); }; $('#list').append(b); });
  } catch { toast('Search failed, try again'); }
}
let t;
$('#q').oninput = e => { clearTimeout(t); const q = e.target.value.trim(); q.length > 2 ? t = setTimeout(() => search(q), 300) : q ? $('#list').innerHTML = '' : home(listMode || 'recents'); };
$('#search').onsubmit = e => { e.preventDefault(); clearTimeout(t); const q = $('#q').value.trim(); q && search(q); };

// ---- directions
let mode = 'car', fromP = null, toP = null, line, steps = [], routeR;
$('#dirBtn').onclick = () => openDir(dest);
$('#closeDir').onclick = () => { $('#dir').hidden = true; $('#list').innerHTML = ''; line && (line.remove(), line = null); };
$('#swap').onclick = () => { [fromP, toP] = [toP, fromP]; [$('#from').value, $('#to').value] = [$('#to').value, $('#from').value]; route(); };
$$('.modes [data-m]').forEach(b => b.onclick = () => { mode = b.dataset.m; $$('.modes [data-m]').forEach(x => x.classList.toggle('on', x === b)); route(); });
async function openDir(p) {
  $('#dir').hidden = false; $('#card').hidden = true;
  if (p) { toP = p; $('#to').value = p.name; }
  if (!fromP) { try { await locate(false); fromP = { name: 'Your location', ll: me }; $('#from').value = 'Your location'; } catch { $('#from').focus(); } }
  route();
}
for (const id of ['from', 'to']) $('#' + id).addEventListener('keydown', async e => {
  if (e.key !== 'Enter') return;
  const v = e.target.value.trim(); if (!v) return;
  try { const [r] = await geocode(v); if (!r) return toast('Place not found'); const p = place(r); e.target.value = p.name; id === 'from' ? fromP = p : toP = p; route(); }
  catch { toast('Search failed, try again'); }
});
const dur = s => { const m = Math.round(s / 60); return m < 60 ? `${m} min` : `${Math.floor(m / 60)} h ${m % 60} min`; };
const dist = m => m < 1000 ? `${Math.round(m)} m` : `${(m / 1000).toFixed(m < 10000 ? 1 : 0)} km`;
const say = s => { const { type, modifier } = s.maneuver, on = s.name ? ` onto ${s.name}` : '';
  if (type === 'depart') return `Head out${s.name ? ' on ' + s.name : ''}`;
  if (type === 'arrive') return 'Arrive at your destination';
  if (type === 'roundabout' || type === 'rotary') return `Take the roundabout${on}`;
  return !modifier || modifier === 'straight' ? `Continue${s.name ? ' on ' + s.name : ' straight'}` : `Turn ${modifier}${on}`; };
async function route() {
  if (!fromP || !toP) return;
  const c = [fromP, toP].map(p => `${p.ll[1]},${p.ll[0]}`).join(';');
  try {
    const d = await get(`https://routing.openstreetmap.de/routed-${mode}/route/v1/driving/${c}?overview=full&geometries=geojson&steps=true`);
    const r = d.routes?.[0]; if (!r) return toast('No route found');
    line && line.remove();
    const g = (style) => L.geoJSON(r.geometry, { style });
    line = L.featureGroup([g({ color: '#fff', weight: 11, opacity: .9, lineCap: 'round' }), g({ color: '#8b3df0', weight: 6, lineCap: 'round', className: 'route' })]).addTo(map);
    map.flyToBounds(line.getBounds(), { padding: [60, 60] });
    steps = r.legs[0].steps; routeR = r;
    $('#sum').innerHTML = `<div>${dur(r.duration)}<small>${dist(r.distance)}</small></div><button class="pill fill" id="start">Start</button>`;
    $('#start').onclick = startNav;
    $('#list').innerHTML = r.legs[0].steps.map(s => `<div class="step">${icon('turn')}<div style="flex:1">${esc(say(s))}</div><span>${dist(s.distance)}</span></div>`).join('');
  } catch { toast('Could not get directions'); }
}

locate().catch(() => { }); // show where you are on load; stays on the default view if denied

// ---- navigation: follows you and shows the next turn.
// shortcut: no re-route if you leave the route, tap Start again to re-plan; upgrade if people drive with it.
let watch, ni;
const turnDeg = { 'sharp left': -135, left: -90, 'slight left': -45, straight: 0, 'slight right': 45, right: 90, 'sharp right': 135, uturn: 180 };
function startNav() {
  if (!navigator.geolocation) return toast('Location is not available');
  ni = Math.min(1, steps.length - 1);
  $('#panel').hidden = true; $('#nav').hidden = false;
  watch = navigator.geolocation.watchPosition(onPos, () => { toast('Turn on location to start navigation'); endNav(); }, { enableHighAccuracy: true });
}
function onPos(pos) {
  setMe([pos.coords.latitude, pos.coords.longitude]); map.setView(me, 17);
  const s = steps[ni], [lo, la] = s.maneuver.location, d = map.distance(me, [la, lo]);
  if (d < 30 && ni < steps.length - 1) { ni++; return onPos(pos); }
  if (d < 30) { toast('You have arrived'); return endNav(); }
  const rest = steps.slice(ni).reduce((t, x) => [t[0] + x.distance, t[1] + x.duration], [d, d * routeR.duration / routeR.distance]);
  const m = s.maneuver, key = m.type === 'uturn' ? 'uturn' : m.modifier;
  $('#navNow').innerHTML = `<span class="turn" style="transform:rotate(${turnDeg[key] || 0}deg)">${icon('turn')}</span><div><b>${dist(d)}</b><span>${esc(say(s))}</span></div>`;
  $('#navEta').innerHTML = `<b>${new Date(Date.now() + rest[1] * 1000).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}</b>${dist(rest[0])} · ${dur(rest[1])}`;
}
function endNav() { navigator.geolocation.clearWatch(watch); $('#nav').hidden = true; $('#panel').hidden = false; }
$('#navEnd').onclick = endNav;
window.Deluxe && Deluxe.button($("#acct"), { background: "#7c3aed" }); // Sign in with Deluxe Main / account menu

// ---- place chips: nearby places from OpenStreetMap (Overpass), for the area you are looking at.
// shortcut: loads once per tap (move the map, tap again); public Overpass server, fair use.
const CATS = { Restaurants: ['amenity=restaurant', '#f97316', 'fork'], Hotels: ['tourism=hotel', '#ec4899', 'bed'], 'Things to do': ['tourism=attraction', '#14b8a6', 'cam'],
  Museums: ['tourism=museum', '#8b5cf6', 'museum'], Transit: ['railway=station', '#3b82f6', 'train'] };
const pois = L.layerGroup().addTo(map);
for (const [label, [, , ic]] of Object.entries(CATS)) {
  const b = document.createElement('button'); b.innerHTML = icon(ic) + label; $('#chips').append(b);
  b.onclick = async () => {
    const was = b.classList.contains('on');
    $$('#chips button').forEach(x => x.classList.remove('on')); pois.clearLayers();
    if (was) return;
    if (map.getZoom() < 13) map.setView(map.getCenter(), 14, { animate: false }); // Overpass needs a small area
    b.classList.add('on');
    const [tag, color] = CATS[label], [k, v] = tag.split('='), q = map.getBounds();
    const box = [q.getSouth(), q.getWest(), q.getNorth(), q.getEast()].join(',');
    try {
      const d = await get(`https://overpass-api.de/api/interpreter?data=${encodeURIComponent(`[out:json][timeout:15];nwr["${k}"="${v}"]["name"](${box});out center 60;`)}`);
      if (!d.elements.length) toast(`No ${label.toLowerCase()} found here`);
      d.elements.forEach(el => { const ll = [el.lat ?? el.center.lat, el.lon ?? el.center.lon], t = el.tags;
        L.marker(ll, { icon: L.divIcon({ className: '', html: `<div class="poi" style="background:${color}">${icon(ic)}</div>`, iconSize: [30, 30] }) })
          .on('click', e => { L.DomEvent.stopPropagation(e); show({ name: t.name, addr: [t.name, t['addr:street'], t['addr:city'], label].filter(Boolean).join(', '), ll, bb: null }); }).addTo(pois); });
    } catch { b.classList.remove('on'); toast('Could not load places, try again'); }
  };
}

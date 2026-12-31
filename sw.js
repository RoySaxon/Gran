// Granny v Hooligans: keeps the game's files on the phone, so nothing waits on the signal and it plays offline (Roy 25 Dec).
// files.json lists every file with its git id. A file is kept under that id and only once its bytes are checked against it,
// so a changed file is always fetched afresh and an old copy is never served. The page itself always comes from the network
// first, with the kept copy only when there is no signal. Kept files sit in the phone's storage, not its memory.
const LIST = 'files.json', BASE = new URL('./', self.location).pathname;
let list = null, warming = null, fresh = null;   // fresh: the list being fetched as the page loads, which every file request waits for
const rel = u => u.pathname.startsWith(BASE) ? decodeURIComponent(u.pathname.slice(BASE.length)) : null;
const keyOf = (p, h) => BASE + p + '?h=' + h;
async function getList(fresh){
  if (list && !fresh) return list;
  try {
    const r = await fetch(LIST + '?t=' + Date.now(), { cache: 'no-store' });
    if (r.ok){ list = await r.json(); (await caches.open('gvh-meta')).put(LIST, new Response(JSON.stringify(list))); return list; }
  } catch (_){}
  if (!list){ try { const r = await (await caches.open('gvh-meta')).match(LIST); if (r) list = await r.json(); } catch (_){} }
  return list || {};
}
// git's id for a file: SHA-1 of "blob <length>\0" and the bytes
async function gitId(buf){
  const head = new TextEncoder().encode('blob ' + buf.byteLength + '\0'), all = new Uint8Array(head.length + buf.byteLength);
  all.set(head); all.set(new Uint8Array(buf), head.length);
  return [...new Uint8Array(await crypto.subtle.digest('SHA-1', all))].map(b => b.toString(16).padStart(2, '0')).join('');
}
async function fetchKeep(url, p, h, c){
  const r = await fetch(url, { cache: 'reload' });
  if (!r.ok || r.status !== 200) return r;
  const buf = await r.arrayBuffer(), out = new Response(buf, { status: 200, headers: { 'Content-Type': r.headers.get('Content-Type') || '' } });
  if (await gitId(buf) === h) await c.put(keyOf(p, h), out.clone());   // only the right bytes are kept
  return out;
}
function ranged(r, range, size, type){
  return r.blob().then(b => {
    const n = b.size, m = /bytes=(\d*)-(\d*)/.exec(range) || [];
    let a = m[1] ? +m[1] : 0, z = m[2] ? +m[2] : n - 1;
    if (!m[1] && m[2]){ a = Math.max(0, n - +m[2]); z = n - 1; }
    z = Math.min(z, n - 1);
    if (a > z) return new Response(null, { status: 416, headers: { 'Content-Range': 'bytes */' + n } });
    return new Response(b.slice(a, z + 1), { status: 206, headers: { 'Content-Range': 'bytes ' + a + '-' + z + '/' + n, 'Content-Length': String(z - a + 1), 'Content-Type': r.headers.get('Content-Type') || type || '', 'Accept-Ranges': 'bytes' } });
  });
}
// Roy 26 Dec (intros and music slow to start): a file not kept yet goes straight to the page from the network, so a video or a
// track starts playing at once; it is checked and kept afterwards, in the background. Before, the page waited for the whole file
// to be fetched and checked first, which held up the intros' videos and the music
async function asset(req, p, ev){
  const h = (await (fresh || getList(false)))[p];
  if (!h) return fetch(req);   // not a listed file: straight through
  const c = await caches.open('gvh-files'), range = req.headers.get('range');
  const r = await c.match(keyOf(p, h));
  if (r) return range && r.status === 200 ? ranged(r, range) : r;
  // Roy 28 Dec (slow first start): a picture is kept from the very download that brings it to the page, instead of being fetched a
  // second time a few seconds later. Videos and music, which the phone asks for in pieces, are still kept afterwards
  if (!range && !/\.(mp4|mp3)$/i.test(p)){
    const n = await fetch(req);
    if (n.ok && n.status === 200 && ev){ const copy = n.clone(); ev.waitUntil(copy.arrayBuffer().then(async buf => { if (await gitId(buf) === h) await c.put(keyOf(p, h), new Response(buf, { status: 200, headers: { 'Content-Type': n.headers.get('Content-Type') || '' } })); }).catch(() => {})); }
    return n;
  }
  if (ev) ev.waitUntil(keepLater(p, h));
  return fetch(req);
}
const keeping = new Set();
async function keepLater(p, h){
  if (keeping.has(p)) return; keeping.add(p);
  try { await new Promise(ok => setTimeout(ok, 4000)); const c = await caches.open('gvh-files'); if (!(await c.match(keyOf(p, h)))) await fetchKeep(BASE + p.split('/').map(encodeURIComponent).join('/'), p, h, c); }
  catch (_){} finally { keeping.delete(p); }
}
async function page(req){
  const c = await caches.open('gvh-pages');
  // Roy 27 Dec (new foes invisible): the page asks for its pictures the moment it arrives, so the newest list is fetched first and
  // every file request waits for it. Before, a request could still go by the last list and get a kept copy of a sheet that had
  // since changed, which didn't match the new page
  fresh = getList(true).finally(() => { fresh = null; });
  try { const r = await fetch(req, { cache: 'no-cache' }); if (r.ok) c.put('index.html', r.clone()); await fresh; return r; }
  catch (e){ const r = await c.match('index.html'); if (r) return r; throw e; }
}
// fetch and keep every listed file not kept yet, two at a time, and drop copies of files that have since changed
function warm(){
  return warming || (warming = (async () => {
    const L = await getList(true), c = await caches.open('gvh-files'), want = new Map(Object.entries(L).map(([p, h]) => [keyOf(p, h), [p, h]]));
    const have = new Set();
    for (const k of await c.keys()){ const u = new URL(k.url), id = u.pathname + u.search; if (want.has(id)) have.add(id); else await c.delete(k); }
    const todo = [...want].filter(([k]) => !have.has(k));
    for (const [, [p, h]] of todo){   // one at a time, so the game's own fetches always come first
      if (keeping.has(p)) continue;
      await fetchKeep(BASE + p.split('/').map(encodeURIComponent).join('/'), p, h, c).catch(() => {}); }
  })().finally(() => { warming = null; }));
}
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('message', e => { if (e.data === 'warm') e.waitUntil(warm()); });
self.addEventListener('fetch', e => {
  const req = e.request; if (req.method !== 'GET') return;
  const u = new URL(req.url); if (u.origin !== location.origin) return;
  const p = rel(u); if (p === null || p === 'sw.js' || p === LIST) return;
  if (p === '' || p === 'index.html'){ e.respondWith(page(req)); return; }   // the game's own page (Roy 31 Dec: the comic is a page of its own, in comic/, and mustn't be kept in its place)
  if (req.mode === 'navigate') return;
  e.respondWith(asset(req, p, e));
});

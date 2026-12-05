// XMS Bingo - Service Worker (PWA) - V6
// Nyimpen aplikasi biar bisa dibuka cepat + offline, dan memenuhi syarat PWABuilder buat dibungkus ke toko aplikasi.
// File ini di-upload terpisah bareng file HTML-nya ke Netlify. Kalau hanya HTML saja yang di-upload, aplikasi tetap jalan (registrasi SW gagal ditangkap).
const CACHE = 'xms-bingo-v6';
const FILES = ['./','index.html','manifest.json'];
self.addEventListener('install', e => {
  // V6: BUG 2 - addAll gagal total kalau 1 file hilang (manifest.json tidak pernah di-upload). Pakai allSettled: file yang hilang dilewati, SW tetap terpasang.
  e.waitUntil(caches.open(CACHE).then(c => Promise.allSettled(FILES.map(f => c.add(f)))).then(()=>self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  const networkFirst = url.pathname.endsWith('/') || url.pathname.endsWith('index.html') || url.pathname.endsWith('.html');
  if(networkFirst){
    e.respondWith(fetch(e.request).then(r => { const copy=r.clone(); caches.open(CACHE).then(c=>c.put(e.request, copy)); return r; }).catch(()=>caches.match(e.request)));
  } else {
    e.respondWith(caches.match(e.request).then(hit => hit || fetch(e.request)));
  }
});

/* Lưu sẵn để học không cần mạng. Khi sửa nội dung, tăng số phiên bản dưới đây. */
const VERSION = 'khtn6-v5';
const FILES = ['./', 'index.html', 'css/style.css', 'js/app.js', 'js/art.js', 'js/art2.js', 'js/art3.js', 'js/art4.js', 'js/activities.js', 'exam/hk1.js', 'js/exam.js', 'lessons/catalog.js', 'lessons/bai07.js', 'lessons/bai08.js', 'lessons/bai12.js', 'lessons/bai13.js', 'lessons/bai14.js', 'lessons/bai15.js', 'lessons/bai22.js', 'lessons/bai23.js', 'lessons/bai25.js', 'lessons/bai26.js', 'lessons/bai27.js', 'lessons/bai40.js', 
  'img/bong.png', 'img/icon-180.png', 'img/icon-192.png', 'img/icon-512.png', 'manifest.webmanifest'];
self.addEventListener('install', e => { e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request).then(r => { const cp = r.clone(); caches.open(VERSION).then(c => c.put(e.request, cp)); return r; }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});

/* 전성진 부장 | 메르세데스-벤츠 — PWA service worker (최소 패스스루 · 캐시 없음)
   - install  : skipWaiting() 으로 새 SW 즉시 활성화
   - activate : clients.claim() 으로 열린 탭 즉시 제어
   - fetch    : GET 요청만 그대로 네트워크로 통과 (오프라인 캐시 없음)
*/
self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(fetch(event.request));
});

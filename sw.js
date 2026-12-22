/* Keep the portal and its meals online and fresh; only show a local message when a navigation fails. */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));
self.addEventListener('fetch', event => {
  const url = new URL(event.request.url);
  if (event.request.mode !== 'navigate' || url.origin !== self.location.origin) return;
  event.respondWith(fetch(event.request).catch(() => new Response(
    '<!doctype html><html lang="ko"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>혜인ON</title><body style="font:18px system-ui;background:#fff4f8;color:#43283d;padding:32px;text-align:center"><h1>혜인ON</h1><p>인터넷 연결을 확인해 주세요.</p><button onclick="location.reload()" style="padding:12px;font:inherit">다시 연결</button></body></html>',
    {status:503,headers:{'Content-Type':'text/html; charset=utf-8'}}
  )));
});

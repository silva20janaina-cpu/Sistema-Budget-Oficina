/* Budget Oficina: service worker mínimo para instalar como aplicativo.
   Não guarda nada em cache: sempre busca a versão mais nova na internet. */
self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.mode !== 'navigate') return;
  e.respondWith(fetch(e.request).catch(() => new Response(
    '<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' +
    '<title>Sem internet</title><body style="font-family:sans-serif;padding:32px;text-align:center;color:#0B2545">' +
    '<h2>Sem conexão com a internet</h2><p>Verifique o Wi-Fi ou os dados móveis e tente de novo.</p>' +
    '<button onclick="location.reload()" style="padding:12px 20px;font-size:16px;border-radius:8px;border:0;background:#F57C00;color:#0B2545;font-weight:bold">Tentar de novo</button></body>',
    {headers: {'Content-Type': 'text/html; charset=utf-8'}})));
});

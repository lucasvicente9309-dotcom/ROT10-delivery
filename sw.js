'use strict';

self.addEventListener('install', event => {
  event.waitUntil(self.skipWaiting());
});

self.addEventListener('activate', event => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', event => {
  const url = new URL(event.request.url);
  const scope = new URL(self.registration.scope);

  if (
    event.request.method !== 'GET' ||
    event.request.mode !== 'navigate' ||
    url.origin !== scope.origin ||
    (
      url.pathname !== scope.pathname &&
      url.pathname !== scope.pathname + 'index.html'
    )
  ) return;

  event.respondWith(
    fetch(event.request).catch(() =>
      new Response(
        '<html lang="pt-BR"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><body style="background:#101010;color:#eac26f;font-family:Arial;padding:30px"><h1>ROT10 Delivery</h1><h2>Sem conexão</h2><p>Conecte-se à internet para continuar.</p><a style="color:#eac26f" href="./">Tentar novamente</a></body></html>',
        {
          status: 503,
          headers: {
            'Content-Type': 'text/html; charset=utf-8',
            'Cache-Control': 'no-store'
          }
        }
      )
    )
  );
});

// ROT10 comercial: sempre buscar páginas atualizadas; nunca guardar pedidos ou dados pessoais.
'use strict';
self.addEventListener('install',event=>event.waitUntil(self.skipWaiting()));
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
self.addEventListener('fetch',event=>{
 if(event.request.method!=='GET'||event.request.mode!=='navigate')return;
 const url=new URL(event.request.url);
 if(url.origin!==self.location.origin)return;
 event.respondWith(fetch(event.request,{cache:'no-store'}).catch(()=>new Response(
  '<!doctype html><html lang="pt-BR"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>ROT10 — sem conexão</title><body style="background:#101010;color:#f7f4eb;font:16px system-ui;padding:25px"><h1 style="color:#eac26f">ROT10 Delivery</h1><p>Você está sem conexão. Conecte-se à internet e atualize a página antes de realizar um pedido.</p></body></html>',
  {status:503,headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'}}
 )));
});

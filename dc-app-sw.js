/* Designer Clau: online-first, no persistent cache of offers or customer data. */
self.addEventListener('install', event => event.waitUntil(self.skipWaiting()));
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));
self.addEventListener('fetch', event => {
  const r=event.request, u=new URL(r.url), scope=new URL(self.registration.scope);
  if(r.method!=='GET'||r.mode!=='navigate'||u.origin!==scope.origin||
      (u.pathname!==scope.pathname&&u.pathname!==scope.pathname+'index.html')) return;
  event.respondWith(fetch(r,{cache:'no-store'}).catch(()=>new Response(
    '<!doctype html><html lang="pt-BR"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Designer Clau</title><body style="font:18px system-ui;padding:24px;color:#50336e"><h1>Designer Clau</h1><p>Conecte-se à internet para consultar as ofertas atualizadas.</p><button onclick="location.reload()">Tentar novamente</button></body></html>',
    {status:503,headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'}})));
});

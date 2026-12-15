self.addEventListener('install',function(){self.skipWaiting()});
self.addEventListener('activate',function(e){e.waitUntil(self.clients.claim())});
self.addEventListener('fetch',function(e){if(e.request.mode==='navigate'){e.respondWith(fetch(e.request.url,{cache:'no-store',credentials:'same-origin'}).catch(function(){return new Response('<p style="font-family:sans-serif;padding:30px">Sei offline: riprova quando hai connessione.</p>',{headers:{'Content-Type':'text/html'}})}))}});

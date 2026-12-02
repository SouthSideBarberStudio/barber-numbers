const CACHE='barber-numbers-v10';
const ICON='./Icono%20de%20barber%C3%ADa%20y%20crecimiento%20financiero%20(1).png?v=10';
const SHELL=['./','./index.html','./manifest.webmanifest?v=10',ICON,'./icons/icon.svg','./ui-enhancements.js?v=10','./chart-tooltip.js?v=10'];
self.addEventListener('install',event=>event.waitUntil((async()=>{const cache=await caches.open(CACHE);await Promise.allSettled(SHELL.map(url=>cache.add(url)));await self.skipWaiting()})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{for(const key of await caches.keys())if(key.startsWith('barber-numbers-')&&key!==CACHE)await caches.delete(key);await self.clients.claim()})()));
self.addEventListener('fetch',event=>{const request=event.request;if(request.method!=='GET'||new URL(request.url).origin!==self.location.origin)return;event.respondWith((async()=>{const cache=await caches.open(CACHE);try{const response=await fetch(request);if(response.ok)cache.put(request,response.clone());return response}catch{const cached=await cache.match(request);if(cached)return cached;if(request.mode==='navigate')return cache.match('./index.html');throw new Error('Sin conexión')}})())});

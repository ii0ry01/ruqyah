var C='ruqyah-10',F=['./','index.html','manifest.json','icon-192.png','icon-512.png','apple-touch-icon.png'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(C).then(function(c){return c.addAll(F.map(function(u){return new Request(u,{cache:'reload'})}))}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(n){return n.indexOf('ruqyah-')===0&&n!==C}).map(function(n){return caches.delete(n)}))}).then(function(){return self.clients.claim()}))});
/* الشبكة أولاً ليصل التحديث فوراً، والنسخة المحفوظة عند انقطاع النت */
self.addEventListener('fetch',function(e){
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  e.respondWith(caches.open(C).then(function(c){
    var hit=function(){return c.match(e.request,{ignoreSearch:true})};
    var net=fetch(e.request.url,{cache:'no-cache'}).then(function(r){if(r.ok)c.put(e.request,r.clone());return r});
    var slow=new Promise(function(res){setTimeout(function(){hit().then(function(h){if(h)res(h)})},3500)});
    return Promise.race([net.catch(function(){return hit()}),slow]);
  }));
});
self.addEventListener('notificationclick',function(e){e.notification.close();e.waitUntil(self.clients.matchAll({type:'window'}).then(function(l){return l[0]?l[0].focus():self.clients.openWindow('./')}))});

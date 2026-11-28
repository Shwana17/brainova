var C="brainova-v4";
self.addEventListener("install",function(e){self.skipWaiting();e.waitUntil(caches.open(C).then(function(c){return c.addAll(["./","./index.html","./icon-192.png"])}).catch(function(){}))});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!==C&&x.indexOf("brainova-cfg")<0}).map(function(x){return caches.delete(x)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener("fetch",function(e){if(e.request.method!=="GET")return;
 var isPage=e.request.mode==="navigate"||e.request.destination==="document";
 if(isPage){
  e.respondWith(fetch(e.request).then(function(r){if(r&&r.ok)caches.open(C).then(function(c){c.put(e.request,r.clone())});return r}).catch(function(){return caches.open(C).then(function(c){return c.match(e.request,{ignoreSearch:true}).then(function(m){return m||c.match("./index.html")})})}));
  return
 }
 e.respondWith(caches.open(C).then(function(c){return c.match(e.request,{ignoreSearch:true}).then(function(m){
  var net=fetch(e.request).then(function(r){if(r&&r.ok)c.put(e.request,r.clone());return r}).catch(function(){return m||c.match("./index.html")});
  return m||net})}))});

self.addEventListener("message",function(e){var d=e.data||{};if(d.type==="cfg")e.waitUntil(caches.open("brainova-cfg").then(function(c){return c.put("cfg",new Response(JSON.stringify(d.cfg)))}))});
function remind(){return caches.open("brainova-cfg").then(function(c){return c.match("cfg")}).then(function(r){return r?r.json():{}}).then(function(g){return self.registration.showNotification(g.t||"BRAINOVA",{body:g.b||"دەتەوێ شتێ تازە فێر بی؟ 🧠",icon:"./icon-192.png",badge:"./icon-192.png",tag:"brainova-remind",renotify:true,data:{u:"./"}})})}
self.addEventListener("periodicsync",function(e){if(e.tag==="brainova-remind")e.waitUntil(remind())});
self.addEventListener("notificationclick",function(e){e.notification.close();e.waitUntil(self.clients.matchAll({type:"window",includeUncontrolled:true}).then(function(l){for(var i=0;i<l.length;i++){if("focus" in l[i])return l[i].focus()}return self.clients.openWindow("./")}))});

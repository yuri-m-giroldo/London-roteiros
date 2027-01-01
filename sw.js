var C='roteiro-app-16';
var F=['./','index.html','mapa.js','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'].concat(['pagar','catraca','painel','nome','onibus','ponto','stop','trem','escada','rua','plataforma'].map(function(k){return 'fotos/'+k+'.jpg'}),'abbey b456 ben beth bm boro bridge e_bs e_cc e_ec e_et e_fp e_fr e_kx e_lb e_ls e_oc e_rs e_sk e_ss e_th e_vic e_vr e_wl eye freud guard h22 horse hyde lb ng nhm oxf phone picc sci sky tate tb tower traf'.split(' ').map(function(k){return 'locais/'+k+'.webp'}),'abbeyr alb barb belf bl bps brick camden carn cdy china covent cutty cwr design emir fortnum globe gpark harrods heath iwm kew kp leaden leic liberty lmus ltm lv marble mill nmm p934 porto prim rah regent sea shard sher skd soane somer spit stam stj stp tateb vam wall wemb zoo'.split(' ').map(function(k){return 'pontos/'+k+'.webp'}));
self.addEventListener('install',function(e){e.waitUntil(caches.open(C).then(function(c){return c.addAll(F)}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x.indexOf('roteiro-app-')===0&&x!==C}).map(function(x){return caches.delete(x)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){var u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 var nav=e.request.mode==='navigate';
 e.respondWith(caches.open(C).then(function(c){
  function hit(){return c.match(nav?'index.html':e.request,{ignoreSearch:true})}
  if(/mapa\.js$|\/(fotos|locais|pontos)\//.test(u.pathname))return c.match(e.request,{ignoreSearch:true}).then(function(m){return m||fetch(e.request)});
  return new Promise(function(ok){var done=false,t=setTimeout(function(){hit().then(function(m){if(m&&!done){done=true;ok(m)}})},nav?2500:1200);
   fetch(e.request).then(function(r){clearTimeout(t);if(r.ok)c.put(nav?'index.html':e.request,r.clone());if(!done){done=true;ok(r)}},function(){clearTimeout(t);hit().then(function(m){if(!done){done=true;ok(m||Response.error())}})})})}))});

(()=>{
const C=Object.assign({carpetaProductos:'img/productos/',carpetaLogos:'img/logos/',carpetaAnuncios:'img/tendencia/',anuncios:[],oneSignalAppId:'be4c83ad-bd74-4fd8-ab1c-4a7934467afe'},window.CONFIG||{});
C.anuncios=C.bannersCatalogo||[1,2,3,4,5].map(n=>`tendencia ${n}.jpg`);
const FIN=new Date(C.tendenciaFin||'2027-12-31T23:59:59').getTime();
const $=s=>document.querySelector(s);
const $$=n=>'$'+n.toLocaleString('es-MX',{minimumFractionDigits:2,maximumFractionDigits:2});
const num=s=>parseFloat(String(s||'').replace(/[^0-9.]/g,''))||0;
const csv=t=>{const r=[];let f='',w=[],o=0;for(let i=0;i<t.length;i++){const c=t[i];if(o){if(c=='"'){if(t[i+1]=='"'){f+='"';i++}else o=0}else f+=c}else if(c=='"')o=1;else if(c==','){w.push(f);f=''}else if(c=='\n'){w.push(f);r.push(w);w=[];f=''}else if(c!='\r')f+=c}w.push(f);r.push(w);return r};
const load=async n=>{const r=await fetch(`https://docs.google.com/spreadsheets/d/${C.sheetId}/gviz/tq?tqx=out:csv&sheet=${encodeURIComponent(n)}`);const [h,...rows]=csv(await r.text());return rows.map(x=>Object.fromEntries(h.map((k,i)=>[k.trim(),(x[i]||'').trim()]))).filter(o=>Object.values(o).some(v=>v))};
const EJ=[[/ENERG|RB |VENOM/,'⚡'],[/AGUA|MINERAL|SELTZER|PUREZZA|SIFON/,'💧'],[/CLAMATO/,'🍅'],[/LIMON/,'🍋'],[/NARANJ|MANDARIN|CRUSH|TORONJ/,'🍊'],[/FRES/,'🍓'],[/MANZ/,'🍎'],[/PIÑ/,'🍍'],[/MANG/,'🥭'],[/ARAND|SANGRIA|DARKBERRY|FRUTOS/,'🍇'],[/COCO/,'🥥'],[/PEPINO/,'🥒'],[/DURAZNO/,'🍑'],[/CHERRY/,'🍒'],[/SNAPPLE/,'🍹'],[/SCHWEPPES|GINGER|TONICA|QUINA|MOCKTAIL/,'🍸']];
const ej=p=>{const t=p.Producto.toUpperCase();return (EJ.find(e=>e[0].test(t))||[0,'🥤'])[1]};
let P=[],L={},S={},cart={},marca='',A=1,ti=0,biz='',sugTimer=null;
const esc=s=>String(s||'').replace(/[&<>\"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','\"':'&quot;',"'":'&#39;'}[c]));
try{biz=localStorage.getItem('ruta5105_negocio')||''}catch(e){}
function fechaMiembro(iso){const d=new Date(iso);return d.toLocaleDateString('es-MX',{day:'2-digit',month:'short',year:'numeric'}).replace(/\./g,'').toUpperCase()}
let cliente={nombre:biz,direccion:'',desde:''};
try{const guardado=JSON.parse(localStorage.getItem('ruta5105_cliente_oro')||'null');if(guardado&&guardado.nombre){cliente={...cliente,...guardado,direccion:guardado.direccion||guardado.colonia||''};biz=cliente.nombre}}catch(e){}
function guardarCliente(){try{localStorage.setItem('ruta5105_cliente_oro',JSON.stringify(cliente));localStorage.setItem('ruta5105_negocio',cliente.nombre)}catch(e){}}
function welcome(){
 const w=document.createElement('div');w.id='welcome';
 w.innerHTML=[
 '<div class="welcome-card"><div class="welcome-loading"><div class="led-circles"><div class="led-unit led-blue"><svg viewBox="0 0 64 64"><circle class="led-track" cx="32" cy="32" r="26"/><circle class="led-progress led-p25" cx="32" cy="32" r="26" pathLength="100"/></svg><b>25%</b></div><div class="led-unit led-red"><svg viewBox="0 0 64 64"><circle class="led-track" cx="32" cy="32" r="26"/><circle class="led-progress led-p50" cx="32" cy="32" r="26" pathLength="100"/></svg><b>50%</b></div><div class="led-unit led-green"><svg viewBox="0 0 64 64"><circle class="led-track" cx="32" cy="32" r="26"/><circle class="led-progress led-p75" cx="32" cy="32" r="26" pathLength="100"/></svg><b>75%</b></div><div class="led-unit led-purple"><svg viewBox="0 0 64 64"><circle class="led-track" cx="32" cy="32" r="26"/><circle class="led-progress led-p100" cx="32" cy="32" r="26" pathLength="100"/></svg><b>100%</b></div></div><div class="led-finish"><div class="led-rainbow"></div><b>100%</b></div><h2>Cargando catálogo Peñafiel</h2><p>GRUPO PEÑAFIEL · RUTA 5105</p></div>',
 '<div class="welcome-form" hidden><div class="oro-brand"><img src="img/grupo%20penafiel.png" alt="Grupo Peñafiel"><span>PROGRAMA DE ATENCIÓN PREFERENTE</span></div>',
 '<h2>¡Te damos la bienvenida! 👋</h2><p>Para brindarte una mejor atención, indícanos el nombre y la dirección de tu negocio.</p>',
 '<label for="businessName">Nombre de tu negocio</label><input id="businessName" maxlength="60" autocomplete="organization" placeholder="Escribe el nombre de tu negocio" value="'+esc(cliente.nombre)+'">',
 '<label for="businessColonia">Dirección de tu negocio</label><input id="businessColonia" maxlength="120" autocomplete="street-address" placeholder="Calle, número y colonia" value="'+esc(cliente.direccion)+'">',
 '<button id="saveBusiness">CONTINUAR</button><small>Tus datos quedarán guardados en este dispositivo.</small></div>',
 '<div class="oro-result" hidden><div class="oro-card"><div class="oro-card-top"><img src="img/grupo%20penafiel.png" alt="Grupo Peñafiel"><span>CLIENTE ORO</span></div>',
 '<div class="oro-kicker">GRUPO PEÑAFIEL · CLIENTE PREFERENTE</div><div class="oro-name" id="oroName"></div><div class="oro-colonia" id="oroColonia"></div>',
 '<div class="oro-card-bottom"><div><small>MIEMBRO DESDE</small><b id="oroDate"></b></div><img src="img/volcan.png" alt=""></div></div>',
 '<h2>¡Ya eres Cliente Oro! ✨</h2><p>Gracias por formar parte de Grupo Peñafiel.</p><button id="enterCatalog">ENTRAR A MI CATÁLOGO</button></div></div>'
 ].join('');
 document.body.appendChild(w);
 const form=w.querySelector('.welcome-form'),loading=w.querySelector('.welcome-loading'),result=w.querySelector('.oro-result');
 const entrar=()=>{w.classList.add('out');setTimeout(()=>{w.remove();gr()},450)};
 const completo=!!(cliente.nombre&&cliente.direccion&&cliente.desde);
 if(completo){setTimeout(entrar,6000)}
 else{setTimeout(()=>{loading.hidden=true;form.hidden=false;w.querySelector('#businessName').focus()},6000)}
 w.addEventListener('click',e=>{
  if(e.target.id==='saveBusiness'){
   const nombre=w.querySelector('#businessName').value.trim(),direccion=w.querySelector('#businessColonia').value.trim();
   if(!nombre){w.querySelector('#businessName').focus();return}
   if(!direccion){w.querySelector('#businessColonia').focus();return}
   cliente={nombre,direccion,desde:cliente.desde||new Date().toISOString()};biz=nombre;guardarCliente();
   w.querySelector('#oroName').textContent=nombre;w.querySelector('#oroColonia').textContent=direccion;w.querySelector('#oroDate').textContent=fechaMiembro(cliente.desde);
   form.hidden=true;result.hidden=false;
  }
  if(e.target.id==='enterCatalog')entrar();
 });
 ['businessName','businessColonia'].forEach(id=>w.querySelector('#'+id).addEventListener('keydown',e=>{if(e.key==='Enter')w.querySelector('#saveBusiness').click()}));
}

// El registro y la tarjeta del cliente se gestionan en js/cliente.js.

const msn=a=>`<div class="mas">${a.map((p,i)=>card(p,i,a.length%2==1&&i==a.length-1)).join('')}</div>`;
const K={};
function paint(){document.querySelectorAll('.bs,.chip').forEach(s=>{const m=s.dataset.m;if(K[m]){s.style.setProperty('--c',K[m]);return}if(!L[m])return;const im=new Image();im.onload=()=>{try{const c=document.createElement('canvas');c.width=c.height=48;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(im,0,0,48,48);const d=x.getImageData(0,0,48,48).data,B=Array.from({length:36},()=>[0,0,0,0]);for(let i=0;i<d.length;i+=4){const r=d[i],g=d[i+1],b=d[i+2],a=d[i+3];if(a<100)continue;const mx=Math.max(r,g,b),mn=Math.min(r,g,b),delta=mx-mn,v=mx/255,sat=mx?delta/mx:0;if(sat<.24||v<.16||v>.96||delta<35)continue;let hue=0;if(delta){if(mx===r)hue=((g-b)/delta)%6;else if(mx===g)hue=(b-r)/delta+2;else hue=(r-g)/delta+4;hue=(hue*60+360)%360}const q=Math.floor(hue/10)%36,e=B[q];e[0]+=r;e[1]+=g;e[2]+=b;e[3]++}const t=B.sort((a,b)=>b[3]-a[3])[0];if(t&&t[3]){K[m]=[0,1,2].map(i=>Math.round(t[i]/t[3])).join(',');document.querySelectorAll('.bs,.chip').forEach(z=>{if(z.dataset.m===m)z.style.setProperty('--c',K[m])})}}catch(e){}};im.src=C.carpetaLogos+encodeURI(L[m])})}
const hd=m=>L[m]?`<div class="bh"><img src="${C.carpetaLogos+encodeURI(L[m])}" alt="${m}"><span>${S[m]||m}</span></div>`:`<h2>${m}</h2>`;
const tot=()=>Object.keys(cart).reduce((s,i)=>s+cart[i]*P[i].caja,0);
const cnt=()=>Object.values(cart).reduce((a,b)=>a+b,0);
const stp=(i,n)=>`<button data-d="${i}">−</button><b>${n} ${n>1?'cajas':'caja'}</b><button data-u="${i}">+</button>`;
const tc=T=>`<div class="tc" id="tc"><div class="th"><div class="trend-copy"><b><span class="em fire">🔥</span> Estos son productos que están haciendo tendencia</b><div class="deal"><span class="em wig">✨</span> Aprovecha su oferta</div><div class="counter-wrap"><span id="cd"></span></div></div><div class="tv"><div class="tk" id="tk">${T.concat(T[0]).map(p=>`<div class="ts"><img src="${C.carpetaProductos+encodeURI(p.Imagen)}" alt=""><span>${p.Producto}<br><small>${$$(p.caja)} por caja</small></span></div>`).join('')}</div></div></div>`;
const card=(p,k,w)=>{const n=cart[p.i];return `<div class="card${A?' an':''}${w===true?' wide':''}" style="--d:${Math.min(k||0,10)}">${p.tend?'<span class="tag">🔥 Tendencia</span>':''}<img class="f" src="${C.carpetaProductos+encodeURI(p.Imagen)}" loading="lazy" alt="" onerror="this.style.opacity=.15"><h3>${p.Producto}</h3><div class="pp"><div class="bx cj"><small>📦 Precio caja</small><b>${$$(p.caja)}</b></div>${p.pub?`<div class="bx pb"><small>🏪 Precio público</small><b>${$$(p.pub)}</b></div>`:''}</div><div class="sm">${p.Piezas_Caja} piezas · ${p.Presentacion}</div>${n?`<div class="st">${stp(p.i,n)}</div>`:`<button class="btn" data-a="${p.i}"><span class="bt">Agregar</span><i class="sp"></i></button>`}</div>`};
function draw(){
 const F=P.filter(p=>!marca||p.Marca==marca),T=marca?[]:F.filter(p=>p.tend);let h='';
 if(T.length)h+=`<section class="tend" id="tend"><h2>🔥 Productos tendencia</h2><div class="row">${T.map(card).join('')}</div></section>`;
 const g={};F.forEach(p=>(g[p.Marca]=g[p.Marca]||[]).push(p));
 for(const m in g)h+=`<section class="bs" data-m="${m}">${hd(m)}${msn(g[m])}</section>`;
 $('#main').innerHTML=h;paint();
 const n=cnt(),cb=$('#cb');cb.hidden=!n;cb.textContent=n;A=0;ti=0;
 if($('#ov').style.display=='flex')list();
}
function list(){const k=Object.keys(cart);if(!k.length){$('#sh').innerHTML=`<h2>🛒 Tu carrito está vacío${biz?`, ${esc(biz)}`:''}</h2><p class="sm">Agrega cajas y aparecerán aquí.</p>`;return}
 const S=P.filter(p=>p.tend&&!cart[p.i]);
 $('#sh').innerHTML=`<div class="cart-head"><h2>🛒 Tu pedido${biz?` · ${esc(biz)}`:''}</h2><button type="button" class="cart-close" id="closeCart" aria-label="Cerrar carrito">✕ <span>Cerrar</span></button></div>`+k.map(i=>`<div class="it"><span>${ej(P[i])} ${P[i].Producto}<br><small>${$$(P[i].caja)} por caja</small></span><div class="st" style="width:130px">${stp(i,cart[i])}</div></div>`).join('')+(S.length?`<h2 class="sug-title"><span class="em fire">🔥</span> ${biz?`Complementa tu pedido, ${esc(biz)}, con productos que están siendo tendencia`:'Complementa tu pedido con productos que están siendo tendencia'}</h2><div class="sug" id="sug">${S.map(card).join('')}</div>`:'')+`<p class="sm" style="margin:12px 0">⏳ ${biz?`Tu pedido para <b>${esc(biz)}</b> se confirma por WhatsApp.`:'El total de tu pedido se confirma por WhatsApp.'}</p><button class="btn" id="go">Enviar pedido por WhatsApp</button>`;
 if(sugTimer)clearInterval(sugTimer);const rail=$('#sug');if(rail&&S.length>1){sugTimer=setInterval(()=>{const step=(rail.querySelector('.card')?.getBoundingClientRect().width||rail.clientWidth)+10;const end=rail.scrollWidth-rail.clientWidth-4;if(rail.scrollLeft>=end)rail.scrollTo({left:0,behavior:'smooth'});else rail.scrollBy({left:step,behavior:'smooth'})},3000)}
}
const ov=x=>{$('#ov').style.display=x?'flex':'none'};
function rutaReacciones(b){const r=b.getBoundingClientRect(),emojis=['❤️','😂','🔥','👏','😍','👍','🎉','🥳','💙','✨'];for(let i=0;i<24;i++){const s=document.createElement('span');s.className='ruta-reaccion';s.textContent=emojis[Math.floor(Math.random()*emojis.length)];s.style.left=(r.left+r.width/2-12+(Math.random()*100-50))+'px';s.style.top=(r.top-8)+'px';s.style.setProperty('--rx',(Math.random()*130-65)+'px');s.style.setProperty('--dur',(1.7+Math.random()*1.5)+'s');s.style.setProperty('--delay',(Math.random()*.65)+'s');document.body.appendChild(s);setTimeout(()=>s.remove(),4200)}}
function boom(b){const r=b.getBoundingClientRect();for(let i=0;i<6;i++){const s=document.createElement('span');s.className='pa';s.textContent='🎉';s.style.left=r.left+r.width/2-10+'px';s.style.top=r.top+'px';s.style.setProperty('--x',(Math.random()*120-60)+'px');s.style.setProperty('--y',-(40+Math.random()*70)+'px');document.body.appendChild(s);setTimeout(()=>s.remove(),800)}}
function send(){
 const k=Object.keys(cart),f=new Date().toLocaleDateString('es-MX',{weekday:'long',day:'numeric',month:'long'});
 const m=`📦 *Pedido · Ruta 5105*\n🏪 *Negocio: ${biz||'Cliente'}*\n🗓️ ${f}\n\n${k.map(i=>`${ej(P[i])} ${cart[i]} ${cart[i]>1?'cajas':'caja'} · ${P[i].Producto}`).join('\n')}\n\n📦 *Total de cajas: ${cnt()}*\n\n⏳ En un momento se confirma el total de tu pedido.\n¡Gracias, ${biz||'por tu preferencia'}! 🙌`;
 const u=`https://wa.me/${C.whatsapp}?text=${encodeURIComponent(m)}`,o=$('#ok');
 o.innerHTML=`<span style="font-size:96px">✅</span><span>¡Pedido listo${biz?`, ${esc(biz)}`:''}!</span>`;o.style.display='flex';
 setTimeout(()=>{cart={};o.style.display='none';ov(0);draw();location.href=u},1800)}
document.addEventListener('click',e=>{
 if(e.target.id=='ov')return ov(0);
 if(e.target.closest('.ban,#tc')){const t=$('#tend');return t&&t.scrollIntoView({behavior:'smooth'})}
 const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(b.id=='cl'||b.id=='closeCart')return ov(0);if(b.id=='go')return send();if(d.n=='c'){try{list()}catch(e){$('#sh').innerHTML='<h2>🛒 Tu pedido</h2><p class="sm">No se pudo mostrar el carrito. Intenta de nuevo.</p>'}return ov(1)}if(d.n=='h')return scrollTo({top:0,behavior:'smooth'});if(d.n=='m')return rutaReacciones(b);if(d.n=='w')return void(location.href=`https://wa.me/${C.whatsapp}?text=${encodeURIComponent(`Hola, soy ${biz||'cliente'} y tengo una duda sobre el catálogo de la Ruta 5105.`)}`);if(d.n)return;
 if(d.m!=null){marca=d.m;A=1;document.querySelectorAll('.chip').forEach(c=>c.classList.toggle('on',c.dataset.m==marca));return draw()}
 if(d.a!=null){if(b.classList.contains('loading')||b.classList.contains('success'))return;b.classList.add('loading');setTimeout(()=>{b.classList.replace('loading','success');b.querySelector('.bt').textContent='✓ ¡Agregado!'},700);return void setTimeout(()=>{cart[d.a]=1;draw()},1400)}else if(d.u!=null){cart[d.u]++}else if(d.d!=null){if(--cart[d.d]<=0)delete cart[d.d]}else return;
 draw()});
Promise.all([load(C.hojaProductos||'Productos'),load(C.hojaMarcas||'Marcas')]).then(([p,m])=>{
 m.forEach(x=>{L[x.Marca]=L[x.Marca]||x.Logo;S[x.Marca]=S[x.Marca]||x.Eslogan});
 P=p.filter(x=>x.Producto&&num(x.Precio_Caja)>0&&!/^no$/i.test(x.Disponible||'')).map((x,i)=>({...x,i,caja:num(x.Precio_Caja),pub:num(x.Precio_Publico),tend:/^(s[ií]|x|1|true)$/i.test(x.Tendencia||'')}));
 const ms=[...new Set(P.map(x=>x.Marca))],one=`<button class="chip on" data-m="">Todas</button>`+ms.map(x=>`<button class="chip" data-m="${x}">${L[x]?`<img src="${C.carpetaLogos+encodeURI(L[x])}" alt="">`:''}${x}</button>`).join('');
 $('#chips').innerHTML=one+one;$('#trendSpot').innerHTML=P.some(x=>x.tend)&&FIN>Date.now()?tc(P.filter(x=>x.tend)):'';draw()}).catch(()=>{$('#main').innerHTML='<p class="sm" style="padding:24px">No se pudo cargar el catálogo. Revisa tu conexión e intenta de nuevo.</p>'});
const ch=$('#chips');let pos=0,pz=0,tm;
if(!matchMedia('(prefers-reduced-motion:reduce)').matches){(function go(){if(!pz){pos+=.5;const h=ch.scrollWidth/2;if(h&&pos>=h)pos-=h;ch.scrollLeft=pos}requestAnimationFrame(go)})()}
['touchstart','pointerdown','wheel'].forEach(e=>ch.addEventListener(e,()=>{pz=1;clearTimeout(tm);tm=setTimeout(()=>{pos=ch.scrollLeft;pz=0},3000)},{passive:true}));
setInterval(()=>{const k=$('#tk');if(!k)return;const n=k.children.length-1;ti++;k.style.transform=`translateY(-${ti*150}px)`;if(ti>=n)setTimeout(()=>{k.style.transition='none';k.style.transform='none';void k.offsetHeight;k.style.transition='';ti=0},650)},3000);
setInterval(()=>{const c=$('#cd');if(!c)return;const s=Math.floor((FIN-Date.now())/1e3);if(s<=0){const t=$('#tc');t&&t.remove();return}const p=n=>String(n).padStart(2,'0'),d=Math.floor(s/86400);c.innerHTML=`${d?`<i>${d}d</i>`:''}<i>${p(Math.floor(s%86400/3600))}</i>:<i>${p(Math.floor(s%3600/60))}</i>:<i>${p(s%60)}</i>`},1000);
const B=$('#ban');if(C.anuncios.length){B.innerHTML=C.anuncios.map(a=>`<img src="${C.carpetaAnuncios+encodeURI(a)}" alt="Producto tendencia" onerror="this.remove()">`).join('');setInterval(()=>{B.scrollLeft+B.clientWidth>=B.scrollWidth-5?B.scrollTo({left:0,behavior:'smooth'}):B.scrollBy({left:200,behavior:'smooth'})},4000)}else B.hidden=true;
const gr=()=>{const h=new Date().getHours(),[t,e,c]=h>=5&&h<12?['Buenos días','☀️','sun']:h>=12&&h<19?['Buenas tardes','🌤️','moon']:['Buenas noches','🌙','moon'];const nombre=window.CLIENTE?.nombre||biz;$('#hi').innerHTML=`<span class="em ${c}">${e}</span><b>¡${t}${nombre?`, ${esc(nombre)}`:''}!</b>`};window.saludar=gr;window.actualizarNombreCliente=n=>{biz=n||'';gr()};gr();setInterval(gr,60000);
const tk=()=>{$('#clk').textContent=new Date().toLocaleString('es-MX',{weekday:'long',day:'numeric',month:'long',hour:'2-digit',minute:'2-digit',second:'2-digit'})};tk();setInterval(tk,1000);
const bub=()=>{const b=$('#bub');b.innerHTML=`<img class="robotcito" src="img/robot%20red%20bull.webp" alt="Robotcito"><span>${biz?`¿Tienes alguna duda, ${esc(biz)}? Envíame un mensaje por WhatsApp 💬`:'¿Tienes alguna duda? Envíame un mensaje por WhatsApp 💬'}</span>`;b.hidden=false;$('#nav button[data-n="w"]').classList.add('wa-attention');setTimeout(()=>{b.hidden=true;$('#nav button[data-n="w"]').classList.remove('wa-attention')},7000)};
setInterval(bub,30000);
const base=location.pathname.replace(/[^/]*$/,'');
window.OneSignalDeferred=window.OneSignalDeferred||[];
const inst=$('#inst'),bell=$('#bell');
const yaInstalada=()=>matchMedia('(display-mode: standalone)').matches||matchMedia('(display-mode: fullscreen)').matches||navigator.standalone===true;
let oneSignalListo=false,oneSignalError='';
let oneSignalReady=new Promise((resolve,reject)=>{
 OneSignalDeferred.push(async O=>{
  try{
   await O.init({appId:C.oneSignalAppId,serviceWorkerPath:base+'OneSignalSDKWorker.js',serviceWorkerParam:{scope:base}});
   oneSignalListo=true;oneSignalError='';
   revisarAvisos(O);
   O.User.PushSubscription.addEventListener('change',()=>revisarAvisos(O));
   setTimeout(()=>revisarAvisos(O),1200);
   setTimeout(()=>revisarAvisos(O),3500);
   resolve(O);
  }catch(e){
   oneSignalError=String(e&&e.message||e);
   console.error('Error al iniciar OneSignal:',e);
   bell.hidden=false;bell.dataset.estado='error';
   reject(e);
  }
 });
});
oneSignalReady.catch(()=>{}); // Evita un rechazo sin manejar si OneSignal falla antes de tocar la campanita.
function revisarAvisos(O){
 if(!O||!O.User||!O.User.PushSubscription)return;
 const sub=O.User.PushSubscription;
 const activa=!!(sub.optedIn&&sub.id&&sub.token);
 bell.hidden=activa;
 bell.dataset.estado=activa?'suscrito':'pendiente';
}
const say=t=>{
 $('#sh').innerHTML='<h2>🔔 Avisos</h2><p class="sm" style="font-size:14px;line-height:1.6;margin-bottom:12px">'+t+'</p><button class="btn" id="cl">Entendido</button>';
 ov(1);
};
if(yaInstalada())inst.hidden=true;
bell.addEventListener('click',()=>{
 if(bell.dataset.procesando==='1')return;
 bell.dataset.procesando='1';
 say('Estamos conectando el servicio de notificaciones de Grupo Peñafiel. Espera un momento...');
 let terminado=false;
 const acabar=()=>{terminado=true;bell.dataset.procesando='0'};
 const limite=setTimeout(()=>{
  if(terminado)return;
  acabar();
  say('No se pudo establecer conexión con el servicio de avisos. Comprueba tu conexión, cierra este mensaje y vuelve a tocar la campanita.'+(oneSignalError?'<br><small>Detalle: '+oneSignalError+'</small>':''));
 },12000);
 (async()=>{
  try{
   if(!('Notification'in window))throw new Error('Este navegador no permite notificaciones web. Abre el catálogo en Chrome.');
   if(Notification.permission==='denied')throw new Error('Las notificaciones están bloqueadas para este sitio. En Chrome, entra a Configuración del sitio → Notificaciones y selecciona Permitir.');
   const O=await oneSignalReady;
   await O.Notifications.requestPermission();
   if(Notification.permission==='granted')await O.User.PushSubscription.optIn();
   await new Promise(resolve=>setTimeout(resolve,1000));
   revisarAvisos(O);
   clearTimeout(limite);acabar();
   if(O.User.PushSubscription.optedIn&&O.User.PushSubscription.id){
    say('✅ ¡Listo! Este dispositivo quedó registrado para recibir avisos de precios y promociones de Grupo Peñafiel.');
   }else if(Notification.permission!=='granted'){
    say('No se concedió el permiso para las notificaciones. Permítelas cuando el navegador te lo solicite y vuelve a intentarlo.');
   }else{
    say('El navegador concedió el permiso, pero OneSignal aún no confirma el registro del dispositivo. Inténtalo nuevamente en unos segundos.');
   }
  }catch(e){
   clearTimeout(limite);acabar();
   console.error('No se pudieron activar las notificaciones:',e);
   say('No se pudieron activar los avisos.<br><small>'+String(e&&e.message||e)+'</small>');
  }
 })();
});
let ip;addEventListener('beforeinstallprompt',e=>{e.preventDefault();ip=e;inst.hidden=yaInstalada()});
addEventListener('appinstalled',()=>{inst.hidden=true;ip=null});
inst.onclick=()=>{if(ip){ip.prompt();ip.userChoice.then(r=>{if(r.outcome==='accepted'){inst.hidden=true;ip=null}});return}$('#sh').innerHTML='<h2>🖥️ Añádeme a tu pantalla principal</h2><p class="sm" style="font-size:14px;line-height:1.6;margin-bottom:12px">1. Toca los <b>3 puntos ⋮</b> de tu navegador (en iPhone, el botón <b>Compartir</b>).<br>2. Elige <b>"Añadir a pantalla de inicio"</b>.<br>3. Toca <b>Añadir</b>. Así abrirás el catálogo con un toque.</p><button class="btn" id="cl">Entendido</button>';ov(1)};
})();
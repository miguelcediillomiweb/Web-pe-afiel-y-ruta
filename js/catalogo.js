(()=>{
const C=Object.assign({carpetaProductos:'img/productos/',carpetaLogos:'img/logos/',oneSignalAppId:'be4c83ad-bd74-4fd8-ab1c-4a7934467afe'},window.CONFIG||{});
const $=s=>document.querySelector(s),q=$('#q');
const emo=(c,a)=>`<img class="emo" src="https://fonts.gstatic.com/s/e/notoemoji/latest/${c}/512.webp" alt="${a}">`;
const $$=n=>'$'+n.toLocaleString('es-MX',{minimumFractionDigits:2,maximumFractionDigits:2});
const num=s=>parseFloat(String(s||'').replace(/[^0-9.]/g,''))||0;
const csv=t=>{const r=[];let f='',w=[],o=0;for(let i=0;i<t.length;i++){const c=t[i];if(o){if(c=='"'){if(t[i+1]=='"'){f+='"';i++}else o=0}else f+=c}else if(c=='"')o=1;else if(c==','){w.push(f);f=''}else if(c=='\n'){w.push(f);r.push(w);w=[];f=''}else if(c!='\r')f+=c}w.push(f);r.push(w);return r};
const load=async n=>{const r=await fetch(`https://docs.google.com/spreadsheets/d/${C.sheetId}/gviz/tq?tqx=out:csv&sheet=${encodeURIComponent(n)}`);const [h,...rows]=csv(await r.text());return rows.map(x=>Object.fromEntries(h.map((k,i)=>[k.trim(),(x[i]||'').trim()]))).filter(o=>Object.values(o).some(v=>v))};
let P=[],L={},cart={},marca='';
const tot=()=>Object.keys(cart).reduce((s,i)=>s+cart[i]*P[i].caja,0);
const cnt=()=>Object.values(cart).reduce((a,b)=>a+b,0);
const stp=(i,n)=>`<div class="st"><button data-d="${i}">−</button><b>${n} ${n>1?'cajas':'caja'}</b><button data-u="${i}">+</button></div>`;
const card=p=>{const n=cart[p.i];return `<div class="card">${p.tend?`<span class="tag">${emo('1f525','🔥')}Tendencia</span>`:''}<img class="f" src="${C.carpetaProductos+encodeURI(p.Imagen)}" loading="lazy" alt="" onerror="this.style.opacity=.15"><h3>${p.Producto}</h3><div class="pr">${emo('1f4e6','📦')}${$$(p.caja)}<small>/ caja</small></div><div class="sm">${p.Piezas_Caja} piezas · ${p.Presentacion}${p.pub?` · Público ${$$(p.pub)} c/u`:''}</div>${n?stp(p.i,n):`<button class="btn" data-a="${p.i}">Agregar</button>`}</div>`};
function draw(){
 const t=q.value.toLowerCase(),F=P.filter(p=>(!marca||p.Marca==marca)&&(!t||(p.Producto+p.Marca).toLowerCase().includes(t)));
 const T=!marca&&!t?F.filter(p=>p.tend):[];let h='';
 if(T.length)h+=`<section class="tend"><h2>${emo('1f525','🔥')} Productos tendencia</h2><div class="row">${T.map(card).join('')}</div></section>`;
 const g={};F.forEach(p=>(g[p.Marca]=g[p.Marca]||[]).push(p));
 for(const m in g)h+=`<h2>${m}</h2><div class="grid">${g[m].map(card).join('')}</div>`;
 $('#main').innerHTML=h||'<p class="sm" style="padding:24px">No encontramos productos con esa búsqueda.</p>';
 const b=$('#bar'),n=cnt();b.hidden=!n;b.innerHTML=`<span>${emo('1f6d2','🛒')} ${n} ${n>1?'cajas':'caja'}</span><span>${$$(tot())}</span>`;
 if($('#ov').classList.contains('on'))list();
}
function list(){const k=Object.keys(cart);if(!k.length)return ov(0);
 $('#sh').innerHTML=`<h2>${emo('1f6d2','🛒')} Tu pedido</h2>`+k.map(i=>`<div class="it"><span>${P[i].Producto}<br><b>${$$(cart[i]*P[i].caja)}</b></span><div class="st" style="width:130px">${stp(i,cart[i]).replace(/^<div class="st">|<\/div>$/g,'')}</div></div>`).join('')+`<p class="pr" style="margin:12px 0">Total ${$$(tot())}</p><button class="btn" id="go">Enviar pedido por WhatsApp</button>`}
const ov=x=>$('#ov').classList.toggle('on',!!x);
function boom(b){const r=b.getBoundingClientRect();for(let i=0;i<6;i++){const s=document.createElement('img');s.className='pa';s.src='https://fonts.gstatic.com/s/e/notoemoji/latest/1f389/512.webp';s.style.left=r.left+r.width/2-11+'px';s.style.top=r.top+'px';s.style.setProperty('--x',(Math.random()*120-60)+'px');s.style.setProperty('--y',-(40+Math.random()*70)+'px');document.body.appendChild(s);setTimeout(()=>s.remove(),800)}}
function send(){
 const m=`Hola, quiero hacer este pedido:\n${Object.keys(cart).map(i=>`• ${cart[i]} ${cart[i]>1?'cajas':'caja'} ${P[i].Producto} — ${$$(cart[i]*P[i].caja)}`).join('\n')}\n\nTotal: ${$$(tot())}`;
 const u=`https://wa.me/${C.whatsapp}?text=${encodeURIComponent(m)}`,o=$('#ok');
 o.innerHTML=`${emo('2705','✅')}<span>¡Pedido listo!</span>`;o.style.display='flex';
 setTimeout(()=>{cart={};o.style.display='none';ov(0);draw();location.href=u},1800)}
document.addEventListener('click',e=>{
 if(e.target.id=='ov')return ov(0);
 const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(b.id=='go')return send();if(b.id=='bar'){list();return ov(1)}
 if(d.m!=null){marca=d.m;document.querySelectorAll('.chip').forEach(c=>c.classList.toggle('on',c.dataset.m==marca));return draw()}
 if(d.a!=null){cart[d.a]=1;boom(b)}else if(d.u!=null){cart[d.u]++;boom(b)}else if(d.d!=null){if(--cart[d.d]<=0)delete cart[d.d]}else return;
 draw()});
q.oninput=draw;
Promise.all([load(C.hojaProductos||'Productos'),load(C.hojaMarcas||'Marcas')]).then(([p,m])=>{
 m.forEach(x=>{L[x.Marca]=L[x.Marca]||x.Logo});
 P=p.filter(x=>x.Producto&&num(x.Precio_Caja)>0&&!/^no$/i.test(x.Disponible||'')).map((x,i)=>({...x,i,caja:num(x.Precio_Caja),pub:num(x.Precio_Publico),tend:/^(s[ií]|x|1|true)$/i.test(x.Tendencia||'')}));
 const ms=[...new Set(P.map(x=>x.Marca))];
 $('#chips').innerHTML=`<button class="chip on" data-m="">Todas</button>`+ms.map(x=>`<button class="chip" data-m="${x}">${L[x]?`<img src="${C.carpetaLogos+encodeURI(L[x])}" alt="">`:''}${x}</button>`).join('');
 draw()}).catch(()=>{$('#main').innerHTML='<p class="sm" style="padding:24px">No se pudo cargar el catálogo. Revisa tu conexión e intenta de nuevo.</p>'});
const base=location.pathname.replace(/[^/]*$/,'');
window.OneSignalDeferred=window.OneSignalDeferred||[];
OneSignalDeferred.push(O=>O.init({appId:C.oneSignalAppId,serviceWorkerPath:base+'OneSignalSDKWorker.js',serviceWorkerParam:{scope:base}}));
$('#bell').onclick=()=>OneSignalDeferred.push(O=>O.Notifications.requestPermission());
let ip;addEventListener('beforeinstallprompt',e=>{e.preventDefault();ip=e;$('#inst').hidden=false});
$('#inst').onclick=()=>ip&&ip.prompt();
})();
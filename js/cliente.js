(()=>{
'use strict';
const $=s=>document.querySelector(s),C=window.CONFIG||{};
const st=document.createElement('style');
st.textContent=`
#reg{position:fixed;inset:0;z-index:1000;background:linear-gradient(160deg,#1a8fd6,#0e4f86);display:flex;align-items:center;justify-content:center;padding:18px;overflow:auto}
#reg .bx{background:#fff;border-radius:18px;padding:20px;width:100%;max-width:420px;box-shadow:0 10px 40px #0005}
#reg h2{margin:0 0 6px;font-size:22px;color:#153b58}
#reg p{margin:5px 0 12px;color:#667585;font-size:14px;line-height:1.5}
#reg input{width:100%;box-sizing:border-box;border:1.5px solid #dbe4ec;border-radius:10px;padding:12px;font:inherit;margin:0 0 10px}
#reg button{width:100%;border:0;border-radius:10px;padding:12px;font:inherit;font-weight:700;margin-top:8px;background:#1a8fd6;color:#fff}
#reg button.s{background:#e8f4fc;color:#0e6aa8}
#reg button.l{background:none;color:#667585;font-weight:500}
#reg .tarjeta-cliente{background:linear-gradient(135deg,#0e4f86,#1a8fd6 60%,#4cc3ff);color:#fff;border-radius:18px;padding:20px;box-shadow:0 10px 30px #0005;position:relative;overflow:hidden}
#reg .tarjeta-cliente:after{content:'';position:absolute;right:-40px;top:-40px;width:140px;height:140px;border-radius:50%;background:#ffffff1f}
#reg .encabezado-tarjeta{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:14px;position:relative;z-index:1}
#reg .encabezado-tarjeta h2{margin:0;font-size:18px;letter-spacing:1px;color:#fff}
#reg .estado{background:#16a34a;color:#fff;font-size:11px;font-weight:700;border-radius:20px;padding:4px 10px;white-space:nowrap}
#reg .datos-cliente{position:relative;z-index:1}
#reg .datos-cliente p{margin:0 0 8px;font-size:14px;line-height:1.35;color:#fff;text-align:left}
#reg .datos-cliente strong{opacity:.82;font-weight:600}
#reg .tarjeta-cliente+button{margin-top:14px;background:#fff;color:#0e4f86}
`;
document.head.appendChild(st);
const num=v=>{const n=parseFloat(String(v??'').replace(',','.'));return Number.isFinite(n)?n:NaN};
const ok=v=>/^(s[ií]|x|1|true)$/i.test(String(v||'').trim());
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').split(/\W+/).filter(w=>w.length>2);
const dist=(a,b,c,d)=>{const r=Math.PI/180,x=Math.sin((c-a)*r/2)**2+Math.cos(a*r)*Math.cos(c*r)*Math.sin((d-b)*r/2)**2;return 12742000*Math.asin(Math.sqrt(x))};
const csv=t=>{const out=[];let f='',row=[],q=false;for(let i=0;i<t.length;i++){const c=t[i];if(q){if(c==='"'&&t[i+1]==='"'){f+='"';i++}else if(c==='"')q=false;else f+=c}else if(c==='"')q=true;else if(c===','){row.push(f);f=''}else if(c==='\n'){row.push(f);out.push(row);row=[];f=''}else if(c!=='\r')f+=c}row.push(f);out.push(row);return out};
async function cargarClientes(){
 const url=`https://docs.google.com/spreadsheets/d/${C.sheetId}/gviz/tq?tqx=out:csv&gid=${C.gidClientes||591665051}`;
 const r=await fetch(url);if(!r.ok)throw new Error('No se pudo consultar la hoja de clientes.');
 const [h,...rows]=csv(await r.text());
 return rows.map(x=>Object.fromEntries(h.map((k,i)=>[String(k||'').trim(),String(x[i]||'').trim()])))
  .filter(o=>o.Cliente_ID||o.Nombre);
}
function buscar(r){
 let best=null,bs=-Infinity;const w=norm(r.nombre);
 (window.CLIENTES||[]).forEach(c=>{
  const la=num(c.Latitud),lo=num(c.Longitud);if(!Number.isFinite(la)||!Number.isFinite(lo))return;
  const d=dist(r.lat,r.lng,la,lo);if(d>50)return;
  const coincidencias=norm(c.Nombre).filter(x=>w.includes(x)).length;if(!coincidencias)return;
  const sc=coincidencias*100-d;if(sc>bs){bs=sc;best=c}
 });
 return best&&ok(best.Registro_web)&&{
  id:best.Cliente_ID,nombre:best.Nombre,dir:best['Dirección'],
  visita:best.Dias_visita,reparto:best.Dias_reparto,
  desde:best.Fecha_alta,zona:best.Zona_reparto
 };
}
function box(h){
 let o=$('#reg');if(!o){o=document.createElement('div');o.id='reg';document.body.appendChild(o)}
 o.innerHTML='<div class="bx">'+h+'</div>';return o;
}
function cerrar(){
 sessionStorage.setItem('ruta5105_visto','1');
 const o=$('#reg');if(o)o.remove();
}
const tarjeta=`<div class="tarjeta-cliente">
 <div class="encabezado-tarjeta"><h2>CLIENTE RUTA 5105</h2><span class="estado">CLIENTE REGISTRADO</span></div>
 <div class="datos-cliente">
  <p><strong>SAP:</strong> <span id="sap"></span></p>
  <p><strong>Nombre del cliente:</strong> <span id="nombre"></span></p>
  <p><strong>Días de visita:</strong> <span id="visita"></span></p>
  <p><strong>Días de entrega:</strong> <span id="entrega"></span></p>
  <p><strong>Ubicación:</strong> <span id="ubicacion"></span></p>
  <p><strong>Ruta de reparto:</strong> <span id="ruta"></span></p>
  <p id="pd"><strong>Cliente desde:</strong> <span id="desde"></span></p>
 </div></div><button id="entrarCatalogo">ENTRAR AL CATÁLOGO</button>`;
function mostrar(c){
 box(tarjeta);
 const f=(id,v)=>{const e=$('#'+id);if(e)e.textContent=v||'—'};
 f('sap',c.id);f('nombre',c.nombre);f('visita',c.visita);f('entrega',c.reparto);
 f('ubicacion',c.dir);f('ruta',c.zona);
 if(c.desde)f('desde',c.desde);else $('#pd')?.remove();
 $('#entrarCatalogo').onclick=cerrar;
}
function formulario(){
 const root=box(`<h2>¡Bienvenido! 👋</h2>
 <p>Registra tu negocio para que podamos identificar tu visita. Verificaremos tus datos antes de activar tu tarjeta de cliente.</p>
 <input id="rn" maxlength="100" autocomplete="organization" placeholder="Nombre de tu negocio">
 <input id="rd" maxlength="180" autocomplete="street-address" placeholder="Dirección: calle, número y colonia">
 <button class="s" id="ub">📍 Compartir ubicación</button>
 <p id="ue" aria-live="polite">La ubicación se usará únicamente para verificar tu negocio.</p>
 <button id="rs">Enviar registro por WhatsApp</button>
 <button class="l" id="om">Entrar sin registrarme</button>`);
 let pos=null;
 $('#ub').onclick=()=>{
  if(!navigator.geolocation){$('#ue').textContent='Tu navegador no permite obtener la ubicación.';return}
  $('#ue').textContent='Solicitando permiso de ubicación…';
  navigator.geolocation.getCurrentPosition(p=>{
   pos={lat:p.coords.latitude,lng:p.coords.longitude};
   $('#ue').textContent='✅ Ubicación recibida. Ya puedes enviar tu registro.';
   $('#ub').textContent='📍 Ubicación lista';
  },()=>{$('#ue').textContent='No se obtuvo la ubicación. Permite el acceso cuando Chrome lo solicite e inténtalo de nuevo.'},{enableHighAccuracy:true,timeout:15000,maximumAge:0});
 };
 $('#om').onclick=cerrar;
 $('#rs').onclick=()=>{
  const nombre=$('#rn').value.trim(),dir=$('#rd').value.trim();
  if(!nombre||!dir||!pos){$('#ue').textContent='Completa el nombre, la dirección y comparte tu ubicación.';return}
  const reg={nombre,dir,lat:pos.lat,lng:pos.lng,fecha:new Date().toISOString()};
  try{localStorage.setItem('reg',JSON.stringify(reg));localStorage.setItem('ruta5105_negocio',nombre)}catch(e){}
  const msg=`📝 *Registro de cliente nuevo · Ruta 5105*\n🏪 Negocio: ${nombre}\n📍 Dirección: ${dir}\n🗺️ Ubicación: https://maps.google.com/?q=${pos.lat},${pos.lng}\n🕐 ${new Date().toLocaleString('es-MX')}`;
  box('<h2>Registro enviado ⏳</h2><p>Tu información quedó pendiente de verificación. Cuando confirmemos tus datos, aparecerá aquí tu tarjeta de cliente.</p><button id="entrarCatalogo">ENTRAR AL CATÁLOGO</button>');
  $('#entrarCatalogo').onclick=cerrar;
  const wa=`https://wa.me/${C.whatsapp}?text=${encodeURIComponent(msg)}`;
  window.open(wa,'_blank','noopener');
 };
}
async function ini(){
 let reg=null;try{reg=JSON.parse(localStorage.getItem('reg')||'null')}catch(e){}
 if(!reg){if(!sessionStorage.getItem('ruta5105_visto'))formulario();return}
 let lista=[];
 try{lista=await cargarClientes();window.CLIENTES=lista}catch(e){console.warn('No se pudo cargar la lista de clientes:',e)}
 const c=buscar(reg);
 if(c){
  window.CLIENTE=c;
  try{localStorage.setItem('ruta5105_negocio',c.nombre)}catch(e){}
  window.actualizarNombreCliente?.(c.nombre);
  if(!sessionStorage.getItem('ruta5105_visto'))mostrar(c);
 }else if(!sessionStorage.getItem('ruta5105_visto')){
  box('<h2>Registro en revisión ⏳</h2><p>Gracias. Tus datos todavía no aparecen como cliente confirmado. El equipo de Ruta 5105 verificará tu registro.</p><button id="entrarCatalogo">ENTRAR AL CATÁLOGO</button>');
  $('#entrarCatalogo').onclick=cerrar;
 }
}
ini();
})();
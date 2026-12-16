(()=> {
'use strict';
const $=s=>document.querySelector(s),C=window.CONFIG||{};
const URL_REG=C.urlRegistro||'https://script.google.com/macros/s/AKfycbwibvYy_DqgEC3AGSCMcVi8_TD0_7KsBmaLW6UT0T602PHT-QMDHfuWRHX2vnQ02kDY/exec';
const GID_CLI=C.gidClientes||591665051,GID_CONF=C.gidConfirmar||1992807902;
const st=document.createElement('style');
st.textContent=`
#reg{position:fixed;inset:0;z-index:10000;background:linear-gradient(160deg,#1a8fd6,#0e4f86);display:flex;align-items:center;justify-content:center;padding:18px;overflow:auto}
#reg .bx{background:#fff;border-radius:18px;padding:22px;width:100%;max-width:420px;box-shadow:0 10px 40px #0005}
#reg h2{margin:0 0 6px;font-size:22px;color:#153b58}
#reg p{margin:5px 0 12px;color:#667585;font-size:14px;line-height:1.5}
#reg input{width:100%;box-sizing:border-box;border:1.5px solid #dbe4ec;border-radius:10px;padding:12px;font:inherit;margin:0 0 10px}
#reg button{width:100%;border:0;border-radius:10px;padding:13px;font:inherit;font-weight:700;margin-top:8px;background:#1a8fd6;color:#fff}
#reg button.s{background:#e8f4fc;color:#0e6aa8}
#reg button:disabled{opacity:.6}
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
const ok=v=>/^(s[ií]|x|1|true)$/i.test(String(v||'').trim());
const eq=(a,b)=>{a=String(a??'').trim();b=String(b??'').trim();return !!a&&(a===b||(!isNaN(a)&&!isNaN(b)&&Number(a)===Number(b)))};
const csv=t=>{const out=[];let f='',row=[],q=false;for(let i=0;i<t.length;i++){const c=t[i];if(q){if(c==='"'&&t[i+1]==='"'){f+='"';i++}else if(c==='"')q=false;else f+=c}else if(c==='"')q=true;else if(c===','){row.push(f);f=''}else if(c==='\\n'){row.push(f);out.push(row);row=[];f=''}else if(c!=='\\r')f+=c}row.push(f);out.push(row);return out};
async function leer(g){
 const r=await fetch(`https://docs.google.com/spreadsheets/d/${C.sheetId}/gviz/tq?tqx=out:csv&gid=${g}`,{cache:'no-store'});
 if(!r.ok)throw new Error('No se pudo consultar Google Sheets');
 const [h,...rows]=csv(await r.text());
 return rows.map(x=>Object.fromEntries(h.map((k,i)=>[String(k||'').trim(),String(x[i]||'').trim()])))
  .filter(o=>Object.values(o).some(Boolean));
}
let CLI=[],CONF=[],poll=null;
const registro=()=>{try{return JSON.parse(localStorage.getItem('reg')||'null')}catch(e){return null}};
function box(h){let o=$('#reg');if(!o){o=document.createElement('div');o.id='reg';document.body.appendChild(o)}o.innerHTML='<div class="bx">'+h+'</div>';return o}
function cerrar(){const o=$('#reg');if(o)o.remove()}
function tarjeta(c){
 box(`<div class="tarjeta-cliente"><div class="encabezado-tarjeta"><h2>CLIENTE RUTA 5105</h2><span class="estado">CLIENTE REGISTRADO</span></div><div class="datos-cliente">
 <p><strong>SAP:</strong> <span id="sap"></span></p><p><strong>Nombre del cliente:</strong> <span id="nombre"></span></p>
 <p><strong>Días de visita:</strong> <span id="visita"></span></p><p><strong>Días de entrega:</strong> <span id="entrega"></span></p>
 <p><strong>Ubicación:</strong> <span id="ubicacion"></span></p><p><strong>Ruta de reparto:</strong> <span id="ruta"></span></p>
 <p id="pd"><strong>Cliente desde:</strong> <span id="desde"></span></p></div></div><button id="entrar">ENTRAR AL CATÁLOGO</button>`);
 const f=(id,v)=>{const e=$('#'+id);if(e)e.textContent=v||'—'};
 f('sap',c.id);f('nombre',c.nombre);f('visita',c.visita);f('entrega',c.reparto);f('ubicacion',c.dir);f('ruta',c.zona);
 if(c.desde)f('desde',c.desde);else $('#pd')?.remove();
 $('#entrar').onclick=cerrar;
}
function pendiente(){
 box('<h2>Registro en revisión ⏳</h2><p>Tu negocio quedó registrado como <b>CLIENTE POR CONFIRMAR</b>. Estamos verificando tus datos. Cuando se asigne tu número SAP, aquí aparecerá tu tarjeta de cliente.</p><button id="entrar">CONTINUAR AL CATÁLOGO</button>');
 $('#entrar').onclick=cerrar;
}
function formulario(){
 box(`<h2>¡Bienvenido! 👋</h2><p>Para continuar, registra tu negocio. Revisaremos tus datos antes de activar tu tarjeta de cliente.</p>
 <input id="rn" maxlength="100" autocomplete="organization" placeholder="Nombre de tu negocio">
 <input id="rd" maxlength="180" autocomplete="street-address" placeholder="Dirección: calle, número y colonia">
 <button class="s" id="ub">📍 Obtener ubicación GPS</button><p id="ue" aria-live="polite">Al tocar el botón, tu teléfono solicitará permiso para compartir la ubicación.</p>
 <button id="rs">ENVIAR REGISTRO</button>`);
 let pos=null;
 $('#ub').onclick=()=>{
  if(!navigator.geolocation){$('#ue').textContent='Este navegador no permite obtener la ubicación.';return}
  $('#ub').disabled=true;$('#ue').textContent='Solicitando permiso de ubicación…';
  navigator.geolocation.getCurrentPosition(p=>{pos={lat:p.coords.latitude,lng:p.coords.longitude};$('#ue').textContent='✅ Ubicación obtenida correctamente.';$('#ub').textContent='📍 Ubicación lista';$('#ub').disabled=false},
   ()=>{$('#ue').textContent='No se obtuvo la ubicación. Activa el permiso de ubicación del navegador e inténtalo otra vez.';$('#ub').disabled=false},
   {enableHighAccuracy:true,timeout:20000,maximumAge:0});
 };
 $('#rs').onclick=async()=>{
  const negocio=$('#rn').value.trim(),direccion=$('#rd').value.trim();
  if(!negocio||!direccion||!pos){$('#ue').textContent='Completa el nombre, la dirección y obtén tu ubicación GPS.';return}
  const token=(crypto.randomUUID?crypto.randomUUID():Date.now()+'-'+Math.random()).replace(/[^a-z0-9-]/gi,'');
  const r={token,nombre:negocio,dir:direccion,lat:pos.lat,lng:pos.lng,fecha:new Date().toISOString()};
  const b=$('#rs');b.disabled=true;b.textContent='ENVIANDO…';
  try{
   // El endpoint existente recibe estos mismos campos; no se modifica el Apps Script actual.
   await fetch(URL_REG,{method:'POST',mode:'no-cors',body:new URLSearchParams({negocio,direccion,lat:String(pos.lat),lng:String(pos.lng),token,web:''})});
   localStorage.setItem('reg',JSON.stringify(r));
   pendiente();iniciarConsulta();
  }catch(e){b.disabled=false;b.textContent='ENVIAR REGISTRO';$('#ue').textContent='No se pudo enviar. Revisa tu conexión e inténtalo de nuevo.'}
 };
}
function buscarConfirmacion(){
 const r=registro();if(!r)return null;
 const f=CONF.find(x=>String(x.Token||x.token||'').trim()===r.token);
 if(!f||!ok(f.Activo||f.activo)||!(f.SAP||f.sap))return null;
 const sap=f.SAP||f.sap,c=CLI.find(x=>eq(x.Cliente_ID,sap));
 return {id:sap,nombre:c?.Nombre||f.Negocio||f.negocio||r.nombre,dir:c?.['Dirección']||f.Direccion||f.direccion||r.dir,
  visita:c?.Dias_visita,reparto:c?.Dias_reparto,desde:c?.Fecha_alta,zona:c?.Zona_reparto};
}
async function consultar(){
 try{[CLI,CONF]=await Promise.all([leer(GID_CLI),leer(GID_CONF)]);window.CLIENTES=CLI}
 catch(e){console.warn('No se pudo actualizar la confirmación del registro:',e);return}
 const c=buscarConfirmacion();
 if(c){window.CLIENTE=c;try{localStorage.setItem('ruta5105_negocio',c.nombre)}catch(e){}window.actualizarNombreCliente?.(c.nombre);if($('#reg'))tarjeta(c);if(poll){clearInterval(poll);poll=null}}
 else if(registro()&&$('#reg')&&$('#reg').textContent.includes('Registro en revisión'))pendiente();
}
function iniciarConsulta(){consultar();if(!poll)poll=setInterval(consultar,20000)}
async function iniciar(){
 const r=registro();
 if(!r){formulario();return}
 pendiente();await consultar();iniciarConsulta();
}
window.miTarjeta=()=>{const c=buscarConfirmacion();if(c)tarjeta(c);else if(registro())pendiente();else formulario()};
window.addEventListener('ruta5105:welcome-finished',iniciar,{once:true});
// Respaldo si el evento de bienvenida no se dispara por algún problema de carga.
setTimeout(()=>{if(!$('#welcome')&&!$('#reg'))iniciar()},7500);
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&registro())consultar()});
})();
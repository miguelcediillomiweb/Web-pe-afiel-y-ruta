(()=>{
'use strict';
const $=s=>document.querySelector(s),C=window.CONFIG||{};
const URL_REG=C.urlRegistro||'https://script.google.com/macros/s/AKfycbwibvYy_DqgEC3AGSCMcVi8_TD0_7KsBmaLW6UT0T602PHT-QMDHfuWRHX2vnQ02kDY/exec';
const GID_CLI=C.gidClientes||591665051,GID_CONF=C.gidConfirmar||1992807902;
const st=document.createElement('style');
st.textContent=`
#reg{position:fixed;inset:0;z-index:10000;background:linear-gradient(160deg,#1a8fd6,#0e4f86);display:flex;align-items:center;justify-content:center;padding:18px;overflow:auto}
#reg .bx{background:#fff;border-radius:18px;padding:20px;width:100%;max-width:420px;box-shadow:0 10px 40px #0005}
#reg h2{margin:0 0 4px;font-size:22px;color:#153b58}#reg p{margin:4px 0 12px;color:#667585;font-size:14px;line-height:1.45}
#reg input{width:100%;box-sizing:border-box;border:1.5px solid #dbe4ec;border-radius:10px;padding:12px;font:inherit;margin-bottom:10px}
#reg button{width:100%;border:0;border-radius:10px;padding:12px;font:inherit;font-weight:700;margin-top:8px;background:#1a8fd6;color:#fff}
#reg button.s{background:#e8f4fc;color:#0e6aa8}#reg button:disabled{opacity:.6}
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
const dist=(a,b,c,d)=>{const r=Math.PI/180,x=Math.sin((c-a)*r/2)**2+Math.cos(a*r)*Math.cos(c*r)*Math.sin((d-b)*r/2)**2;return 12742000*Math.asin(Math.sqrt(x))};
const csv=t=>{const out=[];let f='',row=[],q=false;for(let i=0;i<t.length;i++){const c=t[i];if(q){if(c==='"'&&t[i+1]==='"'){f+='"';i++}else if(c==='"')q=false;else f+=c}else if(c==='"')q=true;else if(c===','){row.push(f);f=''}else if(c==='\n'){row.push(f);out.push(row);row=[];f=''}else if(c!=='\r')f+=c}row.push(f);out.push(row);return out};
const ld=async g=>{const r=await fetch(`https://docs.google.com/spreadsheets/d/${C.sheetId}/gviz/tq?tqx=out:csv&gid=${g}`,{cache:'no-store'});if(!r.ok)throw Error('No se pudo consultar Google Sheets');const [h,...rows]=csv(await r.text());return rows.map(x=>Object.fromEntries(h.map((k,i)=>[String(k||'').trim(),String(x[i]||'').trim()]))).filter(o=>Object.values(o).some(Boolean))};
let CLI=[],CONF=[],poll=null;
const reg=()=>{try{return JSON.parse(localStorage.getItem('reg')||'null')}catch(e){return null}};
const box=h=>{let o=$('#reg');if(!o){o=document.createElement('div');o.id='reg';document.body.appendChild(o)}o.innerHTML='<div class="bx">'+h+'</div>';return o};
const cerrar=()=>{sessionStorage.setItem('vi','1');$('#reg')?.remove()};
function estado(){const r=reg();if(!r)return null;const f=CONF.find(x=>String(x.Token||'').trim()===r.token);if(f&&/^(no|n|0|false)$/i.test(String(f.Activo||'').trim()))return{off:1};if(f&&ok(f.Activo)&&f.SAP){const c=CLI.find(x=>eq(x.Cliente_ID,f.SAP));return{c:{id:f.SAP,nombre:c?.Nombre||f.Negocio||r.nombre,dir:c?.['Dirección']||f.Direccion||r.direccion,visita:c?.Dias_visita,reparto:c?.Dias_reparto,desde:c?.Fecha_alta,zona:c?.Zona_reparto}}}return{pend:1}}
const T=`<div class="tarjeta-cliente"><div class="encabezado-tarjeta"><h2>CLIENTE RUTA 5105</h2><span class="estado">CLIENTE REGISTRADO</span></div><div class="datos-cliente"><p><strong>SAP:</strong> <span id="sap"></span></p><p><strong>Nombre del cliente:</strong> <span id="nombre"></span></p><p><strong>Días de visita:</strong> <span id="visita"></span></p><p><strong>Días de entrega:</strong> <span id="entrega"></span></p><p><strong>Ubicación:</strong> <span id="ubicacion"></span></p><p><strong>Ruta de reparto:</strong> <span id="ruta"></span></p><p id="pd"><strong>Cliente desde:</strong> <span id="desde"></span></p></div></div><button id="en">Entrar al catálogo</button>`;
function mostrar(c){box(T);const f=(i,v)=>{const e=$('#'+i);if(e)e.textContent=v||'—'};f('sap',c.id);f('nombre',c.nombre);f('visita',c.visita);f('entrega',c.reparto);f('ubicacion',c.dir);f('ruta',c.zona);if(c.desde)f('desde',c.desde);else $('#pd')?.remove();$('#en').onclick=cerrar}
function pend(){const r=reg()||{};box('<h2>¡Hola, '+String(r.nombre||'bienvenido').replace(/[<>]/g,'')+'! 👋</h2><p>Estamos verificando tus datos ⏳. En cuanto tu registro sea confirmado y se asigne tu número SAP, aquí verás tu tarjeta de cliente.</p><button id="en">Entrar al catálogo</button>');$('#en').onclick=cerrar}
function baja(){box('<h2>Servicio no disponible</h2><p>Ya no te atendemos desde esta ruta. Tu nuevo asesor se pondrá en contacto contigo. ¡Gracias por tu preferencia! 🙏</p>')}
function form(){box(`<h2 style="color:#153b58">¡Bienvenido! 👋</h2><p>Para continuar, registra tu negocio. Verificaremos tus datos y después recibirás tu tarjeta de cliente.</p><div class="tarjeta-cliente"><div class="encabezado-tarjeta"><h2>CLIENTE RUTA 5105</h2><span class="estado" style="background:#f59e0b">REGISTRO NUEVO</span></div><div class="datos-cliente"><p><strong>Nombre de tu negocio:</strong></p><input id="rn" maxlength="100" placeholder="Ej. Abarrotes Lupita"><p><strong>Dirección de tu negocio:</strong></p><input id="rd" maxlength="180" placeholder="Calle, número y colonia"><p><strong>Ubicación GPS:</strong></p><button class="s" id="ub">📍 Compartir mi ubicación</button><p id="ue" style="margin:6px 0 0">Pulsa el botón para permitir el acceso a tu ubicación.</p><p><strong>SAP:</strong> se asigna al confirmar tu registro</p></div></div><button id="rs">Enviar mi registro</button>`);
let pos=null;
$('#ub').onclick=()=>{$('#ue').textContent='Buscando tu ubicación…';if(!navigator.geolocation)return void($('#ue').textContent='Tu navegador no permite ubicación.');navigator.geolocation.getCurrentPosition(p=>{const la=p.coords.latitude,lo=p.coords.longitude;if(p.coords.accuracy>150)return void($('#ue').textContent='La ubicación es poco precisa. Activa la ubicación precisa e intenta de nuevo.');const D=CLI.map(x=>dist(la,lo,parseFloat(String(x.Latitud||'').replace(',','.')),parseFloat(String(x.Longitud||'').replace(',','.')))).filter(Number.isFinite);if(D.length&&Math.min(...D)>15000)return void($('#ue').textContent='Tu ubicación está fuera de la zona de reparto. Verifica que estés en tu negocio.');pos={lat:la,lng:lo};$('#ue').textContent='✅ Ubicación lista';$('#ub').textContent='📍 Ubicación compartida'},()=>{$('#ue').textContent='No pudimos obtener tu ubicación. Activa el permiso e intenta de nuevo.'},{enableHighAccuracy:true,timeout:15000,maximumAge:0})};
$('#rs').onclick=async()=>{const n=$('#rn').value.trim(),direccion=$('#rd').value.trim();if(!n||!direccion||!pos)return void($('#ue').textContent='Escribe el nombre, la dirección y comparte tu ubicación GPS.');const tk=(crypto.randomUUID?crypto.randomUUID():Date.now()+''+Math.random()).replace(/[^a-z0-9]/gi,'');$('#rs').disabled=true;$('#rs').textContent='Enviando…';try{await fetch(URL_REG,{method:'POST',mode:'no-cors',body:new URLSearchParams({negocio:n,direccion,lat:pos.lat,lng:pos.lng,token:tk,web:''})});localStorage.setItem('reg',JSON.stringify({token:tk,nombre:n,direccion,lat:pos.lat,lng:pos.lng,fecha:new Date().toISOString()}));window.CLIENTE={nombre:n};window.saludar&&window.saludar();pend();iniciarConsulta()}catch(e){$('#rs').disabled=false;$('#rs').textContent='Enviar mi registro';$('#ue').textContent='No se pudo enviar. Revisa tu conexión e intenta de nuevo.'}}}
function nav(s){const b=document.querySelector('[data-n="t"]');if(!b)return;const l=b.querySelector('small');if(s&&s.c){l.textContent='Mi tarjeta';b.classList.add('on')}else{l.textContent=s&&s.pend?'Mi registro':'Mi tarjeta';b.classList.remove('on')}}
async function consultar(){try{[CLI,CONF]=await Promise.all([ld(GID_CLI),ld(GID_CONF)])}catch(e){console.warn('No se pudo consultar la confirmación:',e);return}const s=estado();nav(s);if(s?.off){if($('#reg'))baja();if(poll){clearInterval(poll);poll=null}return}if(s?.c){window.CLIENTE=s.c;window.saludar&&window.saludar();if($('#reg'))mostrar(s.c);if(poll){clearInterval(poll);poll=null}}else if(reg()&&$('#reg')&&$('#reg').textContent.includes('verificando'))pend()}
function iniciarConsulta(){consultar();if(!poll)poll=setInterval(consultar,20000)}
window.miTarjeta=()=>{const s=estado();if(s?.off)baja();else if(s?.c)mostrar(s.c);else if(s)pend();else form()};
let iniciado=false;function iniciar(){if(iniciado)return;iniciado=true;const s=estado();nav(s);if(s?.off)return baja();if(s?.c){window.CLIENTE=s.c;window.saludar&&window.saludar();if(!sessionStorage.getItem('vi'))mostrar(s.c)}else if(reg()){window.CLIENTE={nombre:reg().nombre};window.saludar&&window.saludar();if(!sessionStorage.getItem('vi'))pend();iniciarConsulta()}else form()}
window.addEventListener('ruta5105:welcome-finished',iniciar,{once:true});
setTimeout(()=>{if(!iniciado&&!$('#welcome'))iniciar()},8000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&reg())consultar()});
})();
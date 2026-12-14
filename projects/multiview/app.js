'use strict';
const V1_DEFAULTS = Object.freeze([
  {name:'TN · Todo Noticias',id:'cb12KmMMDJA'},
  {name:'A24',id:'ArKbAx1K-2U'},
  {name:'DW Español',id:'yZh3xsFqCt8'},
  {name:'France 24 Español',id:'zTv0hCakAhg'}
]);
const KEY = 'multiview.v2.channels';
const OLD_KEY = 'multiview.v1.channels';
const LAYOUT_KEY = 'multiview.v2.layout';
const $ = id => document.getElementById(id);
const VIDEO_ID = /^[A-Za-z0-9_-]{11}$/;
const ICON_OFF = '<svg viewBox="0 0 24 24"><path d="M11 5 6 9H3v6h3l5 4zM16 9l5 6m0-6-5 6"/></svg>';
const ICON_ON = '<svg viewBox="0 0 24 24"><path d="M11 5 6 9H3v6h3l5 4zM15 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14"/></svg>';
const watchUrl = id => 'https://www.youtube.com/watch?v='+id;
function parseVideoId(input) {
  const s = input.trim();
  if (VIDEO_ID.test(s)) return s;
  let u; try {u = new URL(s.includes('://') ? s : 'https://'+s);} catch {return null;}
  if (!['https:','http:'].includes(u.protocol) || u.username || u.password || u.port) return null;
  const host=u.hostname.toLowerCase(), parts=u.pathname.split('/').filter(Boolean);
  let id=null;
  if (host==='youtu.be' && parts.length===1) id=parts[0];
  if (['youtube.com','www.youtube.com','m.youtube.com','music.youtube.com','www.youtube-nocookie.com','youtube-nocookie.com'].includes(host)) {
    if (parts.length===1 && parts[0]==='watch') id=u.searchParams.get('v');
    if (parts.length===2 && ['live','embed','shorts'].includes(parts[0])) id=parts[1];
  }
  return typeof id==='string' && VIDEO_ID.test(id) ? id : null;
}
// Se leen los canales predefinidos desde el archivo editable, no desde el código.
async function readDefaults(){
  const response=await fetch('canales.json',{cache:'no-store'});
  if(!response.ok)throw new Error(`canales.json: HTTP ${response.status}`);
  const arr=await response.json();
  if(!Array.isArray(arr)||arr.length!==4)throw new Error('Debe haber exactamente cuatro canales.');
  return arr.map((ch,i)=>{
    const name=typeof ch?.nombre==='string'?ch.nombre.trim():'';
    const id=typeof ch?.url==='string'?parseVideoId(ch.url):null;
    if(!name||name.length>60||!id)throw new Error(`Canal ${i+1}: nombre o enlace inválido.`);
    return {name,id};
  });
}
const validChannels=arr=>Array.isArray(arr)&&arr.length===4&&arr.every(x=>x&&typeof x.name==='string'&&x.name.trim()&&x.name.length<=60&&typeof x.id==='string'&&VIDEO_ID.test(x.id));
const sameChannel=(a,b)=>a.name===b.name&&a.id===b.id;
async function start(){
  let DEFAULTS;
  try{DEFAULTS=await readDefaults();}
  catch(err){
    const msg=location.protocol==='file:'?'Abrí la aplicación con Live Server o desde un sitio HTTP/HTTPS.':'Revisá canales.json: deben existir cuatro entradas con nombre y enlace válido de YouTube. '+err.message;
    $('notice').textContent=msg;$('notice').hidden=false;
    $('save-status').textContent='No se cargó la configuración';
    document.querySelectorAll('.toolbar button').forEach(b=>b.disabled=true);
    return;
  }
  function loadChannels(){
    try{
      const raw=localStorage.getItem(KEY);
      if(raw!==null){
        const saved=JSON.parse(raw);
        if(validChannels(saved?.channels)&&validChannels(saved?.defaults)){
          // Un cambio de predefinido reemplaza únicamente esa posición.
          return DEFAULTS.map((ch,i)=>({...(sameChannel(ch,saved.defaults[i])?saved.channels[i]:ch)}));
        }
        $('save-status').textContent='Configuración inválida · predefinidos restaurados';
      }else{
        const old=JSON.parse(localStorage.getItem(OLD_KEY)||'null');
        if(validChannels(old))return DEFAULTS.map((ch,i)=>({...(sameChannel(ch,V1_DEFAULTS[i])?old[i]:ch)}));
      }
    }catch{ $('save-status').textContent='No se pudo leer el almacenamiento local'; }
    return DEFAULTS.map(x=>({...x}));
  }
  let channels=loadChannels(), focus=-1, editing=-1, apiReady=false, apiFailed=false, graceUntil=0;
  let layout='grid', primaryIndex=0;
  try{if(localStorage.getItem(LAYOUT_KEY)==='focus')layout='focus';}catch{}
  const slots=[];
  function save(){try{localStorage.setItem(KEY,JSON.stringify({defaults:DEFAULTS,channels}));$('save-status').textContent='Configuración guardada localmente';}catch{$('save-status').textContent='No se pudo guardar · cambios solo en esta sesión';}}
  // Registrar la nueva base al iniciar, para no volver a migrar la V1.
  save();
function setNotice(text){$('notice').textContent=text;$('notice').hidden=!text;}
function state(slot,label,kind='idle'){slot.el.dataset.state=kind;slot.el.querySelector('.state').textContent=label;}
function message(slot,text){slot.msg.textContent=text;slot.msg.hidden=!text;}
function refresh(){
  $('playing-count').textContent=`${slots.filter(s=>s.el.dataset.state==='playing').length} / 4 reproduciendo`;
  $('audio-summary').textContent=focus<0?'Audio: silenciado':'Audio: '+channels[focus].name;
  $('audio-summary').title=$('audio-summary').textContent;
  slots.forEach((s,i)=>{const active=focus===i; s.el.classList.toggle('active',active);s.audio.setAttribute('aria-pressed',String(active));s.audio.querySelector('.audio-icon').innerHTML=active?ICON_ON:ICON_OFF;s.audio.title=active?'Silenciar '+channels[i].name:'Escuchar '+channels[i].name;s.audio.setAttribute('aria-label',s.audio.title);s.audio.disabled=!s.ready;});
}
function applyLayout(){
  const focused=layout==='focus';
  $('grid').classList.toggle('focus-layout',focused);
  $('grid').setAttribute('aria-label',focused?'Canal principal y tres secundarios':'Cuatro reproductores de video');
  $('layout-tag').textContent=focused?'1 + 3':'2 × 2';
  $('layout-grid').setAttribute('aria-pressed',String(!focused));
  $('layout-focus').setAttribute('aria-pressed',String(focused));
  let column=0;
  slots.forEach((s,i)=>{
    const main=focused&&i===primaryIndex;
    s.el.classList.toggle('focus-main',main);
    s.el.style.setProperty('--secondary-column',String(main?1:++column));
    s.promote.hidden=!focused||main;
    s.promote.setAttribute('aria-label','Ver '+channels[i].name+' como canal principal');
  });
  // Nunca se mueven, reemplazan ni recrean los iframes al cambiar de distribución.
}
function changeLayout(mode){
  if(layout===mode)return;
  if(mode==='focus')primaryIndex=focus>=0?focus:0;
  layout=mode;applyLayout();$('grid').scrollLeft=0;
  try{localStorage.setItem(LAYOUT_KEY,layout);}catch{}
}
function promote(index){
  if(layout!=='focus'||index===primaryIndex)return;
  primaryIndex=index;applyLayout();
  if(slots[index].ready)selectAudio(index);else selectAudio(-1);
  $('grid').scrollLeft=0;
  if(slots[index].ready)slots[index].audio.focus({preventScroll:true});
  else $('layout-focus').focus({preventScroll:true});
}
function safe(fn){try{return fn();}catch{return undefined;}}
function selectAudio(index){
  if(index>=0&&!slots[index]?.ready)return;
  focus=index; graceUntil=Date.now()+1000;
  slots.forEach((s,i)=>{if(s.ready&&i!==focus)safe(()=>s.player.mute());});
  if(focus>=0)safe(()=>slots[focus].player.unMute());
  refresh();
}
function applyAudio(slot){if(!slot.ready)return;if(focus===slot.index)safe(()=>slot.player.unMute());else safe(()=>slot.player.mute());}
function updateIdentity(slot){const ch=channels[slot.index];slot.el.querySelector('.channel-name').textContent=ch.name;slot.el.querySelector('.channel-name').title=ch.name;slot.el.querySelector('.external').href=watchUrl(ch.id);slot.promote.setAttribute('aria-label','Ver '+ch.name+' como canal principal');}
function clearPlayer(slot){slot.generation++;slot.ready=false;if(slot.timer)clearTimeout(slot.timer);if(slot.player)safe(()=>slot.player.destroy());slot.player=null;slot.video.replaceChildren();if(focus===slot.index)selectAudio(-1);}
function placeholder(slot,text){const p=document.createElement('p');p.className='placeholder';p.textContent=text;slot.video.replaceChildren(p);}
function errorMessage(code){return ({2:'El identificador de video no es válido.',5:'YouTube no pudo reproducir este video en HTML5.',100:'Video no disponible, privado o eliminado. Probá un nuevo enlace.',101:'El propietario no permite reproducir este video fuera de YouTube.',150:'El propietario no permite reproducir este video fuera de YouTube.',153:'YouTube no recibió una referencia válida. Usá Live Server o un sitio HTTPS.'})[code]||`YouTube informó un error (${code}).`;}
function mount(slot){
  clearPlayer(slot);updateIdentity(slot);message(slot,'');
  if(!apiReady){state(slot,apiFailed?'API no disponible':'Esperando conexión…',apiFailed?'error':'idle');placeholder(slot,apiFailed?'Recargá la página para volver a intentar.':'Conectando con YouTube…');refresh();return;}
  const gen=slot.generation;
  const valid=()=>slot.generation===gen;
  const params=new URLSearchParams({enablejsapi:'1',origin:location.origin,autoplay:'0',controls:'1',playsinline:'1',rel:'0',mute:'1'});
  const frame=document.createElement('iframe');frame.id=`player-${slot.index}-${gen}`;frame.title='Reproductor de YouTube: '+channels[slot.index].name;frame.referrerPolicy='strict-origin-when-cross-origin';frame.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';frame.allowFullscreen=true;frame.src=`https://www.youtube.com/embed/${channels[slot.index].id}?${params}`;slot.video.append(frame);
  state(slot,'Cargando reproductor…');
  slot.timer=setTimeout(()=>{if(valid()&&!slot.ready){state(slot,'Sin respuesta','error');message(slot,'El reproductor no responde. Comprobá la conexión o presioná recargar.');refresh();}},18000);
  try{slot.player=new YT.Player(frame,{events:{
    onReady:e=>{if(!valid())return;clearTimeout(slot.timer);slot.player=e.target;slot.ready=true;applyAudio(slot);state(slot,'Listo · presioná Play');message(slot,'');refresh();},
    onStateChange:e=>{if(!valid())return;const labels={[-1]:['Listo · presioná Play','idle'],0:['Finalizado','idle'],1:['Reproduciendo','playing'],2:['En pausa','idle'],3:['Cargando video…','idle'],5:['Listo · presioná Play','idle']};const [label,kind]=labels[e.data]||['Preparando…','idle'];state(slot,label,kind);if(e.data===1){applyAudio(slot);message(slot,'');}refresh();},
    onError:e=>{if(!valid())return;clearTimeout(slot.timer);slot.ready=false;state(slot,'No disponible','error');message(slot,errorMessage(e.data)+' Podés editar el enlace o abrirlo en YouTube.');if(focus===slot.index)selectAudio(-1);refresh();}
  }});}catch{clearTimeout(slot.timer);state(slot,'No disponible','error');message(slot,'No se pudo crear el reproductor. Presioná recargar.');}
  refresh();
}
function openEditor(index){editing=index;$('editor-title').textContent=`Editar canal ${index+1}`;$('channel-name').value=channels[index].name;$('channel-url').value=watchUrl(channels[index].id);$('form-error').hidden=true;$('editor').showModal();$('channel-name').focus();}
for(let i=0;i<4;i++){
  const el=$('tile-template').content.firstElementChild.cloneNode(true);el.querySelector('.number').textContent=String(i+1).padStart(2,'0');$('grid').append(el);
  const slot={index:i,el,video:el.querySelector('.video'),msg:el.querySelector('.tile-message'),audio:el.querySelector('.audio'),promote:el.querySelector('.promote'),player:null,ready:false,generation:0,timer:null};slots.push(slot);
  updateIdentity(slot);placeholder(slot,'Conectando con YouTube…');slot.audio.addEventListener('click',()=>selectAudio(focus===i?-1:i));slot.promote.addEventListener('click',()=>promote(i));el.querySelector('.edit').addEventListener('click',()=>openEditor(i));el.querySelector('.reload').addEventListener('click',()=>mount(slot));
}
applyLayout();
$('layout-grid').addEventListener('click',()=>changeLayout('grid'));
$('layout-focus').addEventListener('click',()=>changeLayout('focus'));
$('mute-all').addEventListener('click',()=>selectAudio(-1));
$('cancel-edit').addEventListener('click',()=>$('editor').close());
$('reset-channel').addEventListener('click',()=>{if(editing<0)return;$('channel-name').value=DEFAULTS[editing].name;$('channel-url').value=watchUrl(DEFAULTS[editing].id);$('form-error').hidden=true;});
$('editor').addEventListener('close',()=>{editing=-1;});
$('edit-form').addEventListener('submit',e=>{e.preventDefault();if(editing<0)return;const name=$('channel-name').value.trim(),id=parseVideoId($('channel-url').value);if(!name||!id){$('form-error').textContent=!name?'Ingresá un nombre.':'Ingresá el enlace a un video o directo de YouTube válido, no al perfil del canal.';$('form-error').hidden=false;return;}const i=editing,old=channels[i];channels[i]={name,id};save();if(id!==old.id)mount(slots[i]);else{updateIdentity(slots[i]);const frame=slots[i].video.querySelector('iframe');if(frame)frame.title='Reproductor de YouTube: '+name;refresh();}$('editor').close();});
$('fullscreen').addEventListener('click',async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen();}catch{setNotice('No se pudo activar la pantalla completa. Podés usar F11 en un navegador de escritorio.');}});
if(!document.fullscreenEnabled){$('fullscreen').textContent='Pantalla completa (F11)';}
document.addEventListener('fullscreenchange',()=>{$('fullscreen').textContent=document.fullscreenElement?'Salir de pantalla completa':'Pantalla completa';});
// El control nativo de audio de YouTube también puede cambiar el foco.
// La API no expone un evento de volumen: comprobamos su estado periódicamente.
setInterval(()=>{if(!apiReady||Date.now()<graceUntil)return;const audible=slots.filter(s=>s.ready&&safe(()=>s.player.isMuted())===false).map(s=>s.index);const other=audible.filter(i=>i!==focus);if(other.length){selectAudio(other[0]);}else if(focus>=0&&slots[focus].ready&&safe(()=>slots[focus].player.isMuted())===true){selectAudio(-1);}},350);
refresh();
function failApi(text){if(apiReady)return;apiFailed=true;setNotice(text);slots.forEach(mount);}
if(!['http:','https:'].includes(location.protocol)){failApi('Abrí index.html con Live Server de VS Code o desde un sitio HTTP/HTTPS. YouTube necesita un origen válido; abrir el archivo con doble clic no es suficiente.');}
else{
  let apiTimer=setTimeout(()=>failApi('No se pudo conectar con la API de YouTube. Revisá internet, extensiones de bloqueo y recargá la página.'),18000);
  window.onYouTubeIframeAPIReady=()=>{clearTimeout(apiTimer);apiReady=true;apiFailed=false;setNotice('');slots.forEach(mount);};
  const script=document.createElement('script');script.src='https://www.youtube.com/iframe_api';script.async=true;script.onerror=()=>{clearTimeout(apiTimer);failApi('No se pudo cargar la API de YouTube. Revisá internet o bloqueadores y recargá la página.');};document.head.append(script);
}

}
start().catch(err=>{console.error(err);$('notice').textContent='No se pudo iniciar Multiview. Revisá la consola del navegador y recargá la página.';$('notice').hidden=false;});

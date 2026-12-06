import {transactExisting} from './event-transaction.js';
import {stateBadge,sportPhoto} from './presentation.js';
import { eventSport,individualSport,sportLabel,neededPositions,positionLabel } from './sports.js';
import { costLabel } from './currency.js';
import { resolveLocation,LOCATION_ERROR,radius } from './geo.js';
import { guardedOperation } from './operations.js';
import { eventId } from './security.js';
import { db,auth } from './firebase-config.js';
import { requireAuth,loginWithGoogle,showUser,assertSession } from './auth.js';
import { ref,get,runTransaction } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js';
import { htmlText as h,escapeHTML,displayText,photoAttr,mapsURL,validMatchId,validUid,OPTIONS,isRecord,fail } from './validation.js';
import { active,status,capacity,players,applicants,playerCount,owner,hasPlayer,hasApplicant,accepted,withdrawn,assertEvent,assertOwner,assertActive,assertJoin,assertApply,playerRecord,applicantRecord,joinEvent,withdrawEvent,decideApplicant,editEvent,changeSub } from './event-model.js';
import { eventForm,formError } from './event-form.js';
const params=new URLSearchParams(location.search),refMode=params.get('mode')==='refuerzo',matchId=params.get('id'),management=['participants','applicants'].includes(params.get('view'))?params.get('view'):null;
const byId=id=>document.getElementById(id),container=byId('match-container'),share=byId('btn-copy-link'),modal=byId('edit-modal'),form=byId('edit-match-form'),fields=eventForm(form,{isEdit:true});
let currentUser=null,currentProfile=null,matchData=null,stopMatch=null,revision=0;
const eventRef=()=>{return ref(db,`matches/${eventId(matchId)}`);};
function stop(){stopMatch=null;}
function eventURL(view=null){const q=new URLSearchParams({id:matchId});if(view)q.set('view',view);return `match.html?${q}`;}
if(management&&validMatchId(matchId))byId('btn-back').href=eventURL();
byId('nav-profile').addEventListener('click',e=>{e.preventDefault();if(!currentUser)loginWithGoogle();});
requireAuth((user,profile)=>{
  revision++;stop();matchData=null;currentUser=user;currentProfile=profile;share.classList.add('hidden');modal.classList.add('hidden');fields.reset();container.replaceChildren();showUser(user);
  if(!user){container.innerHTML='<div class="card" style="text-align:center;padding:30px"><h2>Iniciá sesión para ver el partido</h2><p class="muted">Seleccioná «Iniciar sesión» en la parte superior.</p></div>';window.ready();return;}
  listenMatch();
});
addEventListener('pagehide',stop);
addEventListener('tm-resume',()=>{if(currentUser&&!stopMatch)listenMatch();else window.ready();});
async function listenMatch(){
  stop();if(!validMatchId(matchId)){container.textContent='Enlace de evento no válido.';window.ready();return;}
  const token=window.busy('Cargando partido…'),ticket=revision;stopMatch=true;
  try{const snap=await get(eventRef());if(ticket!==revision||!currentUser)return;matchData=snap.val();paintMatch();window.ready(token);}
  catch{if(ticket===revision){stop();window.loadError('No se pudo cargar el evento.',()=>listenMatch(),token);}}
}
function paintMatch(){if(!isRecord(matchData)){share.classList.add('hidden');modal.classList.add('hidden');container.innerHTML='<div class="card">El evento ya no está disponible. <a href="index.html">Volver al inicio</a></div>';}else renderMatch();}
function avatar(p){return `<img src="${photoAttr(p?.photoURL)}" class="avatar" alt="" referrerpolicy="no-referrer">`;}
function playerRows(m,uid,manage=false){
 return Object.entries(players(m)).filter(([id,p])=>validUid(id)&&isRecord(p)).map(([id,p])=>`<div class="player-row"><div class="player-info">${avatar(p)}<div><strong>${h(p.name,30)}</strong><br><span class="muted">${individualSport(eventSport(m))?'Participante':`${h(positionLabel(p.position),30)} · ${h(p.role,20)}`}</span></div></div>${manage&&active(m)&&id!==uid?`<button class="btn btn-danger btn-kick" data-uid="${id}">Quitar</button>`:''}</div>`).join('');
}
function applicantRows(m,list){return list.map(([id,p])=>`<div class="player-row"><div class="player-info">${avatar(p)}<div><strong>${h(p.name,30)}</strong> <span class="muted">(${h(p.age,3)} años)</span><br><span class="muted">${individualSport(eventSport(m))?'':`${h(positionLabel(p.position),30)} · `}${h(p.skillLevel,30)}${p.preferredFoot?` · Pie: ${h(p.preferredFoot,20)}`:p.preferredHand?` · Mano: ${h(p.preferredHand,20)}`:''}</span></div></div>${active(m)?`<div class="event-actions"><button class="btn btn-primary btn-accept" data-uid="${id}" ${status(m)!=='abierto'?'disabled':''}>Aceptar</button><button class="btn btn-danger btn-reject" data-uid="${id}">Rechazar</button></div>`:''}</div>`).join('');}
function finishRender(html){container.innerHTML=html;const slot=container.querySelector('.share-slot');if(slot){slot.append(share);share.classList.remove('hidden');}else share.classList.add('hidden');for(const img of container.querySelectorAll('img.avatar'))img.addEventListener('error',()=>{if(!img.src.endsWith('/img/avatar.svg'))img.src='img/avatar.svg';},{once:true});bindEvents();}
function renderMatch(){
  const uid=currentUser?.uid,m=matchData;try{assertEvent(m);}catch{share.classList.add('hidden');modal.classList.add('hidden');container.textContent='Los datos del evento no están disponibles.';return;}
  const admin=owner(m,uid),confirmed=hasPlayer(m,uid),blocked=withdrawn(m,uid),pending=hasApplicant(m,uid),admitted=accepted(m,uid),state=status(m),isActive=active(m);
  if(management){
    share.classList.add('hidden');modal.classList.add('hidden');
    if(!admin){container.textContent='Solo el organizador puede acceder a esta pantalla.';return;}
    const list=Object.entries(applicants(m)).filter(([id,p])=>validUid(id)&&isRecord(p));
    const waiting=Object.entries(m.acceptedReferees||{}).filter(([id,v])=>validUid(id)&&v===true&&!hasPlayer(m,id)&&!withdrawn(m,id)).length;
    finishRender(`<div class="card event-management"><div class="event-card-heading"><h2>${management==='participants'?'Gestionar participantes':'Ver postulaciones'}</h2>${stateBadge(state)}</div><p class="muted">${h(m.title,40)}</p><h3 style="margin-top:16px">${management==='participants'?`Confirmados (${playerCount(m)}/${capacity(m)})`:`Postulaciones pendientes (${list.length})`}</h3>${management==='participants'?(playerRows(m,uid,true)||'<p class="muted">No hay participantes confirmados.</p>'):(applicantRows(m,list)||'<p class="muted">No hay postulaciones pendientes.</p>')}${management==='applicants'&&waiting?`<p class="muted">${waiting} refuerzo(s) aceptado(s) todavía sin asistencia confirmada. No se reservan plazas.</p>`:''}</div>`);return;
  }
  if(blocked&&!admin){share.classList.add('hidden');modal.classList.add('hidden');container.innerHTML='<div class="card">Ya no podés volver a participar en este evento. <a href="index.html">Volver al inicio</a></div>';return;}
  if(refMode&&!admin&&!confirmed&&!blocked&&!pending&&!admitted&&(m.lookingForSub!==true||state!=='abierto'||m.location?.verified!==true)){share.classList.add('hidden');container.textContent='Este evento ya no busca refuerzos.';return;}
  share.classList.toggle('hidden',!admin||!isActive);if(!admin||!isActive)modal.classList.add('hidden');
  const map=mapsURL(m.location?.mapsUrl),cap=capacity(m);
  const mapAction=map?`<a href="${escapeHTML(map)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-full">📍 Ver en Google Maps</a>`:`<p class="muted">Enlace no disponible.</p>`;
  let html=`<div class="card event-overview"><img class="event-photo" src="${sportPhoto(m)}" alt=""><div class="event-details"><div class="flex-between">${stateBadge(state)}<span class="muted">Org: ${h(m.adminName,30)}</span></div><div class="sport-label">${h(sportLabel(m),60)}</div><h1>${h(m.title,40)}</h1><p class="muted">📍 ${h(m.location?.name,50)}</p><div class="event-meta muted"><div>📅 ${h(m.date,10)} · ${h(m.time,5)} hs</div><div>${h(sportLabel(m),60)} · ${h(m.surface,30)}</div><div>🔥 ${h(m.intensity,30)} (${h(m.matchCategory,30)})</div><div>💵 ${h(costLabel(m.costPerPlayer,m.currency),50)}</div><div>👥 ${playerCount(m)}/${cap} confirmados</div></div>${m.notes?`<p class="muted">📝 ${h(m.notes,90)}</p>`:''}</div><div class="overview-actions">${mapAction}${admin?`${isActive?'<button class="btn btn-outline" id="btn-edit">Editar evento</button>':''}<button class="btn btn-danger" id="btn-delete-event">Eliminar evento</button>`:''}</div></div>`;
  if(admin&&isActive)html+='<section class="card event-share"><img class="icon" src="img/link.svg" alt=""><div class="share-copy"><h3>Compartir evento</h3><p class="muted">Invitá a otros deportistas a sumarse a tu evento.</p></div><div class="share-slot"></div></section>';
  html+=`<div class="card"><div class="event-card-heading"><h3>Confirmados (${playerCount(m)}/${cap})</h3>${admin?`<a class="btn btn-outline" href="${escapeHTML(eventURL('participants'))}">Gestionar participantes</a>`:''}</div>`;
  if(admin||!refMode||confirmed||admitted)html+=playerRows(m,uid)||'<p class="muted">No hay participantes confirmados.</p>';
  html+='</div>';
  if(admin){
    const list=Object.entries(applicants(m)).filter(([id,p])=>validUid(id)&&isRecord(p));
    const waiting=Object.entries(m.acceptedReferees||{}).filter(([id,v])=>validUid(id)&&v===true&&!hasPlayer(m,id)&&!withdrawn(m,id)).length;
    const enabled=m.lookingForSub===true&&state==='abierto';
    html+=`<section class="card reinforcement-panel ${enabled?'is-searching':''}"><img class="radar-icon" src="img/${enabled?'radar-active':'radar'}.svg" alt=""><div class="radar-content"><div class="event-card-heading"><div><h3>Buscar refuerzos</h3><p class="radar-status">${enabled?'Búsqueda activada':'Búsqueda desactivada'}</p></div>${isActive?`<button class="radar-switch" id="btn-sub" type="button" role="switch" aria-label="Búsqueda de refuerzos" aria-checked="${enabled}" title="${enabled?'Desactivar búsqueda':'Activar búsqueda'}" ${state!=='abierto'?'disabled':''}><span></span></button>`:''}</div>${isActive?`<div class="${individualSport(eventSport(m))?'':'grid-2'}"><div class="form-group ${individualSport(eventSport(m))?'hidden':''}"><label for="admin-needed-pos">Puesto buscado</label><select id="admin-needed-pos" ${enabled||state!=='abierto'?'disabled':''}>${neededPositions(eventSport(m)).map(p=>`<option value="${p}" ${m.neededPosition===p?'selected':''}>${positionLabel(p)}</option>`).join('')}</select></div><div class="form-group"><label for="sub-radius">${individualSport(eventSport(m))?'Radio desde el punto de encuentro':'Radio desde la cancha'}</label><select id="sub-radius" ${enabled||state!=='abierto'?'disabled':''}>${[5,10,15].map(r=>`<option value="${r}" ${m.searchRadius===r?'selected':''}>Hasta ${r} km</option>`).join('')}</select></div></div><p id="sub-error" class="location-inline-error" role="alert" hidden></p>`:''}<div class="application-summary ${list.length?'has-applicants':''}"><strong>${list.length} ${list.length===1?'postulación recibida':'postulaciones recibidas'}</strong><a class="btn btn-outline" href="${escapeHTML(eventURL('applicants'))}">Ver postulaciones</a></div>${waiting?`<p class="muted" style="margin-top:10px">${waiting} refuerzo(s) aceptado(s) sin asistencia confirmada.</p>`:''}</div></section>`;
  }
  if(blocked)html+='<div class="card muted">Ya no podés volver a participar en este evento.</div>';
  else if(confirmed&&isActive)html+='<button id="btn-withdraw" class="btn btn-danger btn-full">Cancelar mi asistencia</button>';
  else if(pending&&isActive)html+='<div class="card muted">Tu postulación está pendiente de aceptación.</div>';
  else if(state==='abierto'){
    if(!refMode||admin||admitted)html+='<button id="btn-confirm" class="btn btn-primary btn-full">Confirmar asistencia</button>';
    else if(m.lookingForSub===true)html+='<button id="btn-apply" class="btn btn-primary btn-full">Postularme como refuerzo</button>';
  }else if(!confirmed)html+='<div class="card muted">No hay plazas disponibles o el evento ya no está activo.</div>';
  finishRender(html);
}
// All administrative changes and removals are calculated against the latest event in a transaction.
// With unchanged V2 rules, normal participants cannot transact on the event or remove their player entry.
async function transact(uid,mutate){
  const r=eventRef();
  return transactExisting({read:()=>get(r),checkSession:()=>assertSession(uid),
    transaction:update=>runTransaction(r,update,{applyLocally:false}),mutate});
}
async function fresh(uid){await assertSession(uid);const snap=await get(eventRef());await assertSession(uid);return assertEvent(snap.val());}
function op(action,message,fn){if(window.isOperationRunning())return;const uid=currentUser?.uid;return guardedOperation(uid,action,message,async()=>{const result=await fn(uid);if(currentUser?.uid===uid&&auth.currentUser?.uid===uid){if(action==='delete')matchData=null;else if(isRecord(result))matchData=result;else {try{const snap=await get(eventRef());matchData=snap.val();}catch{container.textContent='Operación guardada. Volvé a abrir el evento para consultar su estado.';return result;}}if(currentUser?.uid===uid&&auth.currentUser?.uid===uid)paintMatch();}return result;});}
async function confirmAction(options){const uid=currentUser?.uid;if(window.isOperationRunning()||!uid)return false;const answer=await window.askConfirmation(options);return answer&&currentUser?.uid===uid&&auth.currentUser?.uid===uid&&!document.body.classList.contains('auth-pending');}
share.addEventListener('click',async()=>{
 const uid=currentUser?.uid;if(window.isOperationRunning()||document.body.classList.contains('auth-pending')||auth.currentUser?.uid!==uid||!owner(matchData,uid)||!active(matchData)||!validMatchId(matchId))return;
 const url=new URL('match.html',location.href);url.searchParams.set('id',matchId);
 try{await navigator.clipboard.writeText(url.href);share.textContent='Enlace copiado correctamente';setTimeout(()=>{share.textContent='Copiar enlace del evento';},2200);}catch{const field=document.createElement('input');field.value=url.href;field.readOnly=true;field.setAttribute('aria-label','Enlace del evento');field.style.width='100%';share.parentElement.querySelector('[aria-label="Enlace del evento"]')?.remove();share.after(field);field.focus();field.select();let copied=false;try{copied=document.execCommand('copy');}catch{}if(copied){field.remove();share.textContent='Enlace copiado correctamente';setTimeout(()=>{share.textContent='Copiar enlace del evento';},2200);}else{share.textContent='Copiá el enlace seleccionado';field.addEventListener('blur',()=>{field.remove();share.textContent='Copiar enlace del evento';},{once:true});}}
});
function bindEvents(){
  byId('btn-confirm')?.addEventListener('click',()=>op('confirm','Confirmando tu asistencia…',async uid=>{
    const m=await fresh(uid),user=await assertSession(uid);assertJoin(m,uid,refMode);const record=playerRecord(currentProfile,user,eventSport(m));
    if(owner(m,uid)){await transact(uid,data=>joinEvent(data,uid,record,refMode));return;}
    // Existing server permissions authorize only creation of the user's own player record.
    // A cross-user atomic capacity guarantee requires the next rules/backend stage.
    await assertSession(uid);const result=await runTransaction(ref(db,`matches/${matchId}/players/${uid}`),existing=>existing===null?record:undefined,{applyLocally:false});if(!result.committed)fail('Ya existe una confirmación. Verificá el estado del evento.');
  }));
  byId('btn-withdraw')?.addEventListener('click',async()=>{if(await confirmAction({title:'¿Querés cancelar tu asistencia?',message:'Si cancelás tu asistencia, liberarás tu plaza y no podrás volver a participar en este evento. Esta acción es irreversible.',accept:'Cancelar mi asistencia'}))op('withdraw','Cancelando tu asistencia…',async uid=>{try{return await transact(uid,m=>withdrawEvent(m,uid));}catch(e){if(/permission.denied|permission_denied/i.test(String(e?.code||'')+' '+String(e?.message||'')))fail('La cancelación todavía no está habilitada para tu cuenta. Tu asistencia sigue confirmada. Contactá al organizador.');throw e;}});});
  byId('btn-apply')?.addEventListener('click',()=>op('apply','Enviando tu solicitud…',async uid=>{const m=await fresh(uid),user=await assertSession(uid);assertApply(m,uid);if(m.location?.mapsUrl!==matchData?.location?.mapsUrl||m.location?.name!==matchData?.location?.name)fail('La ubicación del evento cambió. Volvé a buscar eventos.');const data=applicantRecord(currentProfile,user,Date.now(),eventSport(m));await assertSession(uid);const result=await runTransaction(ref(db,`matches/${matchId}/applicants/${uid}`),existing=>existing===null?data:undefined,{applyLocally:false});if(!result.committed)fail('Ya existe una postulación. Verificá el estado del evento.');}));
  byId('btn-sub')?.addEventListener('click',()=>{
    const m=matchData;if(!owner(m,currentUser?.uid)||status(m)!=='abierto')return;
    if(m.lookingForSub===true){op('edit','Guardando cambios…',uid=>transact(uid,x=>changeSub(x,uid,false,neededPositions(eventSport(x)).includes(x.neededPosition)?x.neededPosition:'Cualquiera')));return;}
    try{resolveLocation(m.location,m.location);}catch{const note=byId('sub-error');note.hidden=false;note.textContent=LOCATION_ERROR+' Editá la ubicación del evento.';return;}
    const settings={radius:radius(byId('sub-radius').value),mapsUrl:m.location?.mapsUrl,name:m.location?.name},position=individualSport(eventSport(m))?'Cualquiera':byId('admin-needed-pos').value;
    op('edit','Activando búsqueda…',uid=>transact(uid,x=>changeSub(x,uid,true,position,Date.now(),settings)));
  });
  for(const b of container.querySelectorAll('.btn-accept'))b.addEventListener('click',async()=>{if(management!=='applicants'||!owner(matchData,currentUser?.uid))return;const name=displayText(applicants(matchData)[b.dataset.uid]?.name,30,'este deportista');if(await confirmAction({title:`¿Aceptar a ${name}?`,message:'Podrá ingresar al evento y confirmar su asistencia si quedan plazas. No se reserva una plaza.',accept:'Aceptar postulación',positive:true}))op('accept','Aceptando postulante…',uid=>transact(uid,m=>decideApplicant(m,uid,b.dataset.uid,true)));});
  for(const b of container.querySelectorAll('.btn-reject'))b.addEventListener('click',async()=>{if(management!=='applicants'||!owner(matchData,currentUser?.uid))return;const name=displayText(applicants(matchData)[b.dataset.uid]?.name,30,'este deportista');if(await confirmAction({title:`¿Rechazar la postulación de ${name}?`,message:'La solicitud dejará de estar pendiente.',accept:'Rechazar postulación'}))op('reject','Rechazando solicitud…',uid=>transact(uid,m=>decideApplicant(m,uid,b.dataset.uid,false)));});
  for(const b of container.querySelectorAll('.btn-kick'))b.addEventListener('click',async()=>{if(management!=='participants'||!owner(matchData,currentUser?.uid))return;const name=displayText(players(matchData)[b.dataset.uid]?.name,30,'este integrante');if(await confirmAction({title:`¿Quitar a ${name}?`,message:'No podrá volver a participar en este evento. Esta acción es irreversible.',accept:'Quitar integrante'}))op('kick','Actualizando participantes…',uid=>transact(uid,m=>{assertOwner(m,uid);return withdrawEvent(m,uid,b.dataset.uid);}));});
  byId('btn-edit')?.addEventListener('click',()=>{if(window.isOperationRunning()||!owner(matchData,currentUser?.uid)||!active(matchData))return;if(modal.classList.contains('hidden'))fields.fill(matchData,capacity(matchData));modal.classList.remove('hidden');});
  byId('btn-delete-event')?.addEventListener('click',async()=>{if(!await confirmAction({title:'¿Eliminar definitivamente este evento?',message:'Esta acción es irreversible. Se eliminarán las confirmaciones de asistencia y las postulaciones recibidas. Recordá avisar a los participantes.',accept:'Eliminar evento'}))return;const result=await op('delete','Eliminando evento…',uid=>transact(uid,m=>{assertOwner(m,uid);return null;}));if(result?.ok)location.replace('index.html');});
}
byId('btn-close-edit').addEventListener('click',()=>{if(!window.isOperationRunning())modal.classList.add('hidden');});
form.addEventListener('submit',async e=>{
  e.preventDefault();if(window.isOperationRunning())return;
  try{fields.read();}catch(err){formError(form,err);return;}
  const result=await op('edit','Guardando cambios…',async uid=>{await assertSession(uid);const data=fields.read();return transact(uid,m=>editEvent(m,uid,data));});
  if(result?.ok){modal.classList.add('hidden');fields.reset();}
});

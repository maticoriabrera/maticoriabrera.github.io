import {stateBadge} from './presentation.js';
import {mountFaq} from './faq-content.js';
import { eventSport,individualSport,sportLabel,positionFor,positionLabel,practicedSports,SPORTS,fillOptions } from './sports.js';
import { costLabel, validCurrency } from './currency.js';
import { radius, distanceForSearch } from './geo.js';
import { guardedOperation, coordinated } from './operations.js';
import { generateEventRef, createOnly, assertActiveLimit } from './security.js';
import { db } from './firebase-config.js';
import { requireAuth, loginWithGoogle, showUser, assertSession } from './auth.js';
import { getCurrentPosition } from './geo.js';
import { htmlText as h, validMatchId, coordinates, fail, validateProfile, isRecord, displayText } from './validation.js';
import { active, status, playerCount, capacity, owner, accepted, withdrawn, hasPlayer, hasApplicant, playerRecord } from './event-model.js';
import { eventForm, formError } from './event-form.js';
import { ref, push, get, runTransaction } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js';
let currentUser=null, currentProfile=null, publicAnimated=false, stopMatches=null, summaries=[], feedRevision=0, searchResults=[], gpsRunning=false, sessionRevision=0, createAttempt=null, createPayload=null;
const byId=id=>document.getElementById(id);
const modal=byId('create-modal'),form=byId('create-match-form'),fields=eventForm(form);
const publicView=byId('public-view'),faq=byId('faqs');
byId('nav-profile').addEventListener('click',e=>{e.preventDefault();if(!currentUser)loginWithGoogle();});
mountFaq(faq);
const disciplines=publicView.querySelector('.disciplines');
if(disciplines){const icons=Object.values(SPORTS).map(s=>{const span=document.createElement('span');span.textContent=s.icon;span.title=s.label;span.setAttribute('aria-label',s.label);return span;});const caption=disciplines.querySelector('p');disciplines.replaceChildren(...icons,...(caption?[caption]:[]));}
function showFaq(){const open=location.hash==='#faqs';faq.classList.toggle('hidden',!currentUser||!open);if(open&&!currentUser){location.replace('faq.html');return;}if(open)requestAnimationFrame(()=>faq.scrollIntoView());}
addEventListener('hashchange',showFaq);
function stop(){feedRevision++;stopMatches=null;summaries=[];searchResults=[];}
requireAuth((user,profile)=>{
  sessionRevision++;stop();currentUser=user;currentProfile=profile;searchResults=[];createAttempt=null;createPayload=null;
  fields.reset();modal.classList.add('hidden');byId('matches-list').replaceChildren();byId('my-matches').replaceChildren();byId('btn-gps').textContent='Buscar eventos cercanos';byId('search-status').textContent='';byId('accepted-matches').replaceChildren();fillOptions(byId('filter-sport'),practicedSports(profile).map(s=>[s,SPORTS[s].label]),'Seleccioná un deporte');byId('search-radius').value='5';
  showUser(user);publicView.classList.toggle('hidden',!!user);byId('app-view').classList.toggle('hidden',!user);showFaq();
  if(!user&&location.hash==='#faqs')return;
  if(!user){
    // Set initial transition state before uncovering the page.
    if(!publicAnimated&&!location.hash&&!matchMedia('(prefers-reduced-motion: reduce)').matches){publicAnimated=true;document.body.classList.add('public-enter');window.ready();requestAnimationFrame(()=>requestAnimationFrame(()=>document.body.classList.add('public-enter-active')));setTimeout(()=>document.body.classList.remove('public-enter','public-enter-active'),3500);}else window.ready();
    return;
  }
  document.body.classList.remove('public-enter','public-enter-active');listenMatches();
});
addEventListener('pagehide',()=>{stop();clearSearch();});
addEventListener('tm-resume',()=>{if(currentUser&&!stopMatches)listenMatches();else window.ready();});
function project(id,m,uid){
 if(!validMatchId(id)||!isRecord(m)||!active(m))return null;
 const ownEvent=owner(m,uid),isAccepted=accepted(m,uid),confirmed=hasPlayer(m,uid),state=status(m);
 let c={lat:null,lng:null};try{c=coordinates(m.location);}catch{}
 return {id,title:displayText(m.title,40),date:m.date,time:m.time,status:m.status,state,ownEvent,isAccepted,confirmed,lookingForSub:m.lookingForSub===true,neededPosition:displayText(m.neededPosition,30,'Jugador'),sport:eventSport(m),format:m.format,surface:displayText(m.surface,30),intensity:displayText(m.intensity,30),cost:costLabel(m.costPerPlayer,m.currency),location:{name:displayText(m.location?.name,50),...c},count:playerCount(m),cap:capacity(m)};
}
async function listenMatches(){
 const revision=sessionRevision,ticket=++feedRevision,uid=currentUser?.uid;if(!uid)return;
 const token=window.busy('Cargando tus eventos…');stopMatches=true;
 try{const snapshot=await get(ref(db,'matches'));if(revision!==sessionRevision||ticket!==feedRevision||currentUser?.uid!==uid)return;
 const val=snapshot.val();summaries=[];
 if(isRecord(val))for(const [id,m] of Object.entries(val)){const item=project(id,m,uid);if(item&&(item.ownEvent||(item.isAccepted&&!withdrawn(m,uid))))summaries.push(item);}
 renderDashboard();window.ready(token);
 }catch{if(revision===sessionRevision&&ticket===feedRevision){stopMatches=null;window.loadError('No se pudieron cargar tus eventos.',()=>listenMatches(),token);}}
}
function renderDashboard(){
 const ownEvents=summaries.filter(m=>m.ownEvent&&active(m)).sort((a,b)=>`${a.date}T${a.time}`.localeCompare(`${b.date}T${b.time}`));
 byId('my-matches').innerHTML=ownEvents.length?ownEvents.map(m=>`<div class="card">${stateBadge(m.state)}<div class="sport-label">${h(sportLabel(m),60)}</div><h3>${h(m.title,40)}</h3><p class="muted">${h(m.date,10)} · ${h(m.time,5)} · ${h(m.location?.name,50)} · ${m.count}/${m.cap} confirmados</p><a class="btn btn-primary" href="match.html?id=${encodeURIComponent(m.id)}">Gestionar evento</a></div>`).join(''):'<div class="card muted">Todavía no tenés partidos o eventos activos.</div>';
 const list=summaries.filter(m=>!m.ownEvent&&m.isAccepted&&active(m));byId('accepted-matches').innerHTML=list.length?list.map(m=>`<div class="card"><div class="sport-label">${h(sportLabel(m),60)}</div><h3>${h(m.title,40)}</h3><p class="muted">${h(m.date,10)} · ${h(m.time,5)} · ${h(m.location?.name,50)}</p><a class="btn btn-primary" href="match.html?id=${encodeURIComponent(m.id)}&amp;mode=refuerzo">Ingresar al evento</a></div>`).join(''):'<div class="card muted">No tenés refuerzos aceptados.</div>';
}
function renderSearch(){
 byId('matches-list').innerHTML=searchResults.length?searchResults.map(m=>`<div class="card"><div class="flex-between" style="margin-bottom:8px"><div>${stateBadge(m.state)} <span class="badge badge-urgent">${individualSport(m.sport)?'⚡ Busca participantes':`⚡ Falta ${h(positionLabel(m.neededPosition),30,'Jugador')}`}</span></div><span class="badge badge-neutral">📍 A ${m.distanceKm.toFixed(1)} km aprox.</span></div><div class="sport-label">${h(sportLabel(m),60)}</div><h3>${h(m.title,40)}</h3><p class="muted">📅 ${h(m.date,10)} · ⏰ ${h(m.time,5)} hs<br>🏟️ ${h(m.location?.name,50)} (${h(m.surface,30)}) · ${h(m.intensity,30)}</p><div class="flex-between"><span class="muted">${m.count}/${m.cap} confirmados · ${h(m.cost,50)}</span><a class="btn btn-primary" href="match.html?id=${encodeURIComponent(m.id)}&amp;mode=refuerzo">${individualSport(m.sport)?'Ver evento':'Ver partido'}</a></div></div>`).join(''):'';
}
function clearSearch(){searchResults=[];byId('matches-list').replaceChildren();byId('search-status').textContent='';}
byId('filter-sport').addEventListener('change',()=>{byId('filter-sport').setCustomValidity('');clearSearch();});byId('search-radius').addEventListener('change',clearSearch);
byId('btn-gps').addEventListener('click',async()=>{
 if(gpsRunning||!currentUser||window.isOperationRunning())return;const selected=byId('filter-sport');if(!practicedSports(currentProfile).includes(selected.value)){selected.setCustomValidity('Seleccioná un deporte.');selected.reportValidity();selected.focus();return;}gpsRunning=true;const revision=sessionRevision,uid=currentUser.uid,btn=byId('btn-gps'),format=byId('filter-sport'),range=byId('search-radius');btn.disabled=true;format.disabled=true;range.disabled=true;clearSearch();btn.textContent='Buscando eventos…';
 try{const result=await coordinated(uid,'search',async()=>{const r=radius(range.value),f=format.value;const point=await getCurrentPosition();await assertSession(uid);const snapshot=await get(ref(db,'matches'));await assertSession(uid);const items=[];const val=snapshot.val();if(isRecord(val))for(const [id,m] of Object.entries(val)){const item=project(id,m,uid);if(!item||item.ownEvent||item.isAccepted||item.confirmed||withdrawn(m,uid)||hasApplicant(m,uid)||!item.lookingForSub||item.state!=='abierto'||item.sport!==f)continue;const d=distanceForSearch(m,point,r);if(d!==null)items.push({...item,distanceKm:d});}return {items:items.sort((a,b)=>a.distanceKm-b.distanceKm),accuracy:point.accuracy};});if(revision!==sessionRevision||currentUser?.uid!==uid)return;searchResults=result.items;byId('search-status').textContent=result.items.length?'':'No se encontraron eventos disponibles dentro del radio seleccionado.';renderSearch();}
 catch(err){if(revision===sessionRevision)byId('search-status').textContent=err?.publicMessage||'No se pudo completar la búsqueda. Volvé a intentar.';}
 finally{gpsRunning=false;btn.disabled=false;format.disabled=false;range.disabled=false;btn.textContent='Buscar eventos cercanos';}
});
byId('btn-open-create').addEventListener('click',()=>{if(!currentUser)return;fields.setCurrency(currentProfile?.currency);fields.refreshDate();modal.classList.remove('hidden');});
byId('btn-close-create').addEventListener('click',()=>{if(!window.isOperationRunning())modal.classList.add('hidden');});
form.addEventListener('submit',async e=>{
  e.preventDefault();if(window.isOperationRunning())return;
  let data,attends;try{data=fields.read();attends=fields.attends();validateProfile(currentProfile);if(attends)playerRecord(currentProfile,currentUser,data.sport);}catch(err){formError(form,err);return;}
  const uid=currentUser?.uid;
  const result=await guardedOperation(uid,'create','Creando tu evento…',async()=>{
    const user=await assertSession(uid);data=fields.read();attends=fields.attends();const profile=validateProfile(currentProfile);if(!validCurrency(profile.currency)||data.currency!==profile.currency)fail('Seleccioná tu moneda habitual en el perfil.');
    if(createAttempt){const previous=await get(createAttempt);await assertSession(uid);if(previous.exists()){
      if(previous.val()?.adminId===uid && previous.val()?.creationToken===createPayload?.creationToken)return createAttempt.key;
      createAttempt=null;createPayload=null;fail('El identificador ya existe. Volvé a intentar sin sobrescribir el evento.');
    }}
    const snapshot=await get(ref(db,'matches'));await assertSession(uid);assertActiveLimit(snapshot.val(),uid,active);
    if(!createAttempt)createAttempt=generateEventRef(uid,ref(db,'matches'),push);
    const record=attends?playerRecord(profile,user,data.sport):null;createPayload={...data,adminId:uid,adminName:profile.displayName,status:attends&&data.maxPlayers===1?'completo':'abierto',lookingForSub:false,neededPosition:'Cualquiera',creationToken:createPayload?.creationToken||crypto.randomUUID()};if(record)createPayload.players={[uid]:record};
    const target=createAttempt,payload=createPayload;await assertSession(uid);const result=await runTransaction(target,existing=>createOnly(existing,payload),{applyLocally:false});
    if(!result.committed){fail('No se pudo crear el evento. Verificá el resultado antes de reintentar.');}return target.key;
  });
  if(result?.ok&&currentUser?.uid===uid&&validMatchId(result.value)){const id=result.value;createAttempt=null;createPayload=null;fields.reset();modal.classList.add('hidden');location.href=`match.html?id=${encodeURIComponent(id)}`;}
});

import { SPORTS,validSport,eventSport,neededPositions,positionFor,sportDetails } from './sports.js';
import { radius } from './geo.js';
import { coordinates, mapsURL } from './validation.js';
import { isRecord, own, validUid, eventTime, OPTIONS, validateProfile, photoURL, fail, choice, validateEvent } from './validation.js';
const ACTIVE=['abierto','completo'];
export const active = (m,now=Date.now()) => isRecord(m) && ACTIVE.includes(m.status) && Number.isFinite(eventTime(m.date,m.time)) && eventTime(m.date,m.time)>now;
export const players = m => isRecord(m?.players) ? m.players : {};
export const applicants = m => isRecord(m?.applicants) ? m.applicants : {};
export const playerCount = m => Object.keys(players(m)).length;
export function capacity(m) {
  if (Number.isInteger(m?.maxPlayers) && m.maxPlayers>=1 && m.maxPlayers<=40) return m.maxPlayers;
  return m?.maxPlayers==null && validSport(eventSport(m)) && SPORTS[eventSport(m)].formats.includes(Number(m?.format)) ? Number(m.format)*2 : 0;
}
export const hasPlayer = (m,uid) => own(players(m),uid)!=null;
export const hasApplicant = (m,uid) => own(applicants(m),uid)!=null;
export const accepted = (m,uid) => own(m?.acceptedReferees,uid)===true;
export const withdrawn = (m,uid) => own(m?.withdrawn,uid)!=null;
export const owner = (m,uid) => validUid(uid) && isRecord(m) && m.adminId===uid;
export function status(m,now=Date.now()) {
  if (!isRecord(m)) return 'no disponible';
  if (m.status==='cancelado') return 'cancelado';
  if (m.status==='finalizado' || (ACTIVE.includes(m.status) && eventTime(m.date,m.time)<=now)) return 'finalizado';
  if (!active(m,now)) return 'no disponible';
  if (m.status==='completo' || !capacity(m) || playerCount(m)>=capacity(m)) return 'completo';
  return 'abierto';
}
export function assertEvent(m) {
  if (!isRecord(m) || !validUid(m.adminId) || !['abierto','completo','cancelado','finalizado'].includes(m.status)) fail('El evento no está disponible.');
  for(const key of ['players','applicants','withdrawn','acceptedReferees']) if(m[key]!=null && !isRecord(m[key])) fail('Los datos del evento no son válidos.');
  return m;
}
export function assertOwner(m,uid) { assertEvent(m); if(!owner(m,uid)) fail('Solo el creador puede realizar esta acción.'); }
export function assertActive(m,now=Date.now()) { assertEvent(m); if(!active(m,now)) fail('El evento ya no está activo.'); }
export function assertAvailable(m,now=Date.now()) { assertActive(m,now); if(status(m,now)!=='abierto') fail('El evento no tiene plazas disponibles.'); }
export function assertJoin(m,uid,refMode=false,now=Date.now()) {
  assertAvailable(m,now);
  if(!validUid(uid)) fail('Tu sesión no es válida.');
  if(withdrawn(m,uid)) fail('Ya no podés participar en este evento.');
  if(hasPlayer(m,uid)) fail('Ya confirmaste tu asistencia.');
  if(hasApplicant(m,uid)) fail('Tu postulación todavía está pendiente de aceptación.');
  if(refMode && !owner(m,uid) && !accepted(m,uid)) fail('El organizador debe aceptar primero tu postulación.');
}
export function assertApply(m,uid,now=Date.now()) {
  assertAvailable(m,now);
  if(!validUid(uid) || owner(m,uid) || withdrawn(m,uid) || hasPlayer(m,uid) || hasApplicant(m,uid) || accepted(m,uid) || m.lookingForSub!==true || m.location?.verified!==true || coordinates(m.location).lat===null) fail('No podés postularte a este evento.');
  radius(m.searchRadius);
}
export function playerRecord(profile,user,sport='futbol') {
  const p=validateProfile(profile);
  const position=positionFor(p,sport);if(!validSport(sport)||!SPORTS[sport].positions.includes(position))fail('Completá tu posición en esta disciplina desde tu perfil.');
  return {name:p.displayName,photoURL:photoURL(user.photoURL),position,role:'titular'};
}
export function applicantRecord(profile,user,now=Date.now(),sport='futbol') {
  const p=validateProfile(profile);
  return {name:p.displayName,photoURL:photoURL(user.photoURL),age:p.age,gender:p.gender,position:playerRecord(p,user,sport).position,skillLevel:sportDetails(p,sport)?.skillLevel,...(sportDetails(p,sport)?.preferredFoot?{preferredFoot:sportDetails(p,sport).preferredFoot}:{}),...(sportDetails(p,sport)?.preferredHand?{preferredHand:sportDetails(p,sport).preferredHand}:{}),appliedAt:now};
}
export function normalizeCapacityStatus(m) {
  if(ACTIVE.includes(m.status)) m.status=playerCount(m)>=capacity(m) ? 'completo':'abierto';
  if(m.status!=='abierto') m.lookingForSub=false;
  return m;
}
export function joinEvent(m,uid,record,refMode=false,now=Date.now()) {
  assertJoin(m,uid,refMode,now);
  m.players={...players(m),[uid]:record};
  return normalizeCapacityStatus(m);
}
export function withdrawEvent(m,uid,target=uid,now=Date.now()) {
  assertActive(m,now);
  if(!validUid(uid)||!validUid(target)|| (target!==uid && !owner(m,uid))) fail('No tenés permiso para retirar a este integrante.');
  if(!hasPlayer(m,target)||withdrawn(m,target)) fail('La asistencia ya no está confirmada.');
  if(status(m,now)==='completo')m.lookingForSub=false;
  m.withdrawn={...(m.withdrawn||{}),[target]:{reason:target===uid?'cancelada':'excluida',at:now}};
  m.players={...players(m)}; delete m.players[target];
  if(isRecord(m.acceptedReferees)) { m.acceptedReferees={...m.acceptedReferees};delete m.acceptedReferees[target]; }
  if(isRecord(m.applicants)) { m.applicants={...m.applicants};delete m.applicants[target]; }
  return normalizeCapacityStatus(m);
}
export function decideApplicant(m,uid,target,accept,now=Date.now()) {
  assertOwner(m,uid);assertActive(m,now);
  if(!validUid(target)||!hasApplicant(m,target)||hasPlayer(m,target)||withdrawn(m,target)) fail('La postulación ya no está disponible.');
  if(accept) {assertAvailable(m,now);m.acceptedReferees={...(m.acceptedReferees||{}),[target]:true};}
  m.applicants={...applicants(m)};delete m.applicants[target];
  return m;
}
export function editEvent(m,uid,data,now=Date.now()) {
  assertOwner(m,uid);assertActive(m,now);
  const clean=validateEvent(data,now);
  if(status(m,now)==='completo')m.lookingForSub=false;
  if(clean.maxPlayers<playerCount(m)) fail('La cantidad de plazas no puede ser menor que las asistencias confirmadas.','m-capacity');
  if(eventSport(clean)!==eventSport(m))fail('No se puede cambiar la disciplina de un evento creado.','m-sport');
  const changed=clean.location.name!==m.location?.name || clean.location.mapsUrl!==m.location?.mapsUrl;
  if(changed){m.lookingForSub=false;delete m.searchRadius;delete m.applicants;delete m.acceptedReferees;clean.location.verified=false;clean.location.lat=null;clean.location.lng=null;}
  else clean.location=m.location;
  if(m.currency==null)delete clean.currency;else clean.currency=m.currency;
  Object.assign(m,clean); return normalizeCapacityStatus(m);
}
export function changeSub(m,uid,enabled,position,now=Date.now(),settings=null) {
  assertOwner(m,uid);assertActive(m,now);
  if(typeof enabled!=='boolean') fail('La opción de refuerzos no es válida.');
  if(enabled){assertAvailable(m,now);if(settings){const c=coordinates(settings.point);if(c.lat===null||settings.verified!==true||settings.mapsUrl!==m.location?.mapsUrl||settings.name!==m.location?.name||!mapsURL(m.location?.mapsUrl))fail('Verificá la ubicación del evento.');m.location={...m.location,...c,verified:true};m.searchRadius=radius(settings.radius);}else if(m.location?.verified!==true||coordinates(m.location).lat===null)fail('Verificá la ubicación del evento.');else radius(m.searchRadius);}
  m.lookingForSub=enabled; m.neededPosition=choice(position,neededPositions(eventSport(m)),'Puesto buscado');return m;
}
export function cancelEvent(m,uid,now=Date.now()) {assertOwner(m,uid);assertActive(m,now);m.status='cancelado';m.lookingForSub=false;return m;}

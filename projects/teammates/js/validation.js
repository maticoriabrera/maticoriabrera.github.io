import { SPORTS, validSport } from './sports.js';
import { validCurrency } from './currency.js';
// Validaciones de cliente. No sustituyen las reglas de seguridad del servidor.
export class ValidationError extends Error {
  constructor(message, field = null) { super(message); this.name = 'ValidationError'; this.publicMessage = message; this.field = field; }
}
export const fail = (message, field) => { throw new ValidationError(message, field); };
export const isRecord = value => value !== null && typeof value === 'object' && !Array.isArray(value);
export const own = (obj, key) => isRecord(obj) && Object.hasOwn(obj, key) ? obj[key] : undefined;
export const OPTIONS = Object.freeze({
  format: Object.freeze([5, 7, 9, 11]), surface: Object.freeze(['Sintético','Cemento / Salón','Césped natural']),
  intensity: Object.freeze(['Recreativo','Amateur','Profesional']), category: Object.freeze(['Masculino','Femenino','Mixto']),
  gender: Object.freeze(['Masculino','Femenino','Prefiero no decir']), position: Object.freeze(['Polifuncional','Arquero','Defensor','Mediocampista','Delantero']),
  neededPosition: Object.freeze(['Cualquiera','Arquero','Defensor','Mediocampista','Delantero']), foot: Object.freeze(['Derecho','Izquierdo','Ambidiestro'])
});
const CONTROLS = /[\p{Cc}\p{Cs}\u200b\u200e\u200f\u202a-\u202e\u2060\u2066-\u2069\ufeff]/u;
const ANGLES = /[<>]/u;
export function text(value, min, max, label, field) {
  if (typeof value !== 'string' || CONTROLS.test(value) || ANGLES.test(value)) fail(`${label}: ingresá texto válido, sin etiquetas ni caracteres de control.`, field);
  const s = value.trim();
  if (s.length < min || s.length > max) fail(`${label}: ${min ? `entre ${min} y ${max}` : `hasta ${max}`} caracteres.`, field);
  return s;
}
export function choice(value, options, label, field) {
  if (!options.includes(value)) fail(`${label}: seleccioná una opción válida.`, field);
  return value;
}
export function integer(value, min, max, label, field) {
  if (typeof value === 'string') {
    if (!/^\d+$/.test(value)) fail(`${label}: ingresá un número entero.`, field);
    value = Number(value);
  }
  if (!Number.isInteger(value) || value < min || value > max) fail(`${label}: número entero entre ${min} y ${max}.`, field);
  return value;
}
export function cost(value) {
  if (typeof value !== 'string' || value.length > 6 || !/^\d+(?:[.,]\d{1,2})?$/.test(value)) fail('Costo por jugador: hasta 6 caracteres, solo números y un separador decimal opcional. Usá 0 si no hay costo.', 'm-cost');
  return value.replace(',', '.');
}
export const validMatchId = value => typeof value === 'string' && /^[A-Za-z0-9_-]{20}$/.test(value);
export const validUid = value => typeof value === 'string' && /^[A-Za-z0-9_-]{1,128}$/.test(value) && !['__proto__','constructor','prototype'].includes(value);
export function eventTime(date, time) {
  if (typeof date !== 'string' || typeof time !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(date) || !/^\d{2}:\d{2}$/.test(time)) return NaN;
  const [y,m,d]=date.split('-').map(Number), [h,min]=time.split(':').map(Number);
  if (y<1000 || m<1 || m>12 || d<1 || d>31 || h>23 || min>59) return NaN;
  const t=new Date(y,m-1,d,h,min,0,0);
  return t.getFullYear()===y && t.getMonth()===m-1 && t.getDate()===d && t.getHours()===h && t.getMinutes()===min ? t.getTime() : NaN;
}
export function localDate(now=new Date()) { return `${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}-${String(now.getDate()).padStart(2,'0')}`; }
export function futureDate(date,time,now=Date.now()) {
  const t=eventTime(date,time);
  if (!Number.isFinite(t)) fail('Ingresá una fecha y una hora válidas.', 'm-date');
  if (t <= now) fail('La fecha y hora del evento deben ser futuras.', date < localDate(new Date(now)) ? 'm-date' : 'm-time');
  return t;
}
// Lista explícita de dominios. No se aceptan coincidencias parciales ni redirecciones genéricas de Google.
const GOOGLE_BASES=['google.com','google.it','google.es','google.com.ar','google.com.mx','google.cl','google.com.co','google.com.br','google.co.uk','google.fr','google.de','google.pt','google.ca','google.com.au','google.co.nz','google.ch','google.at','google.be','google.nl','google.pl','google.co.in','google.co.jp','google.com.pe','google.com.uy','google.com.ec','google.co.za','google.com.tr'];
const GOOGLE_MAP_HOSTS=new Set(GOOGLE_BASES.flatMap(d=>[d,`www.${d}`,`maps.${d}`]));
function httpsURL(value,max=2048) {
  if (typeof value !== 'string' || value.length>max || CONTROLS.test(value) || /\s/u.test(value) || /[\\<>]/u.test(value)) return null;
  try { const u=new URL(value); return u.protocol==='https:' && !u.username && !u.password && !u.port ? u : null; } catch { return null; }
}
export function mapsURL(value) {
  const u=httpsURL(value);
  if (!u) return null;
  if (u.hostname==='maps.app.goo.gl' && /^\/[A-Za-z0-9_-]+\/?$/.test(u.pathname)) return u.href;
  if (u.hostname==='goo.gl' && /^\/maps\/[A-Za-z0-9_-]+\/?$/.test(u.pathname)) return u.href;
  if (!GOOGLE_MAP_HOSTS.has(u.hostname)) return null;
  if (u.pathname==='/maps' || u.pathname.startsWith('/maps/')) return u.href;
  if (u.hostname.startsWith('maps.') && u.pathname==='/' && (u.searchParams.has('q') || u.searchParams.has('ll') || u.searchParams.has('daddr'))) return u.href;
  return null;
}
export function photoURL(value) {
  const u=httpsURL(value);
  return u && (u.hostname==='googleusercontent.com' || u.hostname.endsWith('.googleusercontent.com')) ? u.href : '';
}
export function coordinates(value) {
  if (value==null) return {lat:null,lng:null};
  if (isRecord(value) && value.lat==null && value.lng==null) return {lat:null,lng:null};
  if (!isRecord(value) || typeof value.lat!=='number' || typeof value.lng!=='number' || !Number.isFinite(value.lat) || !Number.isFinite(value.lng) || Math.abs(value.lat)>90 || Math.abs(value.lng)>180) fail('Las coordenadas geográficas no son válidas. Volvé a indicar la ubicación.', 'm-maps');
  return {lat:value.lat,lng:value.lng};
}
export function validateCurrency(value,field='p-currency'){if(!validCurrency(value))fail('Seleccioná una moneda válida.',field);return value;}
// V7 writes must use the strict per-sport schema. Older profiles remain readable for migration.
export function validateSportProfile(data){
 if(!isRecord(data)||!isRecord(data.sports)||!Object.keys(data.sports).length)fail('Seleccioná al menos un deporte.','p-sport-0');
 const common={displayName:text(data.displayName,5,30,'Nombre o apodo','p-name'),age:integer(data.age,18,80,'Edad','p-age'),gender:choice(data.gender,OPTIONS.gender,'Sexo','p-gender'),currency:validateCurrency(data.currency),profileComplete:true};
 const sports={};
 for(const [key,entry] of Object.entries(data.sports)){
  if(!validSport(key)||!isRecord(entry))fail('Disciplina no válida.');
  const info=SPORTS[key]; const side=info.laterality==='preferredHand'?['Derecha','Izquierda','Ambidiestro']:OPTIONS.foot;
  sports[key]={position:choice(entry.position,info.positions,'Posición'),skillLevel:choice(entry.skillLevel,OPTIONS.intensity,'Nivel'),...(info.laterality?{[info.laterality]:choice(entry[info.laterality],side,info.lateralityLabel)}:{})};
 }
 return {...common,sports};
}
export function validateProfile(data){
 if(data?.sports && data.skillLevel==null)return validateSportProfile(data);
 return validateLegacyProfile(data);
}
export function validateLegacyProfile(data) {
  if (!isRecord(data)) fail('Completá tu perfil antes de continuar.');
  const common={displayName:text(data.displayName,5,30,'Nombre o apodo','p-name'),age:integer(data.age,18,80,'Edad','p-age'),gender:choice(data.gender,OPTIONS.gender,'Sexo','p-gender'),skillLevel:choice(data.skillLevel,OPTIONS.intensity,'Nivel','p-level'),profileComplete:true};
  // Compatibilidad de lectura con perfiles anteriores; el formulario V6 siempre envía sports y currency.
  if(data.sports==null)return {...common,position:choice(data.position,OPTIONS.position,'Posición','p-position'),preferredFoot:choice(data.preferredFoot,OPTIONS.foot,'Pie hábil','p-foot'),sport:'futbol',...(data.currency==null?{}:{currency:validateCurrency(data.currency)})};
  if(!isRecord(data.sports))fail('Seleccioná al menos un deporte.','p-position');
  const sports={};
  for(const [key,entry] of Object.entries(data.sports)){
    if(!validSport(key)||!isRecord(entry))fail('Disciplina no válida.','p-position');
    const field=key==='futbol'?'p-position':`p-${key}`;
    sports[key]={position:choice(entry.position,SPORTS[key].positions,'Posición',field)};
    if(key==='futbol')sports[key].preferredFoot=choice(entry.preferredFoot,OPTIONS.foot,'Pie hábil','p-foot');
  }
  if(!Object.keys(sports).length)fail('Seleccioná al menos un deporte.','p-position');
  return {...common,sports,currency:validateCurrency(data.currency),...(sports.futbol?{sport:'futbol',position:sports.futbol.position,preferredFoot:sports.futbol.preferredFoot}:{})};
}
export function validateEvent(data, now=Date.now()) {
  if (!isRecord(data) || !isRecord(data.location)) fail('Los datos del evento no son válidos.');
  const sport=data.sport??'futbol';if(!validSport(sport))fail('Seleccioná una disciplina válida.','m-sport');
  const date=data.date,time=data.time; futureDate(date,time,now);
  const url=mapsURL(data.location.mapsUrl);
  if (!url) fail('Pegá un enlace HTTPS válido de Google Maps (normal o abreviado).','m-maps');
  return {
    title:text(data.title,5,40,'Título del evento','m-title'), date,time,
    location:{name:text(data.location.name,5,50,'Establecimiento','m-place'),mapsUrl:url,...coordinates(data.location), ...(data.location.verified===true?{verified:true}:{})},
    sport, format:choice(typeof data.format==='string' && /^\d+$/.test(data.format) ? Number(data.format) : data.format, SPORTS[sport].formats,'Formato','m-format'),
    maxPlayers:integer(data.maxPlayers,1,40,'Cantidad de plazas','m-capacity'),
    surface:choice(data.surface,SPORTS[sport].surfaces,'Superficie','m-surface'), intensity:choice(data.intensity,OPTIONS.intensity,'Intensidad','m-intensity'),
    matchCategory:choice(data.matchCategory,OPTIONS.category,'Modalidad','m-category'), costPerPlayer:cost(data.costPerPlayer), notes:text(data.notes,0,90,'Observaciones','m-notes'), ...(data.currency==null?{}:{currency:validateCurrency(data.currency)})
  };
}
// Los datos de lectura también se consideran no confiables; no se convierten objetos en HTML.
export function displayText(value, max=120, fallback='—') {
  if (typeof value!=='string') return typeof value==='number' && Number.isFinite(value) ? String(value).slice(0,max) : fallback;
  const clean=value.replace(/[\p{Cc}\p{Cs}\u200b\u200e\u200f\u202a-\u202e\u2060\u2066-\u2069\ufeff]/gu,'').trim();
  return clean ? clean.slice(0,max) : fallback;
}
export function escapeHTML(value) { return displayText(value,4096,'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
export function htmlText(value,max=120,fallback='—') { return escapeHTML(displayText(value,max,fallback)); }
export function photoAttr(value) { return escapeHTML(photoURL(value)||'img/avatar.svg'); }

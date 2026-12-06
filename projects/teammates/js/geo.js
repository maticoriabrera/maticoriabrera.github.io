import { coordinates, mapsURL, fail } from './validation.js';
export const RADII=Object.freeze([5,10,15]);
export function radius(value){const n=typeof value==='string'&&/^(5|10|15)$/.test(value)?Number(value):value;if(!RADII.includes(n))fail('Seleccioná un radio válido.');return n;}
export function getCurrentPosition(){return new Promise((resolve,reject)=>{
 if(!navigator.geolocation)return reject(Object.assign(new Error(),{publicMessage:'Este navegador no permite obtener tu ubicación.'}));
 navigator.geolocation.getCurrentPosition(p=>{try{resolve({...coordinates({lat:p.coords.latitude,lng:p.coords.longitude}),accuracy:p.coords.accuracy});}catch(e){reject(e);}},e=>reject(Object.assign(new Error(),{publicMessage:e.code===1?'Permití el acceso a la ubicación en la configuración del navegador y volvé a buscar.':'No se pudo obtener tu ubicación. Volvé a intentar.'})),{enableHighAccuracy:true,timeout:15000,maximumAge:0});
});}
export function parsePoint(s){if(typeof s!=='string')return null;const m=s.trim().match(/^(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)$/);if(!m)return null;try{return coordinates({lat:Number(m[1]),lng:Number(m[2])});}catch{return null;}}
// Coordinates explicitly attached to a place, not the viewport (@lat,lng).
export const LOCATION_ERROR='No se pudo completar la acción. Intentá nuevamente en unos instantes.';
export function extractCoordsFromUrl(value){
 const safe=mapsURL(value);if(!safe)return null;const u=new URL(safe);
 if(['maps.app.goo.gl','goo.gl'].includes(u.hostname))return null;
 if(/\/(?:dir|embed|preview)(?:\/|$)/.test(u.pathname)||u.searchParams.has('daddr')||u.searchParams.has('saddr')||u.searchParams.has('destination')||u.searchParams.has('query_place_id'))return null;
 let path;try{path=decodeURIComponent(u.pathname);}catch{return null;}
 if(!(/^\/maps(?:\/)?$/.test(path)||path.startsWith('/maps/place/')||(path==='/maps/search'||path.startsWith('/maps/search/'))||(path==='/'&&u.hostname.startsWith('maps.'))))return null;
 if(['cid','place_id','ftid'].some(k=>u.searchParams.has(k)))return null;
 const candidates=[];
 // A repeated or mixed search parameter must not hide an invalid/ambiguous target.
 for(const key of ['query','q'])for(const v of u.searchParams.getAll(key)){const c=parsePoint(v);if(!c)return null;candidates.push(c);}
 if(path.startsWith('/maps/place/')){
  const name=path.split('/')[3];const point=parsePoint(name);if(point)candidates.push(point);
  const data=path.split('/data=')[1]||'';
  for(const m of data.matchAll(/!3d(-?\d+(?:\.\d+)?)!4d(-?\d+(?:\.\d+)?)(?=!|\/|$)/g)){const c=parsePoint(`${m[1]},${m[2]}`);if(!c)return null;candidates.push(c);}
 }else if(path.startsWith('/maps/search/')){const c=parsePoint(path.split('/')[3]);if(c)candidates.push(c);}
 return candidates.length&&candidates.every(c=>c.lat===candidates[0].lat&&c.lng===candidates[0].lng)?candidates[0]:null;
}
// Preserve previously verified legacy locations only while their link and name are unchanged.
export function resolveLocation(value,previous=null){
 const url=mapsURL(typeof value?.mapsUrl==='string'?value.mapsUrl.trim():'');
 if(!url)fail(LOCATION_ERROR,'m-maps');
 let c=null;
 if(previous?.verified===true&&mapsURL(previous.mapsUrl)===url&&previous.name===value.name){try{const old=coordinates(previous);if(old.lat!==null)c=old;}catch{}}
 if(!c)c=extractCoordsFromUrl(url);
 if(!c)fail(LOCATION_ERROR,'m-maps');
 return {name:value.name,mapsUrl:url,...c,verified:true};
}
export function calculateDistanceKm(lat1,lon1,lat2,lon2){const r=Math.PI/180,dLat=(lat2-lat1)*r,dLon=(lon2-lon1)*r,a=Math.sin(dLat/2)**2+Math.cos(lat1*r)*Math.cos(lat2*r)*Math.sin(dLon/2)**2;return 6371*2*Math.asin(Math.sqrt(Math.min(1,Math.max(0,a))));}
export function distanceForSearch(m,point,selected){try{if(m.location?.verified!==true)return null;const c=coordinates(m.location),p=coordinates(point);if(c.lat===null||p.lat===null)return null;const d=calculateDistanceKm(p.lat,p.lng,c.lat,c.lng);return d<=Math.min(radius(selected),radius(m.searchRadius))?d:null;}catch{return null;}}

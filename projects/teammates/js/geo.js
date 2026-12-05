import { coordinates, mapsURL, fail } from './validation.js';
export const RADII=Object.freeze([5,10,15]);
export function radius(value){const n=typeof value==='string'&&/^(5|10|15)$/.test(value)?Number(value):value;if(!RADII.includes(n))fail('Seleccioná un radio válido.');return n;}
export function getCurrentPosition(){return new Promise((resolve,reject)=>{
 if(!navigator.geolocation)return reject(Object.assign(new Error(),{publicMessage:'Este navegador no permite obtener tu ubicación.'}));
 navigator.geolocation.getCurrentPosition(p=>{try{resolve({...coordinates({lat:p.coords.latitude,lng:p.coords.longitude}),accuracy:p.coords.accuracy});}catch(e){reject(e);}},e=>reject(Object.assign(new Error(),{publicMessage:e.code===1?'Permití el acceso a la ubicación en la configuración del navegador y volvé a buscar.':'No se pudo obtener tu ubicación. Volvé a intentar.'})),{enableHighAccuracy:true,timeout:15000,maximumAge:0});
});}
export function parsePoint(s){if(typeof s!=='string')return null;const m=s.trim().match(/^(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)$/);if(!m)return null;try{return coordinates({lat:Number(m[1]),lng:Number(m[2])});}catch{return null;}}
// Never use @lat,lng: it is often the viewport, not the selected place.
export function extractCoordsFromUrl(value){const safe=mapsURL(value);if(!safe)return null;const u=new URL(safe);if(['maps.app.goo.gl','goo.gl'].includes(u.hostname))return null;if(u.pathname.includes('/dir'))return null;
 const explicit=['query','q'].map(k=>parsePoint(u.searchParams.get(k))).filter(Boolean);if(explicit.length)return explicit.every(p=>p.lat===explicit[0].lat&&p.lng===explicit[0].lng)?explicit[0]:null;
 if(!u.pathname.includes('/place/'))return null;const pairs=[...u.pathname.matchAll(/!3d(-?\d+(?:\.\d+)?)!4d(-?\d+(?:\.\d+)?)/g)].map(m=>parsePoint(`${m[1]},${m[2]}`));return pairs.length===1?pairs[0]:null;
}
export function calculateDistanceKm(lat1,lon1,lat2,lon2){const r=Math.PI/180,dLat=(lat2-lat1)*r,dLon=(lon2-lon1)*r,a=Math.sin(dLat/2)**2+Math.cos(lat1*r)*Math.cos(lat2*r)*Math.sin(dLon/2)**2;return 6371*2*Math.asin(Math.sqrt(Math.min(1,Math.max(0,a))));}
export function distanceForSearch(m,point,selected){try{if(m.location?.verified!==true)return null;const c=coordinates(m.location),p=coordinates(point);if(c.lat===null||p.lat===null)return null;const d=calculateDistanceKm(p.lat,p.lng,c.lat,c.lng);return d<=Math.min(radius(selected),radius(m.searchRadius))?d:null;}catch{return null;}}

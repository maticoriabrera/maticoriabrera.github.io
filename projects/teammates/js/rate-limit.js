import { fail, validUid } from './validation.js';
export const LIMITS=Object.freeze({create:[4,3,10],edit:[3,5,30],profile:[3,3,10],search:[5,6,60],apply:[3,3,15],confirm:[3,3,15],accept:[2],reject:[2],kick:[2],delete:[3],withdraw:[3],cancel:[3]});
const memory=new Map();
const prefix='tm-v4-rate:';
export function waitTime(state,policy,now){
 const times=(state.times||[]).filter(t=>Number.isFinite(t)&&t>now-3600000&&t<=now).sort((a,b)=>a-b);
 let until=Number.isFinite(state.until)?state.until:0;
 for(const [limit,span] of [[policy[1],60000],[policy[2],3600000]]){
  const recent=times.filter(t=>t>now-span);if(limit&&recent.length>=limit)until=Math.max(until,recent[recent.length-limit]+span);
 }
 return Math.max(0,until-now);
}
export function cooldown(action,random=Math.random){return action==='create'?4+Math.floor(random()*7):LIMITS[action][0];}
function read(key){try{const raw=localStorage.getItem(key);if(raw){const s=JSON.parse(raw);if(Array.isArray(s.times))return s;}}catch{}return memory.get(key)||{times:[],until:0};}
function write(key,state){memory.set(key,state);try{localStorage.setItem(key,JSON.stringify(state));}catch{}}
export function checkRate(uid,action,now=Date.now()){
 if(!validUid(uid)||!Object.hasOwn(LIMITS,action))fail('Operación no válida.');
 const key=prefix+uid+':'+action,s=read(key),wait=waitTime(s,LIMITS[action],now);
 if(wait)fail(`Esperá ${Math.ceil(wait/1000)} segundos antes de repetir esta operación.`);
 const seconds=cooldown(action);write(key,{times:[...s.times.filter(t=>Number.isFinite(t)&&t>now-3600000&&t<=now),now],until:now+seconds*1000});return {key,seconds};
}
export function finishRate(ticket,now=Date.now()){const s=read(ticket.key);write(ticket.key,{...s,until:Math.max(s.until,now+ticket.seconds*1000)});}

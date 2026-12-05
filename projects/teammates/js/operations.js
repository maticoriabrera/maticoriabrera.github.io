import { checkRate,finishRate } from './rate-limit.js';
import { fail,validUid } from './validation.js';
const localLocks=new Set();
const remoteLocks=new Map();
const channel=typeof window!=='undefined'&&typeof BroadcastChannel==='function'?new BroadcastChannel('tm-v4-operations'):null;
channel?.addEventListener('message',({data})=>{if(typeof data?.key!=='string')return;if(data.active)remoteLocks.set(data.key,Date.now()+15000);else remoteLocks.delete(data.key);});
export async function coordinated(uid,action,fn){
 if(!validUid(uid))fail('Iniciá sesión para continuar.');
 const key='tm-v4-operation:'+uid;
 const work=async()=>{if(localLocks.has(key))fail('Ya hay una operación en curso.');localLocks.add(key);let ticket,heartbeat;
 try{ticket=checkRate(uid,action);channel?.postMessage({key,active:true});heartbeat=setInterval(()=>channel?.postMessage({key,active:true}),5000);return await fn();}
 finally{if(ticket)finishRate(ticket);clearInterval(heartbeat);localLocks.delete(key);channel?.postMessage({key,active:false});}};
 if(globalThis.navigator?.locks?.request)return navigator.locks.request(key,{ifAvailable:true},lock=>{if(!lock)fail('Ya hay una operación en curso en otra pestaña.');return work();});
 // Fallback: shared cooldown and best-effort broadcasts; not atomic across tabs.
 if((remoteLocks.get(key)||0)>Date.now())fail('Ya hay una operación en curso en otra pestaña.');return work();
}
export function guardedOperation(uid,action,message,fn){return window.operation(message,()=>coordinated(uid,action,fn));}

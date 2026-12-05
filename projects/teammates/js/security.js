import { validMatchId,validUid,fail } from './validation.js';
export function eventId(id){if(!validMatchId(id))fail('Identificador de evento no válido.');return id;}
export function generateEventRef(uid,collection,push){if(!validUid(uid))fail('Iniciá sesión para continuar.');const target=push(collection);eventId(target.key);return target;}
export function createOnly(existing,payload){return existing===null?payload:undefined;}
export function assertActiveLimit(matches,uid,isActive){if(Object.values(matches||{}).filter(m=>m?.adminId===uid&&isActive(m)).length>=5)fail('Ya tenés 5 eventos activos. Finalizá o cancelá uno antes de crear otro.');}

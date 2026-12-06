import {htmlText as h} from './validation.js';
import {eventSport} from './sports.js';
export function stateBadge(state){const style=state==='abierto'?'open':state==='completo'?'full':state==='cancelado'?'cancelled':'closed';return `<span class="badge event-state state-${style}">Estado: ${h(String(state).toUpperCase(),30)}</span>`;}
export function sportPhoto(m){const key=eventSport(m);return ['futbol','basketball','voley'].includes(key)?`img/event-${key}.webp`:'img/event-futbol.webp';}

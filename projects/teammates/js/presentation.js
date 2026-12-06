import {htmlText as h} from './validation.js';
import {eventSport,individualSport} from './sports.js';
export function stateBadge(state){const style=state==='abierto'?'open':state==='completo'?'full':state==='cancelado'?'cancelled':'closed';return `<span class="badge event-state state-${style}">Estado: ${h(String(state).toUpperCase(),30)}</span>`;}
export function sportPhoto(m) {
    const key = eventSport(m);

    const images = {
        futbol:     'img/event-futbol.jpg',
        basketball: 'img/event-basketball.jpg',
        voley:      'img/event-voley.jpg',
        running:    'img/event-running.jpg',
        ciclismo:   'img/event-ciclismo.jpg',
        natacion:   'img/event-natacion.jpg'
    };

    return images[key] || images.futbol;
}
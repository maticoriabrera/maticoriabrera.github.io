// Catálogo único de disciplinas y opciones. Los eventos antiguos sin sport son fútbol.
export const SPORTS=Object.freeze({
 futbol:Object.freeze({label:'Fútbol',laterality:'preferredFoot',lateralityLabel:'Pie hábil',icon:'⚽',formats:[5,7,9,11],surfaces:['Sintético','Cemento / Salón','Césped natural'],positions:['Arquero','Defensor','Mediocampista','Delantero','Polifuncional']}),
 basketball:Object.freeze({label:'Basketball',laterality:'preferredHand',lateralityLabel:'Mano hábil',icon:'🏀',formats:[3,5],surfaces:['Parquet','Cemento / Salón','Sintético'],positions:['Base','Escolta','Alero','Ala-pívot','Pívot','Polifuncional']}),
 voley:Object.freeze({label:'Vóleibol',laterality:'preferredHand',lateralityLabel:'Mano hábil',icon:'🏐',formats:[2,4,6],surfaces:['Parquet','Cemento / Salón','Sintético','Arena'],positions:['Armador','Punta','Central','Opuesto','Líbero','Polifuncional']}),
 running:Object.freeze({label:'Running',individual:true,laterality:null,icon:'🏃',formats:[1],surfaces:['Asfalto','Tierra / Sendero','Pista','Mixto'],positions:['Participante']}),
 ciclismo:Object.freeze({label:'Ciclismo',individual:true,laterality:null,icon:'🚴',formats:[1],surfaces:['Asfalto','Tierra / Sendero','Pista','Mixto'],positions:['Participante']}),
 natacion:Object.freeze({label:'Natación',individual:true,laterality:null,icon:'🏊',formats:[1],surfaces:['Piscina','Aguas abiertas'],positions:['Participante']})
});
export const validSport=s=>typeof s==='string'&&Object.hasOwn(SPORTS,s);
export const individualSport=s=>validSport(s)&&SPORTS[s].individual===true;
export const eventSport=m=>m?.sport==null?'futbol':m.sport;
export const formatLabel=(sport,format)=>{const s=validSport(sport)?SPORTS[sport]:null,n=Number(format);return s&&s.formats.includes(n)?(s.individual?s.label:`${s.label} ${sport==='futbol'?n:`${n} vs ${n}`}`):'Disciplina o formato no disponible';};
export const sportLabel=m=>`${SPORTS[eventSport(m)]?.icon||''} ${formatLabel(eventSport(m),m?.format)}`.trim();
export const positionLabel=p=>p==='Defensor'?'Defensa':p==='Cualquiera'?'Cualquier posición':p;
export const neededPositions=s=>validSport(s)&&!individualSport(s)?['Cualquiera',...SPORTS[s].positions]:['Cualquiera'];
export function positionFor(profile,sport){return profile?.sports?.[sport]?.position??(sport==='futbol'&&!profile?.sports?profile?.position:undefined);}
export function fillOptions(select,values,placeholder='Seleccioná una opción'){
 select.replaceChildren();if(placeholder!==null)select.add(new Option(placeholder,''));for(const item of values){const [value,label]=Array.isArray(item)?item:[item,item];select.add(new Option(label,String(value)));}
}

export function sportDetails(profile,sport){
 const entry=profile?.sports?.[sport];
 if(entry)return {...entry,skillLevel:entry.skillLevel??profile.skillLevel};
 if(sport==='futbol'&&!profile?.sports&&profile?.position)return {position:profile.position,preferredFoot:profile.preferredFoot,skillLevel:profile.skillLevel};
 return null;
}
export function practicedSports(profile){return Object.keys(SPORTS).filter(s=>SPORTS[s].positions.includes(positionFor(profile,s)));}
export function availableSports(selected){return Object.keys(SPORTS).filter(s=>!selected.includes(s));}

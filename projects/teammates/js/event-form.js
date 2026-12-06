import { SPORTS, validSport, individualSport, formatLabel, fillOptions, eventSport } from './sports.js';
import { currencySymbol } from './currency.js';
import { validateEvent, validateProfile, validateSportProfile, choice, OPTIONS, localDate, fail, validateCurrency } from './validation.js';
import { resolveLocation, LOCATION_ERROR } from './geo.js';
export function formError(form,e){
  const field=e?.field && form.querySelector(`#${e.field}`);
  if(field && e.publicMessage){field.setCustomValidity(e.publicMessage);showFieldError(field,e.publicMessage);field.focus();return;}
  const error=form.querySelector('.form-error');if(error){error.textContent=e?.publicMessage||'Revisá los datos del formulario.';error.classList.remove('hidden');}
}
function showFieldError(field,message){
  const note=field.parentElement.querySelector(`[data-field-error="${field.id}"]`);if(note){note.textContent=message;note.hidden=!message;}
  if(message)field.setAttribute('aria-invalid','true');else field.removeAttribute('aria-invalid');
}
export function bindValidation(form){
  form.addEventListener('invalid',e=>{const f=e.target;if(f.id)showFieldError(f,f.validationMessage);},true);
  const error=document.createElement('p');error.className='form-error hidden';error.setAttribute('role','alert');form.prepend(error);
  function attach(root=form){for(const field of root.querySelectorAll('input,select,textarea')){
    if(field.dataset.validationBound)continue;field.dataset.validationBound='true';
    if(field.id){const label=field.closest('.form-group')?.querySelector('label');if(label&&!label.contains(field))label.htmlFor=field.id;}
    let counter;
    if(field.maxLength>0 && field.type==='text'){
      counter=document.createElement('small');counter.className='field-counter muted';counter.id=`${field.id}-counter`;field.setAttribute('aria-describedby',counter.id);field.after(counter);
    }
    if(field.id&&field.type!=='checkbox'){const note=document.createElement('small');note.className='field-error';note.dataset.fieldError=field.id;note.id=`${field.id}-error`;note.hidden=true;field.after(note);field.setAttribute('aria-describedby',[field.getAttribute('aria-describedby'),note.id].filter(Boolean).join(' '));}
    function update(){field.setCustomValidity('');showFieldError(field,'');error.classList.add('hidden');if(counter)counter.textContent=`${field.value.length}/${field.maxLength} caracteres`;}
    field.addEventListener('input',update);field.addEventListener('change',update);update();
  }
  }
  attach();
  const reset=()=>{error.classList.add('hidden');form.querySelectorAll('input,select,textarea').forEach(field=>{field.setCustomValidity('');showFieldError(field,'');const counter=form.querySelector(`#${field.id}-counter`);if(counter)counter.textContent=`${field.value.length}/${field.maxLength} caracteres`;});};
  reset.attach=attach;return reset;
}
const value=(form,id)=>form.querySelector(`#${id}`).value;
export function readProfileForm(form){
 const sports={};
 for(const row of form.querySelectorAll('[data-sport-row]')){
  const sport=row.querySelector('[data-role="sport"]'), pos=row.querySelector('[data-role="position"]'), side=row.querySelector('[data-role="side"]'), level=row.querySelector('[data-role="level"]');
  const key=sport.value;if(!validSport(key)||Object.hasOwn(sports,key))fail('Seleccioná un deporte válido y no repetido.',sport.id);
  const info=SPORTS[key];sports[key]={position:choice(pos.value,info.positions,'Posición',pos.id),skillLevel:choice(level.value,OPTIONS.intensity,'Nivel',level.id),...(info.laterality?{[info.laterality]:choice(side.value,info.laterality==='preferredHand'?['Derecha','Izquierda','Ambidiestro']:OPTIONS.foot,info.lateralityLabel,side.id)}:{})};
 }
 return validateSportProfile({displayName:value(form,'p-name'),age:value(form,'p-age'),gender:value(form,'p-gender'),sports,currency:value(form,'p-currency')});
}
export function eventForm(form,{isEdit=false}={}){
  const resetValidation=bindValidation(form);
  const field=id=>form.querySelector(`#${id}`);
  let original=null, currency=null;
  function setCurrency(code){currency=code||null;form.querySelector('label[for="m-cost"]').textContent=`Costo por jugador${currencySymbol(currency)?' ('+currencySymbol(currency)+')':''}`;}
  const refreshDate=()=>{const now=new Date(),date=localDate(now);field('m-date').min=date;const next=new Date(now.getTime()+60000);field('m-time').min=field('m-date').value===date&&localDate(next)===date?`${String(next.getHours()).padStart(2,'0')}:${String(next.getMinutes()).padStart(2,'0')}`:'';};
  refreshDate();field('m-date').addEventListener('focus',refreshDate);field('m-date').addEventListener('change',refreshDate);field('m-time').addEventListener('focus',refreshDate);
  fillOptions(field('m-sport'),Object.keys(SPORTS).map(key=>[key,SPORTS[key].label]),'Seleccioná un deporte');
  const placeField=field('m-place'),placeLabel=placeField.closest('.form-group')?.querySelector('label'),placePlaceholder=placeField.placeholder;
  const surfaceGroup=field('m-surface').closest('.form-group'),surfaceLabel=surfaceGroup?.querySelector('label');
  const formatGroup=field('m-format').closest('.form-group');
  function updateSport(){const key=field('m-sport').value,info=validSport(key)?SPORTS[key]:null;fillOptions(field('m-format'),(info?.formats||[]).map(n=>[n,formatLabel(key,n)]),'Seleccioná un formato');fillOptions(field('m-surface'),info?.surfaces||[],'Seleccioná una superficie');const individual=individualSport(key);formatGroup?.classList.toggle('hidden',individual);formatGroup?.parentElement?.classList.toggle('grid-2',!individual);field('m-format').required=!individual;field('m-format').disabled=individual;if(individual)field('m-format').value='1';if(placeLabel)placeLabel.textContent=individual?'Punto de encuentro':'Nombre del establecimiento';placeField.placeholder=individual?'Ej.: Entrada principal del parque':placePlaceholder;if(surfaceLabel)surfaceLabel.textContent=key==='natacion'?'Entorno':'Superficie';field('m-capacity').value='';for(const id of ['m-format','m-surface','m-capacity']){field(id).setCustomValidity('');showFieldError(field(id),'');}}
  field('m-sport').addEventListener('change',updateSport);
  field('m-format').addEventListener('change',()=>{if(individualSport(field('m-sport').value))return;field('m-capacity').value=field('m-format').value?String(Number(field('m-format').value)*2):'';});
  const mapField=field('m-maps'), defaultMapPlaceholder=mapField.placeholder;
  let locationRejected=false;
  function mapValue(raw=mapField.value){return resolveLocation({name:value(form,'m-place').trim(),mapsUrl:raw.trim()},original);}
  function mapFailure(){locationRejected=true;mapField.value='';mapField.placeholder=LOCATION_ERROR;mapField.setCustomValidity(LOCATION_ERROR);showFieldError(mapField,LOCATION_ERROR);}
  function checkMap(raw=mapField.value){try{const loc=mapValue(raw);locationRejected=false;mapField.value=loc.mapsUrl;mapField.placeholder=defaultMapPlaceholder;mapField.setCustomValidity('');showFieldError(mapField,'');return loc;}catch{mapFailure();return null;}}
  mapField.addEventListener('paste',e=>{const raw=e.clipboardData?.getData('text');if(typeof raw==='string'&&raw){e.preventDefault();checkMap(raw);}});
  mapField.addEventListener('input',()=>{locationRejected=false;mapField.placeholder=defaultMapPlaceholder;});
  mapField.addEventListener('change',()=>{if(mapField.value)checkMap();else if(locationRejected)mapFailure();});
  mapField.addEventListener('blur',()=>{if(mapField.value)checkMap();else if(locationRejected)mapFailure();});
  field('m-place').addEventListener('change',()=>{if(mapField.value)checkMap();});
  function read(){
    const c=checkMap();if(!c)fail(LOCATION_ERROR,'m-maps');
    return validateEvent({sport:value(form,'m-sport'),title:value(form,'m-title'),date:value(form,'m-date'),time:value(form,'m-time'),location:c,format:value(form,'m-format'),maxPlayers:value(form,'m-capacity'),surface:value(form,'m-surface'),intensity:value(form,'m-intensity'),matchCategory:value(form,'m-category'),costPerPlayer:value(form,'m-cost'),notes:value(form,'m-notes'),...(currency?{currency:validateCurrency(currency)}:{})});
  }
  function reset(){original=null;locationRejected=false;setCurrency(null);form.reset();mapField.placeholder=defaultMapPlaceholder;updateSport();refreshDate();resetValidation();}
  function fill(m,cap){
    reset();field('m-sport').value=eventSport(m);updateSport();if(isEdit)field('m-sport').disabled=true;const values={'m-title':m.title,'m-date':m.date,'m-time':m.time,'m-place':m.location?.name,'m-maps':m.location?.mapsUrl,'m-format':m.format,'m-capacity':cap,'m-surface':m.surface,'m-intensity':m.intensity,'m-category':m.matchCategory,'m-cost':m.costPerPlayer,'m-notes':m.notes};
    for(const [id,v] of Object.entries(values))field(id).value=typeof v==='string'||typeof v==='number'?v:'';
    original=m.location;setCurrency(m.currency);
    resetValidation();refreshDate();
    if(mapField.value)checkMap();
  }
  return {read,reset,fill,refreshDate,setCurrency,attends:()=>field('m-attend')?.checked===true};
}

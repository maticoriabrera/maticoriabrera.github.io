import { SPORTS,individualSport,fillOptions,sportDetails,practicedSports,availableSports,positionLabel } from './sports.js';
import { populateCurrencies } from './currency.js';
import { guardedOperation } from './operations.js';
import { db } from './firebase-config.js';
import { requireAuth,logout,showUser,setAvatar,assertSession } from './auth.js';
import { ref,set } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js';
import { photoURL,displayText,validMatchId,OPTIONS } from './validation.js';
import { bindValidation,readProfileForm,formError } from './event-form.js';
const byId=id=>document.getElementById(id),form=byId('profile-form'),resetValidation=bindValidation(form);
populateCurrencies(byId('p-currency'));
const rows=byId('sports-rows'),add=byId('add-sport');let sequence=0;
function syncSports(){
 const list=[...rows.querySelectorAll('[data-sport-row]')];const selected=list.map(r=>r.querySelector('[data-role="sport"]').value);
 for(const row of list){const select=row.querySelector('[data-role="sport"]'),current=select.value;
  fillOptions(select,availableSports(selected.filter(s=>s!==current)).map(s=>[s,SPORTS[s].label]),'Seleccioná un deporte');select.value=current;
  row.querySelector('button').disabled=list.length===1;
 }
 add.disabled=list.length>=Object.keys(SPORTS).length||selected.some(s=>!s);
}
function addRow(key='',entry={}){
 const n=sequence++,row=document.createElement('div');row.className='sport-profile-row';row.dataset.sportRow='';
 row.innerHTML=`<div class="sport-row-top"><div class="form-group"><label for="p-sport-${n}">Deporte *</label><select required id="p-sport-${n}" data-role="sport"></select></div><button type="button" class="btn btn-outline sport-remove" aria-label="Quitar deporte">Quitar</button></div><div class="grid-2"><div class="form-group"><label for="p-position-${n}">Posición *</label><select required id="p-position-${n}" data-role="position"></select></div><div class="form-group"><label for="p-side-${n}">Pie o mano hábil *</label><select required id="p-side-${n}" data-role="side"></select></div></div><div class="form-group"><label for="p-level-${n}">Nivel deportivo *</label><select required id="p-level-${n}" data-role="level"></select></div>`;
 rows.append(row);const sport=row.querySelector('[data-role="sport"]'),pos=row.querySelector('[data-role="position"]'),side=row.querySelector('[data-role="side"]'),level=row.querySelector('[data-role="level"]');
 fillOptions(sport,availableSports([...rows.querySelectorAll('[data-role="sport"]')].filter(x=>x!==sport).map(x=>x.value)).map(s=>[s,SPORTS[s].label]),'Seleccioná un deporte');sport.value=key;
 function update(){const info=SPORTS[sport.value];fillOptions(pos,(info?.positions||[]).map(p=>[p,positionLabel(p)]),'Seleccioná una posición');fillOptions(side,info?.laterality==='preferredHand'?['Derecha','Izquierda','Ambidiestro']:info?.laterality?OPTIONS.foot:[],'Seleccioná una opción');side.closest('.form-group').querySelector('label').textContent=(info?.lateralityLabel||'Pie o mano hábil')+' *';side.required=!!info?.laterality;side.disabled=!info?.laterality;side.closest('.form-group').classList.toggle('hidden',!!info&&!info.laterality);const individual=individualSport(sport.value);const posGroup=pos.closest('.form-group');posGroup.classList.toggle('hidden',individual);posGroup.parentElement?.classList.toggle('hidden',individual);pos.required=!individual;pos.disabled=!info||individual;if(individual)pos.value='Participante';level.disabled=!info;fillOptions(level,OPTIONS.intensity,'Seleccioná tu nivel');for(const f of [pos,side,level])f.dispatchEvent(new Event('change'));syncSports();}
 sport.addEventListener('change',update);row.querySelector('button').addEventListener('click',()=>{row.remove();syncSports();});update();pos.value=individualSport(key)?'Participante':entry.position||'';side.value=entry[SPORTS[key]?.laterality]||'';level.value=entry.skillLevel||'';resetValidation.attach(row);syncSports();
}
add.addEventListener('click',()=>{if(!add.disabled){addRow();rows.lastElementChild.querySelector('select').focus();}});
let currentUser=null;
byId('btn-logout').addEventListener('click',logout);
requireAuth((user,profile)=>{
  currentUser=user;form.reset();resetValidation();
  if(!user){byId('p-avatar').removeAttribute('src');location.replace('index.html');return;}
  showUser(user);setAvatar(byId('p-avatar'),user.photoURL);
  byId('p-name').value=displayText(profile?.displayName??user.displayName,100,'');
  if(profile){for(const [id,value] of Object.entries({'p-age':profile.age,'p-gender':profile.gender,'p-currency':profile.currency}))if(typeof value==='string'||typeof value==='number')byId(id).value=value;}
  rows.replaceChildren();sequence=0;const selected=practicedSports(profile);if(selected.length)for(const sport of selected)addRow(sport,sportDetails(profile,sport));else addRow();
  resetValidation();window.ready();
},false);
addEventListener('tm-resume',()=>window.ready());
form.addEventListener('submit',async e=>{
  e.preventDefault();if(window.isOperationRunning())return;
  try{readProfileForm(form);}catch(err){formError(form,err);return;}
  const uid=currentUser?.uid;
  const result=await guardedOperation(uid,'profile','Guardando tus cambios…',async()=>{const user=await assertSession(uid);const profile=readProfileForm(form);await set(ref(db,`users/${uid}`),{...profile,photoURL:photoURL(user.photoURL)});});
  if(result?.ok&&currentUser?.uid===uid){const target=sessionStorage.getItem('tm-return');sessionStorage.removeItem('tm-return');const m=target?.match(/^match\.html\?id=([A-Za-z0-9_-]{20})(?:&(?:mode=refuerzo|view=participants|view=applicants))?$/);location.href=m&&validMatchId(m[1])?target:'index.html';}
});

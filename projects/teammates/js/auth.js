import { validCurrency } from './currency.js';
import { auth, googleProvider, db } from './firebase-config.js';
import { signInWithPopup, signOut, onAuthStateChanged, getIdToken } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js';
import { ref, get } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js';
import { validUid, validateProfile, validateSportProfile, photoURL, displayText, escapeHTML, mapsURL, fail } from './validation.js';
export { escapeHTML };
export const safeURL=value=>escapeHTML(mapsURL(value)||'#');
export function setAvatar(img,value){if(!img)return;img.referrerPolicy='no-referrer';img.onerror=()=>{img.onerror=null;img.src='img/avatar.svg';};img.src=photoURL(value)||'img/avatar.svg';}
export function loginWithGoogle(){return window.operation('Verificando tu cuenta…',()=>signInWithPopup(auth,googleProvider));}
export async function assertSession(expectedUid){
  const user=auth.currentUser;
  if(!user || !validUid(expectedUid) || user.uid!==expectedUid || document.body.classList.contains('auth-pending'))fail('Tu sesión ya no es válida. Volvé a iniciar sesión.');
  await getIdToken(user);
  if(auth.currentUser?.uid!==expectedUid || document.body.classList.contains('auth-pending'))fail('Tu sesión cambió. Volvé a iniciar sesión.');
  return user;
}
export function logout(){
  return window.operation('Cerrando sesión…',async()=>{
    document.body.classList.add('auth-pending');
    try{await signOut(auth);sessionStorage.removeItem('tm-return');location.replace('index.html');}
    catch(e){document.body.classList.remove('auth-pending');throw e;}
  });
}
export function requireAuth(callback,requireProfile=true){
  let revision=0, initialized=false, verifiedUid=null, lastForce=0, verified=false, needsResume=false, authError=false;
  const invalid=e=>['auth/user-disabled','auth/user-token-expired','auth/invalid-user-token','auth/user-not-found'].includes(e?.code);
  function clear(){verified=false;verifiedUid=null;showUser(null);callback(null,null);}
  async function verify(user, {refresh=false,resume=false}={}){
    const ticket=++revision;
    const uid=user?.uid||null;
    const same=initialized && verifiedUid===uid;
    resume=resume||needsResume;
    // Never reinitialize a valid user's interface during a tab switch.
    if(!same || resume || !verified)document.body.classList.add('auth-pending');
    if(!same)window.dismissConfirmation?.();
    try{
      if(user){
        if(!validUid(uid))fail('No se pudo verificar tu sesión.');
        const force=refresh && Date.now()-lastForce>=30000;
        await getIdToken(user,force);if(force)lastForce=Date.now();
      }
      if(ticket!==revision || (auth.currentUser?.uid||null)!==uid)return;
      if(!user){if(!same || !verified){clear();initialized=true;}verified=true;needsResume=false;authError=false;document.body.classList.remove('auth-pending');if(resume)window.ready();return;}
      if(same){verified=true;needsResume=false;document.body.classList.remove('auth-pending');if(resume)dispatchEvent(new Event('tm-resume'));else if(authError&&!window.isOperationRunning())window.ready();authError=false;return;}
      const snap=await get(ref(db,`users/${uid}`));
      if(ticket!==revision || auth.currentUser?.uid!==uid)return;
      const profile=snap.val();let complete=false;
      try{validateSportProfile(profile);complete=profile.profileComplete===true&&validCurrency(profile.currency)&&profile.sports!=null;}catch{}
      if(requireProfile&&!complete&&!location.pathname.endsWith('profile.html')){
        sessionStorage.setItem('tm-return',(location.pathname.split('/').pop()||'index.html')+location.search);location.replace('profile.html');return;
      }
      verifiedUid=uid;initialized=true;verified=true;needsResume=false;authError=false;showUser(user);document.body.classList.remove('auth-pending');callback(user,profile);
    }catch(e){
      if(ticket!==revision)return;verified=false;authError=true;document.body.classList.add('auth-pending');
      if(invalid(e)){try{await signOut(auth);}catch{}location.replace('index.html');return;}
      window.loadError('No se pudo verificar tu sesión. Comprobá tu conexión.',()=>verify(auth.currentUser,{refresh:true,resume}));
    }
  }
  onAuthStateChanged(auth,user=>verify(user),()=>window.loadError('No se pudo verificar tu sesión.'));
  addEventListener('pagehide',()=>{revision++;needsResume=true;window.dismissConfirmation?.();document.body.classList.add('auth-pending');});
  addEventListener('pageshow',e=>{if(e.persisted)verify(auth.currentUser,{refresh:true,resume:true});});
  document.addEventListener('visibilitychange',()=>{
    if(document.visibilityState==='visible' && initialized)verify(auth.currentUser,{refresh:true});
  });
}
export function showUser(user){
 const nav=document.getElementById('nav-profile'),chip=document.getElementById('user-nav'),name=document.getElementById('nav-name'),avatar=document.getElementById('nav-avatar');
 nav?.classList.toggle('hidden',!!user);chip?.classList.toggle('hidden',!user);
 if(name)name.textContent=user?displayText(user.displayName,80,'Usuario'):'';
 if(avatar){if(user)setAvatar(avatar,user.photoURL);else avatar.removeAttribute('src');}
}

(() => {
 let timer, generation=0, running=false, retryAction=null, runningToken=null;
 const lastAction=new Map();
 const overlay=document.getElementById('loading'), msg=document.getElementById('loading-text'), retry=document.getElementById('loading-retry');
 const offline=document.createElement('div');offline.className='connection-warning hidden';offline.setAttribute('role','status');offline.textContent='Sin conexión a Internet. Tus cambios no guardados siguen en esta pantalla.';document.body.append(offline);
 const connectivity=()=>offline.classList.toggle('hidden',navigator.onLine!==false);
 addEventListener('online',connectivity);addEventListener('offline',connectivity);connectivity();
 retry.removeAttribute('onclick'); retry.addEventListener('click',()=>retryAction?.());
 window.busy=(message='Cargando TeamMates…', {pendingWrite=false}={})=>{
   const token=++generation;clearTimeout(timer);retryAction=null;overlay.classList.remove('hidden','error');retry.classList.add('hidden');msg.textContent=message;
   timer=setTimeout(()=>{if(token!==generation)return;if(pendingWrite){msg.textContent='La respuesta está demorando. No repitas la operación: todavía no se ha confirmado el resultado.';}else{window.loadError('La respuesta está demorando. Comprobá tu conexión.',()=>location.reload(),token);}},25000);
   return token;
 };
 window.ready=(token)=>{if(token!==undefined&&token!==generation)return;clearTimeout(timer);retryAction=null;overlay.classList.add('hidden');overlay.classList.remove('error');document.body.classList.add('loaded');};
 window.loadError=(message,action=()=>location.reload(),token,label='Reintentar')=>{if(token!==undefined&&token!==generation)return;clearTimeout(timer);msg.textContent=message;overlay.classList.remove('hidden');overlay.classList.add('error');retry.textContent=label;retryAction=action;retry.classList.remove('hidden');};
 window.isOperationRunning=()=>running;
 window.operation=async(message,fn)=>{
   if(running || Date.now()-(lastAction.get(message)||0)<750)return {ok:false,duplicate:true};
   running=true;
   const token=window.busy(message,{pendingWrite:true});runningToken=token;
   const button=document.activeElement instanceof HTMLButtonElement ? document.activeElement:null;
   const wasDisabled=button?.disabled;if(button)button.disabled=true;
   try{
     if(navigator.onLine===false)throw Object.assign(new Error(),{publicMessage:'No hay conexión. Tus cambios siguen en esta pantalla.'});
     const value=await fn();window.ready(token);return {ok:true,value};
   }catch(e){
     const permission=/permission.denied|permission_denied/i.test(String(e?.code||'')+' '+String(e?.message||''));
     const message=e?.publicMessage || (permission?'No tenés permiso para realizar esta operación o la operación aún no está habilitada. No se guardaron los cambios.':'No se pudo completar la operación. Verificá el estado antes de reintentar.');
     window.loadError(message,()=>window.ready(token),token,'Volver');return {ok:false};
   }finally{lastAction.set(message,Date.now());running=false;runningToken=null;if(button?.isConnected)button.disabled=!!wasDisabled;}
 };
 // A themed, accessible confirmation: irreversible actions never happen on dismissal.
 let pendingConfirm=null;
 window.dismissConfirmation=()=>pendingConfirm?.(false);
 window.askConfirmation=({title,message,accept='Confirmar',cancel='Volver al evento',positive=false})=>{
   if(running||pendingConfirm)return Promise.resolve(false);
   const dialog=document.createElement('dialog');
   if(typeof dialog.showModal!=='function')return Promise.resolve(window.confirm(`${title}\n\n${message}`));
   dialog.className='tm-confirm';dialog.setAttribute('aria-labelledby','tm-confirm-title');dialog.setAttribute('aria-describedby','tm-confirm-message');
   const heading=document.createElement('h2');heading.id='tm-confirm-title';heading.textContent=title;
   const body=document.createElement('p');body.id='tm-confirm-message';body.textContent=message;
   const actions=document.createElement('div');actions.className='event-actions';
   const back=document.createElement('button');back.type='button';back.className='btn btn-outline';back.textContent=cancel;
   const proceed=document.createElement('button');proceed.type='button';proceed.className=positive?'btn btn-primary':'btn btn-danger';proceed.textContent=accept;
   actions.append(back,proceed);dialog.append(heading,body,actions);document.body.append(dialog);
   return new Promise(resolve=>{
     let finished=false;
     const finish=value=>{if(finished)return;finished=true;pendingConfirm=null;if(dialog.open)dialog.close();dialog.remove();resolve(value);};
     pendingConfirm=finish;back.addEventListener('click',()=>finish(false));proceed.addEventListener('click',()=>finish(true));
     dialog.addEventListener('cancel',e=>{e.preventDefault();finish(false);});dialog.addEventListener('close',()=>finish(false));
     dialog.showModal();back.focus();
   });
 };
 window.refreshOperationOverlay=()=>{if(running && runningToken===generation)return true;return false;};
 window.busy();
})();

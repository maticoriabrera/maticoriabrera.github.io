'use strict';
(() => {
  const S = window.ProjectStore;
  const $ = id => document.getElementById(id);
  const el = (tag, cls, text) => {const e=document.createElement(tag); if(cls)e.className=cls; if(text!==undefined)e.textContent=text; return e;};
  const icon = name => {const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');const use=document.createElementNS('http://www.w3.org/2000/svg','use');use.setAttribute('href','#i-'+name);svg.setAttribute('aria-hidden','true');svg.append(use);return svg;};
  const button = (text, cls, fn, ico) => {const b=el('button',cls);b.type='button'; if(ico)b.append(icon(ico));if(text)b.append(document.createTextNode(text));if(fn)b.addEventListener('click',fn);return b;};
  const ib = (ico,label,fn,cls='') => {const b=button('', 'icon-button '+cls,fn,ico);b.title=label;b.setAttribute('aria-label',label);return b;};
  const status = {en_curso:{label:'En curso',icon:'progress'},en_pausa:{label:'En pausa',icon:'pause'},finalizado:{label:'Finalizado',icon:'check'}};
  const labels = {all:'Todas',en_curso:'En curso',en_pausa:'En pausa',finalizado:'Finalizadas'};
  let prefs=S.getPrefs(); if(!prefs || typeof prefs!=='object' || Array.isArray(prefs))prefs={};
  let data=S.empty(),raw=null, blocked=false, damaged=false, issue='', selected=typeof prefs.selected==='string'?prefs.selected:null;
  let filter='all', query='', expanded=new Set(), creatingProject=false, creatingTask=false, rename=null, drag=null, menuAnchor=null, dialogAction=null;
  let collapsed=window.matchMedia('(max-width:760px)').matches || prefs.collapsed===true;
  const clone = obj=>JSON.parse(JSON.stringify(obj));
  const project = id=>data.proyectos.find(p=>p.id===id);
  const chosen = ()=>project(selected);
  const findTask=(p,t)=>project(p)?.tareas.find(x=>x.id===t);
  const persistPrefs=()=>S.setPrefs(prefs);
  const rememberSelection=()=>{prefs.selected=selected;persistPrefs();};
  const reconcileSelection=()=>{if(!project(selected))selected=data.proyectos[0]?.id||null;};
  const fmtDate=s=>{const d=new Date(s);return Number.isNaN(d.getTime())?'':d.toLocaleString('es',{dateStyle:'short',timeStyle:'short'});};
  const fingerprint=s=>{let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}return s.length+':'+(h>>>0).toString(16);};
  const currentSignature=()=>fingerprint(JSON.stringify(data));
  function updateStatus(){
    $('storage-dot').classList.toggle('error',!!issue);$('storage-status').textContent=issue?'Guardado no disponible':raw===null?'Sin datos guardados':'Guardado local';
    $('warning').hidden=!issue;$('warning-text').textContent=issue;$('recover').hidden=!blocked||damaged;$('raw-backup').hidden=!damaged||raw===null;
    const same=prefs.backupSignature===currentSignature();
    $('backup-status').textContent=prefs.backupAt?(same?'Respaldo solicitado: ':'Cambios desde el respaldo · ')+fmtDate(prefs.backupAt):(data.proyectos.length?'Sin respaldo JSON':'');
    $('add-project').disabled=blocked;
  }
  function setIssue(message, lock=false){issue=message;if(lock)blocked=true;updateStatus();}
  function load(){
    try{const r=S.load();data=r.data;raw=r.raw;blocked=false;damaged=false;issue='';}
    catch(e){data=S.empty();blocked=true;issue='No se pudieron leer los datos locales. '+e.message;try{raw=localStorage.getItem(S.KEY);damaged=raw!==null;}catch{raw=null;damaged=false;}if(damaged)issue+=' Exporta los datos originales antes de restaurar un JSON válido.';}
    reconcileSelection();
  }
  function change(mutator,{render=true,allowRestore=false}={}){
    if(blocked&&!allowRestore)return false;
    const next=clone(data);
    try{mutator(next);const newRaw=S.save(next,raw);data=next;raw=newRaw;issue='';blocked=false;damaged=false;reconcileSelection();if(render)renderAll();else updateStatus();return true;}
    catch(e){setIssue(e.code==='CONFLICT'?e.message:'No se guardó el cambio: '+e.message,e.code==='CONFLICT');return false;}
  }
  function applyTheme(theme){prefs.theme=theme==='light'?'light':'dark';document.documentElement.dataset.theme=prefs.theme;$('theme').replaceChildren(icon(prefs.theme==='dark'?'sun':'moon'));$('theme').title=prefs.theme==='dark'?'Cambiar a tema claro':'Cambiar a tema oscuro';$('theme').setAttribute('aria-label',$('theme').title);persistPrefs();}
  function applySidebar(){ $('workspace').classList.toggle('collapsed',collapsed);$('toggle-sidebar').setAttribute('aria-expanded',String(!collapsed)); }
  function setWidth(n){const width=Math.max(180,Math.min(460,Math.round(Number(n)||280)));document.documentElement.style.setProperty('--side-width',width+'px');$('splitter').setAttribute('aria-valuenow',width);prefs.width=width;}
  function clearSearch(){query='';$('search').value='';$('clear-search').hidden=true;}
  function selectProject(id, taskId){
    if(!project(id))return;selected=id;filter='all';clearSearch();creatingProject=false;creatingTask=false;rename=null;expanded.clear();if(taskId)expanded.add(taskId);rememberSelection();if(matchMedia('(max-width:760px)').matches){collapsed=true;applySidebar();}renderAll();$('main').scrollTop=0;
    if(taskId)requestAnimationFrame(()=>[...document.querySelectorAll('.task-card')].find(x=>x.dataset.id===taskId)?.scrollIntoView({block:'nearest'}));
  }
  function formInput({value='',placeholder,submit,cancel,cls='',label=placeholder}){
    const f=el('form','inline-form '+cls);const input=el('input');input.type='text';input.value=value;input.placeholder=placeholder;input.setAttribute('aria-label',label);input.autocomplete='off';input.required=true;
    const ok=ib('check','Aceptar',null,'confirm');ok.type='submit';const no=ib('close','Cancelar',cancel);
    f.append(input,ok,no);f.addEventListener('submit',e=>{e.preventDefault();const text=input.value.trim();if(!text){input.setCustomValidity('Escribe un nombre.');input.reportValidity();return;}input.setCustomValidity('');const error=submit(text);if(typeof error==='string'){input.setCustomValidity(error);input.reportValidity();}});input.addEventListener('input',()=>input.setCustomValidity(''));f.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();e.stopPropagation();cancel();}});return {f,input};
  }
  function focusInput(input,select=false){requestAnimationFrame(()=>{if(input.isConnected){input.focus();if(select)input.select();else input.scrollIntoView({block:'nearest'});}});}
  function beginProject(){if(blocked)return;clearSearch();creatingProject=true;rename=null;creatingTask=false;collapsed=false;applySidebar();renderAll();}
  function beginTask(){if(blocked||!chosen())return;creatingTask=true;rename=null;creatingProject=false;filter='all';renderAll();}
  function duplicateName(name,except){return data.proyectos.some(p=>p.id!==except&&S.normalize(p.nombre)===S.normalize(name));}
  function projectForm(){
    const {f,input}=formInput({placeholder:'Nombre del proyecto',submit:name=>{
      if(duplicateName(name))return 'Ya existe un proyecto con ese nombre.';
      const id=S.newId();if(change(d=>d.proyectos.push({id,nombre:name,tareas:[]}),{render:false})){creatingProject=false;selectProject(id);}
    },cancel:()=>{creatingProject=false;renderAll();$('add-project').focus();}});focusInput(input);return f;
  }
  function taskForm(p){
    const {f,input}=formInput({placeholder:'Nombre de la tarea',cls:'task-form',submit:name=>{
      if(change(d=>d.proyectos.find(x=>x.id===p.id).tareas.push({id:S.newId(),nombre:name,descripcion:'',estado:'en_curso'}),{render:false})){creatingTask=false;renderAll();$('add-task')?.focus();$('main').scrollTop=$('main').scrollHeight;}
    },cancel:()=>{creatingTask=false;renderAll();$('add-task')?.focus();}});focusInput(input);return f;
  }
  function renameForm(kind,p,t){const isProject=kind==='project';const target=isProject?p:t;
    const {f,input}=formInput({value:target.nombre,placeholder:'Nuevo nombre',label:isProject?'Cambiar nombre del proyecto':'Cambiar nombre de la tarea',cls:'rename',submit:name=>{
      if(isProject&&duplicateName(name,p.id))return 'Ya existe un proyecto con ese nombre.';
      if(change(d=>{const pp=d.proyectos.find(x=>x.id===p.id);(isProject?pp:pp.tareas.find(x=>x.id===t.id)).nombre=name;},{render:false})){rename=null;renderAll();}
    },cancel:()=>{rename=null;renderAll();}});focusInput(input,true);return f;
  }
  function renderSidebar(){
    const list=$('project-list');list.replaceChildren();$('project-input').replaceChildren();
    for(const p of data.proyectos){
      const row=el('div','project-row'+(selected===p.id?' active':''));row.dataset.id=p.id;
      if(rename?.kind==='project'&&rename.id===p.id){row.append(renameForm('project',p));}
      else{
        const select=button('','project-select',()=>selectProject(p.id));select.title=p.nombre;select.setAttribute('aria-current',selected===p.id?'true':'false');select.append(icon('folder'),el('span','project-name',p.nombre));const count=el('span','count',String(p.tareas.filter(t=>t.estado!=='finalizado').length));count.title='Tareas no finalizadas';select.append(count);
        const more=ib('more','Opciones de '+p.nombre,e=>projectMenu(p,e.currentTarget));row.append(select,more);
        row.addEventListener('contextmenu',e=>{e.preventDefault();projectMenu(p,more,{x:e.clientX,y:e.clientY});});
        if(!blocked)wireDrag(row,{kind:'project',id:p.id},row);
      }
      list.append(row);
    }
    if(!data.proyectos.length&&!creatingProject)list.append(el('div','side-empty','No hay proyectos. Usa + para crear el primero.'));
    if(creatingProject)$('project-input').append(projectForm());
    $('project-count').textContent=data.proyectos.length+' '+(data.proyectos.length===1?'proyecto':'proyectos');
  }
  function emptyBlock(ico,title,message,action,hero=false){const box=el('div','empty'+(hero?' hero':''));const mark=el('span','empty-icon');mark.append(icon(ico));box.append(mark,el('h2','',title),el('p','',message));if(action)box.append(action);return box;}
  function renderContent(){
    const c=$('content');c.replaceChildren();if(query.trim()){renderSearch(c);return;}
    const p=chosen();if(!p){const b=button('Crear proyecto','button primary',beginProject,'plus');b.disabled=blocked;c.append(emptyBlock('folder','Tus proyectos, en un solo lugar','Crea un proyecto y agrega las tareas que necesitas realizar.',b,true));return;}
    const heading=el('div','project-heading');const copy=el('div','heading-copy');copy.append(el('p','eyebrow','Proyecto'),el('h1','',p.nombre));const done=p.tareas.filter(t=>t.estado==='finalizado').length;copy.append(el('p','subtitle',`${p.tareas.length} ${p.tareas.length===1?'tarea':'tareas'} · ${done} ${done===1?'finalizada':'finalizadas'}`));
    const add=button('Nueva tarea','button primary',beginTask,'plus');add.id='add-task';add.disabled=blocked;heading.append(copy,add);c.append(heading);
    const filters=el('div','filters');filters.setAttribute('role','group');filters.setAttribute('aria-label','Filtrar tareas');
    for(const [key,label] of Object.entries(labels)){const b=button(label,'filter'+(key===filter?' active':''),()=>{filter=key;creatingTask=false;rename=null;renderContent();});b.setAttribute('aria-pressed',String(key===filter));b.append(el('span','badge',String(key==='all'?p.tareas.length:p.tareas.filter(t=>t.estado===key).length)));filters.append(b);}c.append(filters);
    const list=el('div','task-list');const visible=p.tareas.filter(t=>filter==='all'||t.estado===filter);for(const t of visible)list.append(taskCard(p,t));c.append(list);
    if(creatingTask)c.append(taskForm(p));else if(!visible.length)c.append(emptyBlock('list',p.tareas.length?'No hay tareas en este estado':'Todavía no hay tareas',p.tareas.length?'Selecciona otro filtro para ver el resto.':'Pulsa Nueva tarea, escribe su nombre y presiona Enter.'));
  }
  function taskCard(p,t){
    const card=el('article','task-card'+(t.estado==='finalizado'?' is-done':''));card.dataset.id=t.id;
    const row=el('div','task-row');const grip=el('span','task-grip');grip.append(icon('grip'));grip.title='Arrastrar para reordenar';grip.setAttribute('aria-hidden','true');
    const isOpen=expanded.has(t.id);const exp=ib('chevron',(isOpen?'Contraer':'Expandir')+' descripción de '+t.nombre,()=>{if(expanded.has(t.id))expanded.delete(t.id);else expanded.add(t.id);renderContent();const found=[...document.querySelectorAll('.task-card')].find(x=>x.dataset.id===t.id);found?.querySelector('.expand')?.focus();},'expand');exp.setAttribute('aria-expanded',String(isOpen));
    const st=button('','status-icon '+t.estado,e=>stateMenu(p,t,e.currentTarget),status[t.estado].icon);st.title='Cambiar estado: '+status[t.estado].label;st.setAttribute('aria-label',st.title);st.disabled=blocked;
    row.append(grip,exp,st);
    if(rename?.kind==='task'&&rename.id===t.id)row.append(renameForm('task',p,t));else{
      const title=button(t.nombre,'task-title',()=>{if(!blocked){rename={kind:'task',id:t.id};creatingTask=false;creatingProject=false;renderAll();}});title.title='Cambiar nombre de la tarea';title.disabled=blocked;row.append(title,el('span','state-label '+t.estado,status[t.estado].label));
      const more=ib('more','Opciones de '+t.nombre,e=>taskMenu(p,t,e.currentTarget));row.append(more);card.addEventListener('contextmenu',e=>{if(e.target.closest('textarea,input'))return;e.preventDefault();taskMenu(p,t,more,{x:e.clientX,y:e.clientY});});
    }
    card.append(row);
    if(isOpen){const desc=el('div','task-desc');const label=el('label','desc-label','DESCRIPCIÓN');const ta=el('textarea');ta.id='desc-'+t.id;label.htmlFor=ta.id;ta.value=t.descripcion;ta.placeholder='Escribe aquí la descripción de la tarea…';ta.disabled=blocked;desc.append(label,ta,el('p','desc-note','Los cambios se guardan automáticamente.'));
      ta.addEventListener('input',()=>{const v=ta.value;change(d=>{d.proyectos.find(x=>x.id===p.id).tareas.find(x=>x.id===t.id).descripcion=v;},{render:false});});card.append(desc);
    }
    if(!blocked&&!rename)wireDrag(card,{kind:'task',id:t.id,projectId:p.id},grip);return card;
  }
  const matchText=(s,q)=>s.normalize('NFD').replace(/\p{Diacritic}/gu,'').toLocaleLowerCase('es').includes(q);
  function renderSearch(c){
    const q=query.trim().normalize('NFD').replace(/\p{Diacritic}/gu,'').toLocaleLowerCase('es');const matches=[];let total=0;
    for(const p of data.proyectos){const own=matchText(p.nombre,q);const tasks=p.tareas.filter(t=>matchText(t.nombre,q)||matchText(t.descripcion,q));if(own||tasks.length){matches.push({p,tasks,own});total+=tasks.length+(own?1:0);}}
    const head=el('div','project-heading');const copy=el('div','heading-copy');copy.append(el('p','eyebrow','Búsqueda global'),el('h1','','Resultados de búsqueda'),el('p','subtitle',`${total} ${total===1?'coincidencia':'coincidencias'}`));head.append(copy);c.append(head);
    if(!matches.length){c.append(emptyBlock('search','Sin resultados','Prueba con otro nombre o palabra.'));return;}
    for(const {p,tasks} of matches){const group=el('section','search-group');group.append(button(p.nombre,'search-group-title',()=>selectProject(p.id),'folder'));
      for(const t of tasks){const b=button('','search-result',()=>selectProject(p.id,t.id));const si=el('span','status-icon '+t.estado);si.append(icon(status[t.estado].icon));const tc=el('span','result-copy');tc.append(el('strong','',t.nombre));if(t.descripcion)tc.append(el('small','',t.descripcion));b.append(si,tc,el('span','result-status '+t.estado,status[t.estado].label));group.append(b);}c.append(group);}
  }
  function renderAll(){closeMenu(false);renderSidebar();renderContent();updateStatus();}
  function closeMenu(focus=false){if(!$('menu').hidden){$('menu').hidden=true;if(focus&&menuAnchor?.isConnected)menuAnchor.focus();}menuAnchor=null;}
  function openMenu(anchor,items,pos){
    const menu=$('menu');menu.replaceChildren();menuAnchor=anchor;for(const item of items){if(!item){menu.append(el('div','menu-separator'));continue;}const b=button(item.label,item.danger?'danger-text':'',()=>{closeMenu(false);item.action();},item.icon);b.disabled=!!item.disabled;if(item.current)b.append(el('span','current','✓'));menu.append(b);}menu.hidden=false;const r=anchor.getBoundingClientRect();const rect=menu.getBoundingClientRect();const left=pos?.x??r.right-rect.width;const top=pos?.y??r.bottom+4;menu.style.left=Math.max(6,Math.min(left,innerWidth-rect.width-6))+'px';menu.style.top=Math.max(6,Math.min(top,innerHeight-rect.height-6))+'px';menu.querySelector('button:not(:disabled)')?.focus();
  }
  function reorderItem(kind,id,pid,delta){change(d=>{const arr=kind==='project'?d.proyectos:d.proyectos.find(p=>p.id===pid).tareas;const i=arr.findIndex(x=>x.id===id);const j=i+delta;if(i>=0&&j>=0&&j<arr.length){const [x]=arr.splice(i,1);arr.splice(j,0,x);}});}
  function projectMenu(p,anchor,pos){const i=data.proyectos.findIndex(x=>x.id===p.id);openMenu(anchor,[{label:'Cambiar nombre',disabled:blocked,action:()=>{rename={kind:'project',id:p.id};creatingProject=false;creatingTask=false;renderAll();}},{label:'Subir',disabled:blocked||i===0,action:()=>reorderItem('project',p.id,null,-1)},{label:'Bajar',disabled:blocked||i===data.proyectos.length-1,action:()=>reorderItem('project',p.id,null,1)},null,{label:'Eliminar proyecto',danger:true,disabled:blocked,action:()=>deleteProject(p)}],pos);}
  function taskMenu(p,t,anchor,pos){const i=p.tareas.findIndex(x=>x.id===t.id);openMenu(anchor,[{label:'Cambiar nombre',disabled:blocked,action:()=>{rename={kind:'task',id:t.id};creatingTask=false;creatingProject=false;renderAll();}},{label:'Editar descripción',disabled:blocked,action:()=>{expanded.add(t.id);renderContent();[...document.querySelectorAll('.task-card')].find(x=>x.dataset.id===t.id)?.querySelector('textarea')?.focus();}},{label:'Mover a otro proyecto',disabled:blocked||data.proyectos.length<2,action:()=>moveTask(p,t)},{label:'Subir',disabled:blocked||i===0,action:()=>reorderItem('task',t.id,p.id,-1)},{label:'Bajar',disabled:blocked||i===p.tareas.length-1,action:()=>reorderItem('task',t.id,p.id,1)},null,{label:'Eliminar tarea',danger:true,disabled:blocked,action:()=>deleteTask(p,t)}],pos);}
  function stateMenu(p,t,anchor){openMenu(anchor,S.STATES.map(s=>({label:status[s].label,icon:status[s].icon,current:t.estado===s,action:()=>{if(s!==t.estado)change(d=>{d.proyectos.find(x=>x.id===p.id).tareas.find(x=>x.id===t.id).estado=s;});}})));}
  function showDialog({title,message,confirm='Aceptar',danger=false,field,action}){
    closeMenu(false);$('dialog-title').textContent=title;$('dialog-message').textContent=message;$('dialog-fields').replaceChildren();if(field)$('dialog-fields').append(field);const yes=$('dialog-confirm');yes.textContent=confirm;yes.className='button '+(danger?'danger':'primary');dialogAction=action;$('dialog').showModal();(field?.querySelector('select,input')||$('dialog-cancel')).focus();
  }
  function deleteProject(p){const n=p.tareas.length;showDialog({title:'Eliminar proyecto',message:`¿Deseas eliminar «${p.nombre}»?\n${n?`También se ${n===1?'eliminará su única tarea':'eliminarán sus '+n+' tareas'}, incluidas sus descripciones.`:'Este proyecto no contiene tareas.'}\nEsta acción no se puede deshacer.`,confirm:'Eliminar',danger:true,action:()=>{if(change(d=>{d.proyectos=d.proyectos.filter(x=>x.id!==p.id);},{render:false})){rename=null;creatingTask=false;creatingProject=false;filter='all';rememberSelection();renderAll();}}});}
  function deleteTask(p,t){showDialog({title:'Eliminar tarea',message:`¿Deseas eliminar «${t.nombre}» y su descripción?\nEsta acción no se puede deshacer.`,confirm:'Eliminar',danger:true,action:()=>{if(change(d=>{const pp=d.proyectos.find(x=>x.id===p.id);pp.tareas=pp.tareas.filter(x=>x.id!==t.id);})){expanded.delete(t.id);}}});}
  function moveTask(p,t){const field=el('div');const label=el('label','','Proyecto de destino');label.htmlFor='move-destination';const select=el('select');select.id='move-destination';for(const other of data.proyectos.filter(x=>x.id!==p.id)){const opt=el('option','',other.nombre);opt.value=other.id;select.append(opt);}field.append(label,select);showDialog({title:'Mover tarea',message:`Mover «${t.nombre}» a otro proyecto. Se conservarán su descripción y estado.`,confirm:'Mover',field,action:()=>{if(change(d=>{const a=d.proyectos.find(x=>x.id===p.id),b=d.proyectos.find(x=>x.id===select.value);const i=a.tareas.findIndex(x=>x.id===t.id);if(!b||i<0)throw new Error('No se encontró el destino o la tarea.');b.tareas.push(a.tareas.splice(i,1)[0]);})){expanded.delete(t.id);}}});}
  function clearDrop(){document.querySelectorAll('.drop-before,.drop-after').forEach(e=>e.classList.remove('drop-before','drop-after'));}
  function wireDrag(target,info,handle){
    handle.draggable=true;handle.addEventListener('dragstart',e=>{if(e.target.closest('button,input,textarea')&&handle===target&&e.target.closest('.icon-button')){e.preventDefault();return;}drag=info;e.dataTransfer.effectAllowed='move';e.dataTransfer.setData('text/plain',info.id);target.classList.add('dragging');closeMenu(false);});
    handle.addEventListener('dragend',()=>{drag=null;clearDrop();document.querySelectorAll('.dragging').forEach(e=>e.classList.remove('dragging'));});
    const compatible=()=>drag&&drag.kind===info.kind&&drag.id!==info.id&&drag.projectId===info.projectId;
    target.addEventListener('dragover',e=>{if(!compatible())return;e.preventDefault();e.dataTransfer.dropEffect='move';clearDrop();target.classList.add(e.clientY<target.getBoundingClientRect().top+target.getBoundingClientRect().height/2?'drop-before':'drop-after');});
    target.addEventListener('dragleave',e=>{if(!target.contains(e.relatedTarget))target.classList.remove('drop-before','drop-after');});
    target.addEventListener('drop',e=>{if(!compatible())return;e.preventDefault();const source=drag.id,after=e.clientY>=target.getBoundingClientRect().top+target.getBoundingClientRect().height/2;drag=null;clearDrop();change(d=>{const arr=info.kind==='project'?d.proyectos:d.proyectos.find(p=>p.id===info.projectId).tareas;const i=arr.findIndex(x=>x.id===source);if(i<0)return;const [item]=arr.splice(i,1);const j=arr.findIndex(x=>x.id===info.id);arr.splice(j+(after?1:0),0,item);});});
  }
  function download(text,filename){const blob=new Blob([text],{type:'application/json;charset=utf-8'});const url=URL.createObjectURL(blob);const a=el('a');a.href=url;a.download=filename;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),2000);}
  const stamp=()=>new Date().toISOString().replace(/[:.]/g,'-');
  function exportData(){if(damaged){if(raw!==null)download(raw,'datos-originales-'+stamp()+'.json');return;}download(JSON.stringify(data,null,2),'mis-proyectos-'+stamp()+'.json');prefs.backupAt=new Date().toISOString();prefs.backupSignature=currentSignature();persistPrefs();updateStatus();}
  async function importFile(file){
    if(!file)return;let imported;try{const text=await file.text();imported=S.validate(JSON.parse(text.replace(/^\uFEFF/,'')));}catch(e){showDialog({title:'JSON no válido',message:'No se modificaron los datos actuales.\n'+e.message,confirm:'Cerrar',action:()=>{}});return;}
    const n=imported.proyectos.length,t=imported.proyectos.reduce((a,p)=>a+p.tareas.length,0);
    showDialog({title:'Importar JSON',message:`El archivo contiene ${n} ${n===1?'proyecto':'proyectos'} y ${t} ${t===1?'tarea':'tareas'}.\nReemplazará todos los datos locales actuales. Si existen datos guardados, se solicitará primero una descarga de respaldo.`,confirm:'Importar y reemplazar',danger:true,action:()=>{
      if(blocked&&!damaged){setIssue('Recarga los datos antes de importar para no sobrescribir cambios externos.',true);return;}
      // Do not change the stored revision used by the conflict check.
      if(raw!==null)download(damaged?raw:JSON.stringify(data,null,2),'respaldo-antes-de-importar-'+stamp()+'.json');
      if(change(d=>{d.version=imported.version;d.proyectos=imported.proyectos;},{render:false,allowRestore:damaged})){expanded.clear();rename=null;creatingTask=false;creatingProject=false;filter='all';clearSearch();selected=data.proyectos[0]?.id||null;rememberSelection();renderAll();}
    }});
  }
  $('add-project').addEventListener('click',beginProject);$('toggle-sidebar').addEventListener('click',()=>{collapsed=!collapsed;applySidebar();if(!matchMedia('(max-width:760px)').matches){prefs.collapsed=collapsed;persistPrefs();}});$('theme').addEventListener('click',()=>applyTheme(prefs.theme==='dark'?'light':'dark'));
  $('search').addEventListener('input',()=>{query=$('search').value;$('clear-search').hidden=!query;creatingProject=false;creatingTask=false;rename=null;closeMenu(false);renderAll();});$('clear-search').addEventListener('click',()=>{clearSearch();renderAll();$('search').focus();});
  $('import').addEventListener('click',()=>$('file-input').click());$('file-input').addEventListener('change',e=>{const f=e.target.files[0];e.target.value='';importFile(f);});$('export').addEventListener('click',exportData);$('raw-backup').addEventListener('click',()=>{if(raw!==null)download(raw,'datos-originales-'+stamp()+'.json');});
  $('recover').addEventListener('click',()=>{if(!confirm('¿Recargar los datos guardados? Se descartarán los cambios que no se hayan podido guardar.'))return;load();rename=null;creatingTask=false;creatingProject=false;expanded.clear();filter='all';renderAll();});
  $('dialog-cancel').addEventListener('click',()=>$('dialog').close());$('dialog-form').addEventListener('submit',e=>{e.preventDefault();const fn=dialogAction;$('dialog').close();dialogAction=null;fn?.();});$('dialog').addEventListener('cancel',()=>{dialogAction=null;});
  document.addEventListener('pointerdown',e=>{if(!$('menu').hidden&&!$('menu').contains(e.target)&&!menuAnchor?.contains(e.target))closeMenu(false);});window.addEventListener('resize',()=>closeMenu(false));$('main').addEventListener('scroll',()=>closeMenu(false));$('sidebar').addEventListener('scroll',()=>closeMenu(false));
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('menu').hidden){e.preventDefault();closeMenu(true);return;}if(!$('menu').hidden&&['ArrowDown','ArrowUp','Home','End'].includes(e.key)){const bs=[...$('menu').querySelectorAll('button:not(:disabled)')];if(!bs.length)return;e.preventDefault();const i=bs.indexOf(document.activeElement);bs[e.key==='Home'?0:e.key==='End'?bs.length-1:(i+(e.key==='ArrowDown'?1:-1)+bs.length)%bs.length].focus();return;}if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();$('search').focus();$('search').select();}else if(e.key==='Escape'&&document.activeElement===$('search')&&query){clearSearch();renderAll();}});
  $('splitter').addEventListener('pointerdown',e=>{if(e.button!==0)return;e.preventDefault();const sp=e.currentTarget;sp.setPointerCapture(e.pointerId);document.body.classList.add('resizing');const move=ev=>setWidth(ev.clientX-$('workspace').getBoundingClientRect().left);const end=()=>{sp.removeEventListener('pointermove',move);sp.removeEventListener('lostpointercapture',end);document.body.classList.remove('resizing');persistPrefs();};sp.addEventListener('pointermove',move);sp.addEventListener('lostpointercapture',end);});$('splitter').addEventListener('keydown',e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();setWidth((prefs.width||280)+(e.key==='ArrowLeft'?-10:10));persistPrefs();}});
  window.addEventListener('storage',e=>{if((e.key===S.KEY||e.key===null)&&e.newValue!==raw){setIssue('Los datos guardados cambiaron en otra pestaña. Recarga antes de continuar para no sobrescribirlos.',true);}});
  load();applyTheme(prefs.theme||'dark');setWidth(prefs.width);applySidebar();renderAll();
})();

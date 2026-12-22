const paths={home:'<path d="M3 11 12 3l9 8M5 10v11h14V10M9 21v-7h6v7"/>',pin:'<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',wifi:'<path d="M2 8a16 16 0 0 1 20 0M5 12a11 11 0 0 1 14 0m-11 4a6 6 0 0 1 8 0"/><circle cx="12" cy="20" r="1"/>',info:'<circle cx="12" cy="12" r="10"/><path d="M12 11v6m0-10h.01"/>',rules:'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6m-6 4h6m-6 4h4"/>',emergency:'<path d="M8 17V9a4 4 0 0 1 8 0v8M5 17h14v4H5zM12 1v2M3 6l2 2m16-2-2 2"/>',recycle:'<path d="m9 4 3-2 4 6m-1-4 1 4-4 1M20 11l2 4-4 6h-6m3-3-3 3 3 2M8 21H4l-2-5 4-7m-4 2 4-2 2 4"/>',transport:'<rect x="5" y="3" width="14" height="15" rx="3"/><path d="M5 11h14M8 21l2-3m6 0 2 3M8 15h1m6 0h1"/>',shop:'<path d="M2 3h3l3 13h11l3-10H6"/><circle cx="9" cy="21" r="1"/><circle cx="18" cy="21" r="1"/>',pharmacy:'<path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z"/>',food:'<path d="M4 3v6a3 3 0 006 0V3M7 3v18M17 3c-3 3-3 8 0 9h3M20 3v18"/>',laundry:'<rect x="4" y="2" width="16" height="20" rx="2"/><circle cx="12" cy="14" r="5"/><path d="M4 7h16M7 5h1"/>',gym:'<path d="M2 10v4m3-7v10m3-12v14m8-14v14m3-12v10m3-7v4M8 12h8"/>'};
function icon(key){return '<svg viewBox="0 0 24 24" aria-hidden="true">'+paths[key]+'</svg>'}
const keys=['transport','shop','pharmacy','food','laundry','gym'];
for(const el of document.querySelectorAll('[data-icon]'))el.innerHTML=icon(el.dataset.icon);
function render(lang){
 const d=LANG_DATA[lang], u=d.ui;
 document.documentElement.lang=lang; document.title=u.footer;
 document.querySelectorAll('[data-i18n]').forEach(el=>el.textContent=u[el.dataset.i18n]);
 document.querySelector('.language-picker').setAttribute('aria-label',u.language);
 document.querySelectorAll('[data-lang]').forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.lang===lang)));
 for(const k of ['address','ssid','password'])document.getElementById(k).textContent=d[k]??GUEST_DATA[k];
 const location=new URL(GUEST_DATA.location);location.searchParams.set('hl',lang);document.getElementById('location').href=location.href;
 for(const id of ['categories','waste','rules','emergency'])document.getElementById(id).replaceChildren();
 document.getElementById('waste').setAttribute('aria-label',u.wasteAria);
for(const [i,c] of GUEST_DATA.categories.entries()){const a=document.createElement('a');a.className='tile';const url=new URL(c.url);url.searchParams.set("hl",lang);a.href=url.href;a.target='_blank';a.rel='noopener';a.innerHTML=icon(keys[i]);const name=document.createElement('span');name.textContent=d.categories?.[i]??c.name;const hint=document.createElement('small');hint.textContent=u.mapHint;a.append(name,hint);document.getElementById('categories').append(a);}

for(const [i,item] of GUEST_DATA.waste.entries()){
 const card=document.createElement('figure');card.className='waste-card';
 const img=document.createElement('img');img.src=item.image;img.alt='';img.width=380;img.height=745;
 const label=document.createElement('figcaption');label.textContent=d.waste?.[i]??item.name;
 card.append(img,label);document.getElementById('waste').append(card);
}

for(const rule of (d.rules??GUEST_DATA.rules)){
 const li=document.createElement('li');li.textContent=rule;document.getElementById('rules').append(li);
}

for(const [i,item] of GUEST_DATA.emergency.entries()){
 const li=document.createElement('li');
 const link=document.createElement('a');link.href='tel:'+item.number;link.className='emergency-link';link.textContent=item.number;
 const label=document.createElement('span');label.textContent=d.emergency?.[i]??item.name;
 li.append(link,label);document.getElementById('emergency').append(li);
}

}
document.querySelectorAll('[data-lang]').forEach(el=>el.addEventListener('click',()=>render(el.dataset.lang)));
render('it');

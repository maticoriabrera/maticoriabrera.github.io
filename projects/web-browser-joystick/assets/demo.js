"use strict";
(() => {
  // A deliberately local exercise. It never uses window.history, adds an
  // extension, changes the host page's settings or visits another website.
  const es = document.documentElement.lang === "es";
  const copy = document.querySelector("[data-copy]");
  if (copy) {
    copy.addEventListener("click", async () => {
      const code = document.getElementById(copy.dataset.copy);
      const feedback = document.querySelector("[data-copy-feedback]");
      const original = es ? "Copiar" : "Copy";
      if (!code) return;
      try {
        await navigator.clipboard.writeText(code.textContent.trim());
        copy.textContent = es ? "Copiado" : "Copied";
        feedback.textContent = es ? "Dirección copiada." : "Address copied.";
      } catch {
        const selection = window.getSelection(), range = document.createRange();
        range.selectNodeContents(code);
        selection.removeAllRanges();
        selection.addRange(range);
        copy.textContent = es ? "Seleccionado" : "Selected";
        feedback.textContent = es ? "Copia el texto seleccionado." : "Copy the selected text.";
      }
      window.setTimeout(() => { copy.textContent = original; }, 2000);
    });
  }
  const demo = document.querySelector("[data-demo]");
  if (!demo) return;
  const $ = sel => demo.querySelector(sel);
  const viewport = $(".demo-window");
  const scroller = $("[data-demo-scroll]");
  const drawer = $("[data-demo-drawer]");
  const menuToggle = $("[data-toggle-menu]");
  const joystick = $("[data-joystick]");
  const modeSwitch = $("[data-mode-switch]");
  const center = $("[data-center]");
  const mini = $("[data-expand]");
  const title = $("[data-demo-title]");
  const crumb = $("[data-demo-breadcrumb]");
  const feedback = $("[data-feedback]");
  const words = es ? {
    page: "Página", elements: "Elementos", homeTitle: "Una nueva forma de explorar la web",
    screens: {home:"Inicio",news:"Noticias",technology:"Tecnología",culture:"Cultura"},
    titles: {home:"Una nueva forma de explorar la web",news:"Noticias y actualidad",technology:"Tecnología cotidiana",culture:"Cultura y lecturas"},
    message: {page:"Modo Página: las flechas desplazan el contenido o recorren el historial de la demo.",
      elements:"Modo Elementos: selecciona un control y pulsa el centro.", open:"Menú abierto. Usa las flechas para recorrer sus opciones.",
      close:"Menú cerrado.", edge:"No hay otro elemento en esa dirección.", end:"No hay más contenido en esa dirección.",
      history:"No hay otra página en el historial de esta demo.", reset:"", compact:"Toca el control minimizado para desplegarlo.",
      selected:"Elemento seleccionado", loaded:"Página de ejemplo: "}
  } : {
    page:"Page", elements:"Elements", homeTitle:"A new way to explore the web",
    screens:{home:"Home",news:"News",technology:"Technology",culture:"Culture"},
    titles:{home:"A new way to explore the web",news:"News and updates",technology:"Everyday technology",culture:"Culture and reading"},
    message:{page:"Page mode: scroll the content or navigate the demo history.",
      elements:"Elements mode: select a control and press the center.",open:"Menu open. Use the directions to explore its options.",
      close:"Menu closed.",edge:"There is no other element in that direction.",end:"There is no more content in that direction.",
      history:"There is no other page in this demo’s history.",reset:"",compact:"Tap the minimized controller to expand it.",
      selected:"Selected element",loaded:"Example page: "}
  };
  let mode="page", selected=null, stack=["home"], stackIndex=0;
  let holdTimer=0, repeatTimer=0, held=false, suppressClick=false;
  const say = val => {feedback.textContent=val;};
  function rect(e) {
    const r=e.getBoundingClientRect(), v=viewport.getBoundingClientRect();
    if(r.width<2||r.height<2||r.bottom<=v.top||r.top>=v.bottom||r.right<=v.left||r.left>=v.right)return null;
    return {x:r.left+r.width/2,y:r.top+r.height/2,el:e};
  }
  function candidates() {
    const root=drawer.hidden?scroller:drawer;
    return [...root.querySelectorAll("[data-demo-select]")].map(rect).filter(Boolean);
  }
  function select(e) {
    if(selected) selected.removeAttribute("data-selected");
    selected=e||null;
    if(selected) {
      selected.setAttribute("data-selected","true");
      const name=selected.getAttribute("aria-label")||selected.textContent.trim();
      say(words.message.selected+": "+name);
    }
  }
  function setMode(next,announce=true) {
    mode=next;
    joystick.dataset.mode=mode;
    modeSwitch.textContent=words[mode];
    modeSwitch.setAttribute("aria-pressed",String(mode==="elements"));
    if(mode==="page") {
      center.textContent="●";select(null);
      if(announce)say(words.message.page);
    } else {
      center.textContent="✓";
      select(drawer.hidden?menuToggle:drawer.querySelector(".drawer-option"));
      if(announce)say(words.message.elements);
    }
  }
  function setDrawer(open,announce=true) {
    drawer.hidden=!open;
    menuToggle.setAttribute("aria-expanded",String(open));
    if(mode==="elements")select(open?drawer.querySelector(".drawer-option"):menuToggle);
    if(announce)say(open?words.message.open:words.message.close);
  }
  function displayScreen(name) {
    title.textContent=words.titles[name];
    crumb.textContent=words.screens[name];
    scroller.scrollTop=0;
    setDrawer(false,false);
    setMode("page",false);
    say(words.message.loaded+words.screens[name]);
  }
  function navigateScreen(name) {
    if(!(name in words.screens))return;
    if(stack[stackIndex]!==name){
      stack=stack.slice(0,stackIndex+1);stack.push(name);stackIndex=stack.length-1;
    }
    displayScreen(name);
  }
  function scrollDemo(dir) {
    const target=drawer.hidden?scroller:drawer;
    const before=target.scrollTop;
    target.scrollTop+=dir==="up"?-72:72;
    if(target.scrollTop===before)say(words.message.end);
  }
  function navigate(dir) {
    const origin=selected&&rect(selected);
    if(!origin){select(candidates()[0]?.el);return;}
    const vertical=dir==="up"||dir==="down", sign=dir==="up"||dir==="left"?-1:1;
    let best=null,score=Infinity;
    for(const c of candidates()) {
      if(c.el===selected)continue;
      const main=(vertical?c.y-origin.y:c.x-origin.x)*sign;
      if(main<5)continue;
      const cross=Math.abs(vertical?c.x-origin.x:c.y-origin.y);
      // Directional spatial selection within the visible demo.
      const cost=main+cross*2.7;
      if(cost<score){score=cost;best=c.el;}
    }
    if(best){select(best);return;}
    if(dir==="left"&&!drawer.hidden){setDrawer(false);return;}
    if(vertical&&drawer.hidden){const before=scroller.scrollTop;scrollDemo(dir);if(scroller.scrollTop!==before){const visible=candidates();if(visible.length)select(visible.find(c=>c.el!==menuToggle)?.el||visible[0].el);return;}}
    say(words.message.edge);
  }
  function action(dir) {
    if(mode==="elements"){
      if(dir==="center"){if(selected)selected.click();else select(candidates()[0]?.el);}
      else navigate(dir);
      return;
    }
    if(dir==="center"){setMode("elements");return;}
    if(dir==="up"||dir==="down"){scrollDemo(dir);return;}
    const next=stackIndex+(dir==="left"?-1:1);
    if(next<0||next>=stack.length){say(words.message.history);return;}
    stackIndex=next;displayScreen(stack[stackIndex]);
  }
  menuToggle.addEventListener("click",()=>setDrawer(drawer.hidden));
  $("[data-close-menu]").addEventListener("click",()=>setDrawer(false));
  for(const item of demo.querySelectorAll("[data-screen]"))item.addEventListener("click",()=>navigateScreen(item.dataset.screen));
  modeSwitch.addEventListener("click",()=>setMode(mode==="page"?"elements":"page"));
  $("[data-collapse]").addEventListener("click",()=>{
    setMode("page",false);joystick.hidden=true;mini.hidden=false;say(words.message.compact);
  });
  mini.addEventListener("click",()=>{joystick.hidden=false;mini.hidden=true;say(words.message.page);});
  function stopHold(){
    window.clearTimeout(holdTimer);window.clearInterval(repeatTimer);
    holdTimer=repeatTimer=0;
  }
  function pressControl(btn,dir){
    btn.addEventListener("pointerdown",e=>{
      if(!e.isPrimary||e.button!==0)return;
      stopHold();held=false;suppressClick=false;
      try{btn.setPointerCapture(e.pointerId);}catch{}
      if(dir==="center"&&mode==="elements"){
        holdTimer=window.setTimeout(()=>{held=true;setMode("page");},680);
      }else if(dir==="up"||dir==="down"){
        holdTimer=window.setTimeout(()=>{
          held=true;action(dir);repeatTimer=window.setInterval(()=>action(dir),200);
        },350);
      }
    });
    btn.addEventListener("pointerup",()=>{stopHold();suppressClick=held;held=false;});
    btn.addEventListener("pointercancel",()=>{stopHold();suppressClick=held;held=false;});
    btn.addEventListener("lostpointercapture",stopHold);
    btn.addEventListener("click",e=>{
      if(suppressClick&&e.detail!==0){suppressClick=false;return;}
      action(dir);
    });
  }
  for(const btn of demo.querySelectorAll("[data-dir]"))pressControl(btn,btn.dataset.dir);
  pressControl(center,"center");
  document.addEventListener("visibilitychange",()=>{if(document.hidden)stopHold();});
  window.addEventListener("blur",stopHold);
  $("[data-reset]").addEventListener("click",()=>{
    stopHold();held=false;suppressClick=false;stack=["home"];stackIndex=0;
    displayScreen("home");joystick.hidden=false;mini.hidden=true;say(words.message.reset);
  });
  setMode("page",false);
})();

(() => {
  "use strict";

  const workspace = document.getElementById("workspace");
  const footer = document.getElementById("footer");
  const notice = document.getElementById("notice");
  // Retener la selección previa de V1 si el diario aún existe en V2.
  const STORE_KEY = "newsview.preferences.v1";
  const seen = new Set();
  const diaries = (Array.isArray(window.DIARIOS) ? window.DIARIOS : []).filter(d => {
    if (!d || typeof d.id !== "string" || !d.id.trim() || seen.has(d.id) ||
        typeof d.nombre !== "string" || !d.nombre.trim()) return false;
    try {
      if (new URL(d.url).protocol !== "https:") return false;
    } catch { return false; }
    seen.add(d.id);
    return true;
  });
  const byId = new Map(diaries.map(d => [d.id, d]));

  function readPrefs() {
    try {
      return JSON.parse(localStorage.getItem(STORE_KEY)) || {};
    } catch { return {}; }
  }
  const saved = readPrefs();
  let activeId = byId.has(saved.single) ? saved.single : diaries[0]?.id;

  function persist() {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify({ single: activeId }));
    } catch {}
  }

  function el(tag, cls, text) {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text !== undefined) node.textContent = text;
    return node;
  }
  function button(label, cls, fn, aria) {
    const b = el("button", cls, label);
    b.type = "button";
    if (aria) b.setAttribute("aria-label", aria);
    b.addEventListener("click", fn);
    return b;
  }
  function link(d, cls, label) {
    const a = el("a", cls, label);
    a.href = d.url;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    a.setAttribute("aria-label", "Abrir " + d.nombre + " en una pestaña nueva");
    a.title = "Abrir " + d.nombre + " en una pestaña nueva";
    return a;
  }
  function addImage(container, d) {
    const fallback = () => container.replaceChildren(el("span", "card-fallback", d.nombre));
    if (typeof d.imagen !== "string" || !d.imagen.trim()) {
      fallback();
      return;
    }
    const img = el("img");
    img.alt = d.nombre;
    img.width = 1200;
    img.height = 630;
    img.decoding = "async";
    img.addEventListener("error", fallback, { once: true });
    img.src = d.imagen;
    container.append(img);
  }
  function announce(message) {
    notice.textContent = message;
  }

  function activate(id) {
    if (!byId.has(id) || id === activeId) return;
    const previousRail = footer.querySelector(".carousel");
    const previousScroll = previousRail ? previousRail.scrollLeft : 0;
    activeId = id;
    render(previousScroll);
    announce(byId.get(id).nombre + " seleccionado");
  }

  function createPane(d) {
    const pane = el("section", "pane");
    pane.setAttribute("aria-label", d.nombre);
    const bar = el("div", "pane-bar");
    const nameRow = el("div", "pane-name");
    nameRow.append(el("h1", "pane-title", d.nombre));
    const actions = el("div", "pane-actions");

    const frame = el("iframe");
    frame.title = "Portada de " + d.nombre;
    frame.src = d.url;
    frame.referrerPolicy = "strict-origin-when-cross-origin";
    frame.setAttribute("allowfullscreen", "");
    // El sitio externo conserva el control de sus cookies, suscripciones y navegación.
    const portada = button("Portada", "tool-btn", () => {
      frame.src = d.url;
      announce("Regresando a la portada de " + d.nombre);
    }, "Volver a la portada de " + d.nombre);
    portada.title = "Volver a la portada";
    actions.append(portada, link(d, "tool-btn", "Abrir sitio"));

    bar.append(nameRow, actions);
    pane.append(bar, frame);
    return pane;
  }

  function render(previousScroll = 0) {
    workspace.replaceChildren();
    footer.replaceChildren();
    footer.hidden = true;

    const active = byId.get(activeId);
    if (!active) {
      workspace.append(el("p", "empty", "No hay diarios configurados. Edita el archivo js/diarios.js."));
      return;
    }

    const grid = el("div", "pane-grid");
    grid.append(createPane(active));
    workspace.append(grid, el("p", "live-tip", "Si una portada no carga, utiliza «Abrir sitio»."));

    // El único diario en directo es el activo; el resto son imágenes locales.
    const others = diaries.filter(d => d.id !== activeId);
    if (others.length) {
      footer.hidden = false;
      const rail = el("nav", "carousel");
      rail.setAttribute("aria-label", "Cambiar diario");
      rail.tabIndex = 0;
      others.forEach(d => {
        const card = button("", "carousel-card", () => activate(d.id), "Visualizar " + d.nombre);
        card.title = d.nombre;
        addImage(card, d);
        rail.append(card);
      });
      footer.append(rail);
      rail.scrollLeft = previousScroll;
    }
    persist();
  }

  render();
})();

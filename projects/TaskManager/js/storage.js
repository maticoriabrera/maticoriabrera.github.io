'use strict';
// All persistent project data is one JSON string. No network or file-system writes.
window.ProjectStore = (() => {
  const KEY = 'mis-proyectos.v1.data';
  const PREF_KEY = 'mis-proyectos.v1.preferences';
  const STATES = ['en_curso', 'en_pausa', 'finalizado'];
  const empty = () => ({ version: 1, proyectos: [] });
  const normalize = s => s.trim().normalize('NFC').toLocaleLowerCase('es');
  const fail = msg => { throw new Error(msg); };
  function validate(value) {
    if (!value || typeof value !== 'object' || value.version !== 1 || !Array.isArray(value.proyectos)) fail('Formato JSON no reconocido. Se esperaba la versión 1 con una lista de proyectos.');
    const ids = new Set(), names = new Set();
    const id = (v, context) => {
      if (typeof v !== 'string' || !v.trim() || ids.has(v)) fail('Identificador vacío, inválido o duplicado: ' + context + '.');
      ids.add(v); return v;
    };
    const name = (v, context) => {
      if (typeof v !== 'string' || !v.trim()) fail('Nombre vacío o inválido: ' + context + '.');
      return v.trim();
    };
    const proyectos = value.proyectos.map((p, i) => {
      if (!p || typeof p !== 'object' || !Array.isArray(p.tareas)) fail(`Proyecto ${i+1}: faltan las tareas.`);
      const nombre = name(p.nombre, `proyecto ${i+1}`);
      const key = normalize(nombre);
      if (names.has(key)) fail('Nombre de proyecto duplicado: ' + nombre + '.');
      names.add(key);
      return {id: id(p.id, nombre), nombre, tareas: p.tareas.map((t, j) => {
        if (!t || typeof t !== 'object' || typeof t.descripcion !== 'string' || !STATES.includes(t.estado)) fail(`Tarea ${j+1} del proyecto ${nombre}: descripción o estado inválido.`);
        return {id: id(t.id, `tarea ${j+1}`), nombre: name(t.nombre, `tarea ${j+1}`), descripcion: t.descripcion, estado: t.estado};
      })};
    });
    return {version: 1, proyectos};
  }
  function parse(raw) { return raw === null ? empty() : validate(JSON.parse(raw)); }
  function load() { const raw = localStorage.getItem(KEY); return {raw, data: parse(raw)}; }
  function save(data, expected) {
    const raw = JSON.stringify(validate(data));
    if (localStorage.getItem(KEY) !== expected) {
      const e = new Error('Los datos cambiaron en otra pestaña. Recárgalos antes de continuar.'); e.code = 'CONFLICT'; throw e;
    }
    localStorage.setItem(KEY, raw); return raw;
  }
  function getPrefs() {try {return JSON.parse(localStorage.getItem(PREF_KEY)) || {};} catch {return {};}}
  function setPrefs(prefs) {try {localStorage.setItem(PREF_KEY, JSON.stringify(prefs));return true;} catch {return false;}}
  function newId() {
    if (typeof crypto.randomUUID === 'function') return crypto.randomUUID();
    return Array.from(crypto.getRandomValues(new Uint8Array(16)), x => x.toString(16).padStart(2,'0')).join('');
  }
  return {KEY, STATES, empty, normalize, validate, parse, load, save, getPrefs, setPrefs, newId};
})();

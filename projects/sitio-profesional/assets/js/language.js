/* V6. Entrada neutra: las versiones /es/, /it/ y /en/ nunca se redirigen.
   Prioridad: parámetro antiguo explícito > elección manual > navegador > inglés. */
(function () {
  'use strict';
  const supported = new Set(['es', 'it', 'en']);
  const storageKey = 'jmcb-professional-site.language-preference.v6';
  const pages = { index: 'index.html', consult: 'consultoria.html', digital: 'soluciones-digitales.html' };
  const page = pages[document.documentElement.dataset.page] || pages.index;

  function baseLanguage(value) {
    return typeof value === 'string' ? value.trim().toLowerCase().split(/[-_]/)[0] : '';
  }
  function browserLanguage() {
    const preferences = Array.isArray(navigator.languages) && navigator.languages.length
      ? navigator.languages : [navigator.language];
    for (const value of preferences) {
      const language = baseLanguage(value);
      if (supported.has(language)) return language;
    }
    return 'en';
  }
  try {
    const url = new URL(location.href);
    const explicit = baseLanguage(url.searchParams.get('lang'));
    let saved = '';
    try { saved = localStorage.getItem(storageKey) || ''; } catch {}
    const lang = supported.has(explicit) ? explicit : supported.has(saved) ? saved : browserLanguage();
    const target = new URL(lang + '/' + page, url);
    // Conservar los demás parámetros (campañas, referencias, etc.) y el fragmento.
    url.searchParams.delete('lang');
    target.search = url.search;
    target.hash = url.hash;
    if (target.href !== url.href) location.replace(target.href);
  } catch {
    // Si la navegación no estuviera disponible, queda el HTML español completo.
  }
})();

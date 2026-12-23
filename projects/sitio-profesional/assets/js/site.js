/* Selector de idioma y configuración de enlaces. Sin backend, cookies ni fetch. */
(function () {
  'use strict';
  const content = window.SITE_CONTENT || {};
  const configuredLinks = window.SITE_LINKS || {};
  const languages = ['es', 'en', 'it'];
  const storageKey = 'jmcb-professional-site.language';
  const page = document.documentElement.dataset.page || 'index';
  const titleKeys = {
    index: ['index.title', 'index.description'],
    consult: ['consult.meta', 'consult.description'],
    digital: ['digital.meta', 'digital.description']
  };
  const supported = value => languages.includes(value);
  let current = 'es';

  function getSaved() {
    try { return localStorage.getItem(storageKey); } catch { return null; }
  }
  function save(lang) {
    try { localStorage.setItem(storageKey, lang); } catch { /* Optional, query string still works. */ }
  }
  function initialLanguage() {
    const param = new URLSearchParams(location.search).get('lang');
    if (supported(param)) return param;
    const saved = getSaved();
    return supported(saved) ? saved : 'es';
  }
  function withLanguage(raw, lang) {
    try {
      const url = new URL(raw, location.href);
      url.searchParams.set('lang', lang);
      return url.href;
    } catch { return raw; }
  }
  function localizedText(lang, key) {
    return content[lang]?.[key] ?? content.es?.[key];
  }
  function setDisabledState(anchor, disabled, lang) {
    if (disabled) {
      anchor.removeAttribute('href');
      anchor.setAttribute('aria-disabled', 'true');
      anchor.setAttribute('title', localizedText(lang, 'link.unavailable') || '');
    } else {
      anchor.removeAttribute('aria-disabled');
      anchor.removeAttribute('title');
    }
  }
  const internalLinks = Array.from(document.querySelectorAll('a[data-internal]')).map(
    anchor => ({ anchor, original: anchor.getAttribute('href') })
  );
  function updateLinks(lang) {
    internalLinks.forEach(({ anchor, original }) => {
      if (original) anchor.setAttribute('href', withLanguage(original, lang));
    });
    document.querySelectorAll('a[data-link]').forEach(anchor => {
      const key = anchor.dataset.link;
      const raw = Object.prototype.hasOwnProperty.call(configuredLinks, key)
        ? configuredLinks[key]
        : anchor.getAttribute('href');
      const available = typeof raw === 'string' && raw.trim() !== '' && raw.trim() !== '#';
      let valid = false;
      if (available) {
        try {
          const url = new URL(raw, location.href);
          valid = ['http:', 'https:', 'mailto:', 'file:'].includes(url.protocol);
        } catch { valid = false; }
      }
      setDisabledState(anchor, !valid, lang);
      if (valid) anchor.setAttribute('href', key === 'portfolio' ? withLanguage(raw, lang) : raw);
      const project = anchor.dataset.projectName;
      if (project) {
        anchor.setAttribute('aria-label', (localizedText(lang, 'projects.link') || 'Explorar proyecto') + ': ' + project);
      }
    });
  }
  function setLanguage(lang, replaceUrl) {
    if (!supported(lang)) return;
    current = lang;
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach(node => {
      const value = localizedText(lang, node.dataset.i18n);
      if (typeof value === 'string') node.textContent = value;
    });
    document.querySelectorAll('[data-i18n-aria]').forEach(node => {
      const value = localizedText(lang, node.dataset.i18nAria);
      if (typeof value === 'string') node.setAttribute('aria-label', value);
    });
    document.querySelectorAll('[data-lang]').forEach(anchor => {
      if (anchor.dataset.lang === lang) anchor.setAttribute('aria-current','true');
      else anchor.removeAttribute('aria-current');
      anchor.setAttribute('href', withLanguage(location.href, anchor.dataset.lang));
    });
    const [titleKey, descriptionKey] = titleKeys[page] || titleKeys.index;
    const title = localizedText(lang, titleKey);
    if (title) document.title = title;
    const description = document.querySelector('meta[name="description"]');
    if (description && localizedText(lang, descriptionKey)) description.content = localizedText(lang, descriptionKey);
    updateLinks(lang);
    save(lang);
    if (replaceUrl) {
      // Avoid unnecessary navigation; the link fallback also works at file://.
      try { history.replaceState(null, '', withLanguage(location.href, lang)); } catch {}
    }
  }
  setLanguage(initialLanguage(), false);
  document.querySelectorAll('[data-lang]').forEach(anchor => {
    anchor.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button > 0) return;
      event.preventDefault();
      if (anchor.dataset.lang !== current) setLanguage(anchor.dataset.lang, true);
    });
  });
})();

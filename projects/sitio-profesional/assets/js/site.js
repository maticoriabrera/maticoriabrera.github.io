/* V6. Las páginas ya están traducidas en HTML. Este script conserva la
   preferencia manual, usa la configuración de enlaces y mejora Discord. */
(function () {
  'use strict';
  const content = window.SITE_CONTENT || {};
  const configuredLinks = window.SITE_LINKS || {};
  const languages = new Set(['es', 'it', 'en']);
  const storageKey = 'jmcb-professional-site.language-preference.v6';
  const lang = languages.has(document.documentElement.lang) ? document.documentElement.lang : 'es';
  const t = key => content[lang]?.[key] ?? content.es?.[key] ?? '';
  const own = (key) => Object.prototype.hasOwnProperty.call(configuredLinks, key);

  function save(language) {
    if (!languages.has(language)) return;
    try { localStorage.setItem(storageKey, language); } catch { /* La ruta explícita sigue funcionando. */ }
  }
  document.querySelectorAll('a[data-lang]').forEach(anchor => {
    anchor.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button > 0) return;
      save(anchor.dataset.lang);
      // Se navega al HTML localizado: no hay fragmentos traducidos solo por JS.
    });
  });
  function validLink(raw) {
    if (typeof raw !== 'string' || !raw.trim() || raw.trim() === '#') return false;
    try {
      return ['https:', 'http:', 'mailto:'].includes(new URL(raw, location.href).protocol);
    } catch { return false; }
  }
  function languageOnPortfolio(raw) {
    try {
      const url = new URL(raw, location.href);
      url.searchParams.set('lang', lang);
      return url.href;
    } catch { return raw; }
  }
  document.querySelectorAll('a[data-link]').forEach(anchor => {
    const key = anchor.dataset.link;
    if (key === 'discord') return; // Ver modo configurable más abajo.
    const raw = own(key) ? configuredLinks[key] : anchor.getAttribute('href');
    if (!validLink(raw)) {
      anchor.removeAttribute('href');
      anchor.setAttribute('aria-disabled', 'true');
      anchor.setAttribute('title', t('link.unavailable'));
    } else {
      anchor.removeAttribute('aria-disabled');
      if (anchor.getAttribute('title') === t('link.unavailable')) anchor.removeAttribute('title');
      anchor.setAttribute('href', key === 'portfolio' ? languageOnPortfolio(raw) : raw);
    }
    const project = anchor.dataset.projectName;
    if (project) anchor.setAttribute('aria-label', t('projects.link') + ': ' + project);
  });

  document.querySelectorAll('[data-link-label]').forEach(node => {
    const key = node.dataset.linkLabel;
    if (own(key)) node.textContent = String(configuredLinks[key] || '');
  });

  // Discord: el usuario confirmado puede compartirse sin enlaces inventados.
  // Al añadir una invitación válida o URL de perfil a SITE_LINKS.discord,
  // el mismo icono pasa automáticamente a abrir ese destino.
  const discord = document.querySelector('a[data-link="discord"]');
  const status = document.getElementById('discord-status');
  const statusMessage = document.getElementById('discord-status-message');
  const statusUsername = document.getElementById('discord-status-username');
  if (!discord || !status || !statusMessage || !statusUsername) return;
  const discordUrl = configuredLinks.discord;
  const username = String(configuredLinks.discordUsername || '').trim();
  if (validLink(discordUrl)) {
    discord.href = discordUrl;
    discord.removeAttribute('aria-disabled');
    discord.setAttribute('aria-label', 'Discord');
    discord.removeAttribute('title');
    return;
  }
  if (!username) {
    discord.removeAttribute('href');
    discord.setAttribute('aria-disabled', 'true');
    discord.title = t('link.unavailable');
    return;
  }
  discord.href = 'https://discord.com/app';
  discord.setAttribute('aria-label', t('social.discordCopy') + ' ' + username);
  discord.title = username;
  async function copy(value) {
    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        await navigator.clipboard.writeText(value);
        return true;
      }
    } catch { /* Fallback para file:// y casos sin permiso. */ }
    const field = document.createElement('textarea');
    field.value = value;
    field.setAttribute('readonly', '');
    Object.assign(field.style, { position: 'fixed', opacity: '0', inset: '0 auto auto 0' });
    document.body.appendChild(field);
    field.select();
    let copied = false;
    try { copied = document.execCommand('copy'); } catch {}
    field.remove();
    discord.focus({ preventScroll: true });
    return copied;
  }
  discord.addEventListener('click', async event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button > 0) return;
    event.preventDefault();
    let ok = false;
    try { ok = await copy(username); } catch {}
    statusMessage.textContent = t(ok ? 'social.discordCopied' : 'social.discordManual');
    statusUsername.textContent = username;
    status.hidden = false;
  });
})();

#!/usr/bin/env python3
"""Regenera las 9 páginas localizadas y las 3 entradas, sin dependencias.

No se ejecuta en GitHub Pages. Edita los textos en content.js, los destinos
en links.js y, para cambios estructurales, los tres HTML de la raíz.
"""
from pathlib import Path
from html import escape, unescape
import json
import re
from urllib.parse import urlparse, parse_qsl, urlencode, urlunparse
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parents[1]
# Al migrar a un dominio propio, cambia esta URL una sola vez y vuelve a ejecutar.
PUBLIC_BASE = 'https://maticoriabrera.github.io/projects/sitio-profesional/'
PAGES = {
    'index.html': ('index.title', 'index.description', 'index.ogDescription'),
    'consultoria.html': ('consult.meta', 'consult.description', 'consult.ogDescription'),
    'soluciones-digitales.html': ('digital.meta', 'digital.description', 'digital.ogDescription'),
}
LANGS = ('es', 'it', 'en')
LOCALES = {'es': 'es_AR', 'it': 'it_IT', 'en': 'en_GB'}
SOCIALS = [
    ('LinkedIn', 'linkedin', 'linkedin-in'), ('GitHub', 'github', 'github'),
    ('Instagram', 'instagram', 'instagram'), ('Facebook', 'facebook', 'facebook-f'),
    ('YouTube', 'youtube', 'youtube'), ('TikTok', 'tiktok', 'tiktok'),
    ('X', 'x', 'x-twitter'), ('Reddit', 'reddit', 'reddit'),
    ('Slack', 'slack', 'slack'), ('Snapchat', 'snapchat', 'snapchat'),
    ('Discord', 'discord', 'discord'), ('Telegram', 'telegram', 'telegram'),
    ('WhatsApp', 'whatsapp', 'whatsapp'), ('Gmail', 'contact', None),
]
GMAIL_PATH = 'M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z'

def read_object(name):
    text = (ROOT / 'assets/js' / name).read_text(encoding='utf-8')
    return json.loads(text[text.index('{'):text.rindex('}') + 1])

CONTENT = read_object('content.js')
LINKS = read_object('links.js')
GLYPHS = json.loads((ROOT / 'tools/social-glyphs.json').read_text(encoding='utf-8'))

def valid(url):
    return isinstance(url, str) and urlparse(url).scheme in ('http', 'https', 'mailto')

def public_url(filename, language=None):
    return PUBLIC_BASE + (language + '/' if language else '') + filename

def local_portfolio(url, lang):
    u = urlparse(url)
    query = [(k, v) for k, v in parse_qsl(u.query, keep_blank_values=True) if k != 'lang']
    query.append(('lang', lang))
    return urlunparse(u._replace(query=urlencode(query)))

def footer():
    result = ['<footer class="site-footer site-footer-social" aria-labelledby="social-title">',
              '  <h2 class="social-title" id="social-title" data-i18n="social.title">Mis Redes</h2>',
              '  <ul class="social-list">']
    for label, key, icon in SOCIALS:
        href = LINKS.get(key, '')
        title = ''
        if key == 'discord' and not valid(href):
            href = 'https://discord.com/app' if LINKS.get('discordUsername') else ''
            title = ' title="' + escape(str(LINKS.get('discordUsername', '')), quote=True) + '"'
        href_part = f' href="{escape(href, quote=True)}"' if valid(href) else ' aria-disabled="true"'
        target = '' if key == 'contact' else ' target="_blank" rel="noopener noreferrer"'
        graphic = (f'<span class="social-brand">&#x{GLYPHS[icon]:x};</span>' if icon
                   else '<svg viewBox="0 0 24 24" focusable="false"><path d="' + GMAIL_PATH + '"/></svg>')
        result.append(f'    <li><a class="social-link"{href_part} data-link="{key}"{target}{title}><span class="social-icon" aria-hidden="true">{graphic}</span><span>{label}</span></a></li>')
    result.extend(['  </ul>',
        '  <p class="social-copy-status" id="discord-status" role="status" hidden><span id="discord-status-message"></span> <code id="discord-status-username"></code> <a href="https://discord.com/app" target="_blank" rel="noopener noreferrer" data-i18n="social.discordOpen">Abrir Discord</a></p>',
        '  <p class="social-copyright" data-i18n="footer">© 2026. Todos los derechos reservados.</p>',
        '</footer>'])
    return '\n'.join(result)

def attribute(tag, name, value):
    """Update an attribute in a single opening tag; keep the rest intact."""
    pattern = r'\s' + re.escape(name) + r'="[^"]*"'
    if re.search(pattern, tag):
        if value is None:
            return re.sub(pattern, '', tag, count=1)
        return re.sub(pattern, lambda _: ' ' + name + '="' + escape(str(value), quote=True) + '"', tag, count=1)
    if value is None:
        return tag
    return tag[:-1] + ' ' + name + '="' + escape(str(value), quote=True) + '">'

def render(source, filename, lang, localized):
    data = CONTENT[lang]
    doc = source
    # Eliminar tags regenerables para permitir ejecutar el script varias veces.
    doc = re.sub(r'^[ \t]*<link rel="alternate" hreflang="[^"]+" href="[^"]+">[ \t]*\n?', '', doc, flags=re.M)
    doc = re.sub(r'^[ \t]*<meta property="og:locale:alternate" content="[^"]+">[ \t]*\n?', '', doc, flags=re.M)
    doc = re.sub(r'^[ \t]*<script src="assets/js/language\.js"></script>[ \t]*\n?', '', doc, flags=re.M)
    doc = re.sub(r'<html lang="[^"]+"', f'<html lang="{lang}"', doc, count=1)
    if filename == 'index.html':
        doc, count = re.subn(r'<footer\b[^>]*>.*?</footer>', lambda _: footer(), doc, count=1, flags=re.S)
        assert count == 1
    # Las claves identifican nodos de texto plano; fallar en caso de ausencias.
    doc = re.sub(r'(<[^<>]*\bdata-i18n="([^"]+)"[^<>]*>)([^<]*)(</[^>]+>)',
                 lambda m: m[1] + escape(data[m[2]], quote=False) + m[4], doc)
    doc = re.sub(r'(<[^<>]*\bdata-link-label="([^"]+)"[^<>]*>)([^<]*)(</[^>]+>)',
                 lambda m: m[1] + escape(str(LINKS.get(m[2], '')), quote=False) + m[4], doc)
    def aria(m):
        tag = m[0]
        key = re.search(r'data-i18n-aria="([^"]+)"', tag)[1]
        return attribute(tag, 'aria-label', data[key])
    doc = re.sub(r'<[^<>]*\bdata-i18n-aria="[^"]+"[^<>]*>', aria, doc)
    title_key, desc_key, ogdesc_key = PAGES[filename]
    doc = re.sub(r'<title>.*?</title>', '<title>' + escape(data[title_key]) + '</title>', doc, count=1)
    canonical = public_url(filename, lang if localized else None)
    img_name = 'og-profesional.png' if lang == 'es' else f'og-profesional-{lang}.png'
    attrs = {
        'name="description"': data[desc_key],
        'property="og:title"': data[title_key],
        'property="og:description"': data[ogdesc_key],
        'property="og:url"': canonical,
        'property="og:image"': PUBLIC_BASE + 'assets/img/' + img_name,
        'property="og:image:secure_url"': PUBLIC_BASE + 'assets/img/' + img_name,
        'property="og:image:alt"': data['og.alt'],
        'property="og:locale"': LOCALES[lang],
    }
    for key, value in attrs.items():
        doc, count = re.subn(r'(<meta ' + re.escape(key) + r' content=")[^"]*(">)',
                             lambda m: m[1] + escape(value, quote=True) + m[2], doc, count=1)
        assert count == 1, (filename, key)
    alternates = '\n'.join(f'  <link rel="alternate" hreflang="{l}" href="{public_url(filename, l)}">' for l in LANGS)
    alternates += f'\n  <link rel="alternate" hreflang="x-default" href="{public_url(filename)}">'
    doc = re.sub(r'<link rel="canonical" href="[^"]+">', lambda _: f'<link rel="canonical" href="{canonical}">\n{alternates}', doc, count=1)
    locale_alts = '\n'.join(f'  <meta property="og:locale:alternate" content="{LOCALES[l]}">' for l in LANGS if l != lang)
    doc = re.sub(r'(<meta property="og:locale" content="[^"]+">)', lambda m: m[1] + '\n' + locale_alts, doc, count=1)
    # Selector and internal links are static even without JS.
    nav = []
    for l in LANGS:
        href = ('../' if localized else '') + l + '/' + filename
        selected = ' aria-current="true"' if l == lang else ''
        nav.append(f'<a href="{href}" data-lang="{l}" lang="{l}" hreflang="{l}"{selected}>{l.upper()}</a>')
    nav_inner = '<span aria-hidden="true">·</span>'.join(nav)
    doc = re.sub(r'(<nav class="language-switch"[^>]*>).*?(</nav>)', lambda m: m[1]+'\n      '+nav_inner+'\n    '+m[2], doc, count=1, flags=re.S)
    def internal(m):
        tag = m[0]
        current = re.search(r'href="([^"]+)"', tag)[1].split('/')[-1]
        assert current in PAGES, current
        return attribute(tag, 'href', current if localized else 'es/' + current)
    doc = re.sub(r'<a\b[^<>]*\bdata-internal\b[^<>]*>', internal, doc)
    def external(m):
        tag = m[0]
        key = re.search(r'data-link="([^"]+)"', tag)[1]
        url = LINKS.get(key, '')
        if key == 'discord' and not valid(url) and LINKS.get('discordUsername'):
            url = 'https://discord.com/app'
        if key == 'portfolio' and valid(url):
            url = local_portfolio(url, lang)
        tag = attribute(tag, 'href', url if valid(url) else None)
        tag = attribute(tag, 'aria-disabled', None if valid(url) else 'true')
        project = re.search(r'data-project-name="([^"]+)"', tag)
        if project:
            tag = attribute(tag, 'aria-label', data['projects.link']+': '+unescape(project[1]))
        return tag
    doc = re.sub(r'<a\b[^<>]*\bdata-link="[^"]+"[^<>]*>', external, doc)
    if localized:
        # Solo rutas relativas de recursos; las URL públicas del head no cambian.
        doc = re.sub(r'(?<=[="\s,])assets/', '../assets/', doc)
    else:
        doc = doc.replace('  <link rel="stylesheet" href="assets/css/styles.css">', '  <script src="assets/js/language.js"></script>\n  <link rel="stylesheet" href="assets/css/styles.css">', 1)
    return re.sub(r"\n{3,}", "\n\n", doc)

def build():
    templates = {filename: (ROOT/filename).read_text(encoding='utf-8') for filename in PAGES}
    for lang in LANGS:
        (ROOT/lang).mkdir(exist_ok=True)
        for filename, source in templates.items():
            (ROOT/lang/filename).write_text(render(source, filename, lang, True), encoding='utf-8')
    for filename, source in templates.items():
        (ROOT/filename).write_text(render(source, filename, 'es', False), encoding='utf-8')
    ET.register_namespace('', 'http://www.sitemaps.org/schemas/sitemap/0.9')
    ET.register_namespace('xhtml', 'http://www.w3.org/1999/xhtml')
    ns = 'http://www.sitemaps.org/schemas/sitemap/0.9'
    xhtml = 'http://www.w3.org/1999/xhtml'
    root = ET.Element(f'{{{ns}}}urlset')
    for filename in PAGES:
        for lang in (*LANGS, None):
            url = ET.SubElement(root, f'{{{ns}}}url')
            ET.SubElement(url, f'{{{ns}}}loc').text = public_url(filename, lang)
            for alt in (*LANGS, None):
                ET.SubElement(url, f'{{{xhtml}}}link', {'rel':'alternate', 'hreflang':alt or 'x-default','href':public_url(filename, alt)})
    tree = ET.ElementTree(root)
    ET.indent(tree, space='  ')
    tree.write(ROOT/'sitemap.xml', encoding='utf-8', xml_declaration=True)
    print('12 HTML (3 entradas + 9 localizados) y sitemap generados.')

if __name__ == '__main__':
    build()

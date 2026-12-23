# Sitio profesional — Juan Matías Coria Brera
## Versión 6 · diciembre de 2026

Sitio profesional estático, independiente del portfolio. HTML5, CSS y
JavaScript sin frameworks, servidor de aplicaciones ni servicios externos
para determinar el idioma. Los recursos de diseño se sirven desde el propio
sitio.

### Novedades de la V6

- Detección del idioma del navegador en las entradas neutras.
- Español, italiano e inglés con HTML completo e independiente: traducciones
  disponibles aunque JavaScript esté desactivado.
- Selector ES · IT · EN, navegación entre páginas del mismo idioma y
  almacenamiento de la elección manual.
- Footer «Mis Redes» con **14** plataformas, solo en las páginas de inicio
  (no en consultoría ni en soluciones digitales). Iconos azules, adaptación
  a escritorio, tablet y móvil y copyright centrado.
- WhatsApp argentino, conservando el número confirmado; nuevo enlace de
  invitación de Discord confirmado por el titular. Se añaden las tres
  plataformas presentes en el portfolio publicado, Reddit, Slack y Snapchat.
- Metadatos de búsqueda y Open Graph localizados, enlaces hreflang
  recíprocos, x-default y sitemap. Imagen OG original en español e imágenes
  equivalentes en italiano e inglés.
- Se preservan las diez tarjetas de proyectos, todas las fotografías y
  variantes responsive de la V5, las páginas de consultoría y soluciones
  digitales, y el diálogo de contacto.

### Abrir y publicar

1. Extraer **todo** el contenido del ZIP conservando las subcarpetas.
2. Abrir `index.html`. Se recomienda Live Server de VS Code para simular
   el comportamiento de la publicación, especialmente la preferencia
   persistente de idioma. También funciona al abrir el archivo local.
3. Para publicar, sustituir el contenido de la carpeta existente
   `projects/sitio-profesional/` del repositorio GitHub Pages por el
   contenido del ZIP (no crear un nivel de carpeta adicional).

La ubicación confirmada del sitio sigue siendo:
`https://maticoriabrera.github.io/projects/sitio-profesional/`.
**No** sobrescribir el portfolio principal `https://maticoriabrera.github.io/`
ni las carpetas de los diez proyectos. Este ZIP contiene el sitio
profesional completo, no los archivos de los proyectos externos.
No requiere configurar dominio ni hosting nuevos.

### Estructura

```
index.html                  Entrada neutra y fallback en español
consultoria.html             Entrada neutra (consultoría)
soluciones-digitales.html    Entrada neutra (soluciones)
es/                         Tres documentos HTML en español
it/                         Tres documentos HTML en italiano
en/                         Tres documentos HTML en inglés
assets/css/styles.css        Diseño común + footer responsive
assets/js/content.js         Diccionario completo ES/IT/EN
assets/js/links.js           Destinos externos y datos visibles
assets/js/language.js        Detección y redirección de entradas neutras
assets/js/site.js            Preferencia manual y enlaces
assets/js/contact.js         Diálogo de contacto
assets/fonts/                Fuentes locales, iconos y licencias
assets/img/                  Imágenes y versiones responsive; Open Graph
tools/build_locales.py       Regeneración opcional del HTML y sitemap
tools/social-glyphs.json     Identificadores de la fuente de iconos
sitemap.xml                  URL localizadas y entradas neutras
.nojekyll                    Publicación estática sin Jekyll
```

### Detección y navegación de idioma

En las entradas de raíz, se evalúa en orden:

1. Una URL antigua con parámetro explícito `?lang=es`, `?lang=it` o
   `?lang=en` (también se admiten variantes como `es-AR`).
2. La última elección **manual** del visitante.
3. El primer idioma compatible de la lista ordenada
   `navigator.languages`. Se usa el código principal, por lo que todas
   las variantes regionales son contempladas: es-AR, es-ES, es-GQ, es-US,
   es-419, it-CH, en-AU, etc.
4. Inglés si ningún idioma preferido es compatible.

Si se accede directamente a una URL localizada (por ejemplo,
`/it/consultoria.html`), se respeta esa ruta, sin redirigir según el
navegador ni la elección guardada. Un enlace compartido no cambia la
preferencia permanente; elegir con el selector sí lo hace. Los enlaces
internos apuntan directamente a la versión correspondiente. Las antiguas
URL con `?lang=` siguen funcionando desde las entradas neutras; esta
redirección conserva los demás parámetros y el fragmento.

La preferencia utiliza `localStorage` con una clave nueva en V6. La V5
guardaba el idioma incluso cuando el usuario no lo había elegido; por eso
no se hereda automáticamente ese valor antiguo. La primera visita a V6
detectará el idioma, salvo que se abra un enlace localizado o explícito.
Si el almacenamiento está bloqueado, los enlaces localizados siguen
funcionando. No se consultan ubicación, IP, cookies ni servicios de terceros.

Si JavaScript está deshabilitado, las entradas neutras muestran el
contenido español completo y permiten ir a cualquier idioma mediante
enlaces HTML ordinarios. Todas las versiones traducidas son HTML completo.

### Redes sociales y contacto

El footer contiene, en este orden: LinkedIn, GitHub, Instagram, Facebook,
YouTube, TikTok, X, Reddit, Slack, Snapchat, Discord, Telegram, WhatsApp
y Gmail. Los destinos se obtuvieron de la sección social del portfolio
publicado, excepto WhatsApp y Discord, revisados con el titular. El
nuevo enlace de Discord (invitación al servidor Mati Coria Brera)
respondió HTTP 200 al comprobarlo; las invitaciones pueden caducar.
El enlace de Slack es el del espacio de trabajo que el titular publica
en su portfolio y puede exigir una cuenta o una invitación.

- `assets/js/links.js` permite modificar los destinos. Se abre una
  pestaña nueva para las redes y se conserva el mailto para Gmail.
- `whatsapp` y `whatsappLabel` definen el enlace y el dato que aparece en
  el diálogo de contacto. Cuando el nombre de usuario de WhatsApp permita
  generar enlaces, sustituir ambos valores (usar el enlace real generado
  por WhatsApp) y regenerar las páginas para que el número anterior no
  permanezca en el HTML.
- `discord` es la invitación actual; `discordUsername` es el nombre de
  usuario confirmado. Si se quita la invitación, el icono puede copiar el
  nombre y ofrecer acceso a Discord, en lugar de inventar una URL de
  perfil. Con JavaScript deshabilitado se conserva el acceso a Discord.
- Todos los enlaces y datos incluidos son públicos en el HTML/código
  cuando el sitio está publicado. No hay formularios ni envíos automáticos.

La ventana modal de contacto existente sigue disponible solo en index y en
sus versiones por idioma. Contiene Gmail, WhatsApp y LinkedIn, respeta el
idioma, tiene cierre con X, Escape y clic exterior, y devuelve el foco al
botón. Si no está disponible el diálogo nativo se conserva el contacto
directo por email.

### Cómo mantener el sitio sin duplicar trabajo

- Editar textos en `assets/js/content.js` (claves es/it/en).
- Editar enlaces en `assets/js/links.js`.
- Editar la estructura y los recursos en los tres HTML de la raíz.
- Regenerar las páginas estáticas con **Python 3**, opcionalmente, desde
  la raíz del proyecto:

```bash
python tools/build_locales.py
```

No requiere instalar paquetes. Genera las nueve versiones localizadas y
actualiza las entradas y el sitemap. No se ejecuta en GitHub Pages: las
páginas listas para publicar ya están incluidas. No editar las versiones
localizadas directamente si se desea conservar los cambios tras
regenerarlas. El script sincroniza también los href de respaldo sin JS y
los textos de contacto configurables. Si se modifica una URL sin ejecutar
el script, JavaScript utilizará el destino nuevo, pero el HTML estático
conservará el anterior hasta regenerar.

### Open Graph y SEO

Cada página localizada incluye HTML con títulos, descripciones, lang,
canonical, hreflang recíprocos y og:title/description/url/locale
correspondientes. Las tres entradas originales son x-default y dirigen
a las versiones localizadas al abrirse en un navegador con JavaScript.
Las URL canónicas localizadas utilizan `/es/index.html`,
`/it/index.html` y `/en/index.html` (rutas equivalentes para las otras
dos páginas). Las direcciones de carpeta con barra final funcionan
también en GitHub Pages.

Las imágenes OG son PNG cuadrados de 400 × 400 px: el original español
`og-profesional.png`, y las dos versiones localizadas
`og-profesional-it.png` y `og-profesional-en.png`. Cada previsualización
utiliza la imagen y los datos de su idioma; las entradas neutras
conservan la vista previa española. No depende de ejecutar JS.

El sitemap lista las 12 URL y las cuatro alternativas de cada página.
Después de publicar, probar las URL de los tres idiomas, las imágenes OG
y el sitemap. Verificar que el robots.txt de la raíz del dominio no bloquee
esta subcarpeta y enviar el sitemap en Google Search Console. No se añade
robots.txt en la subcarpeta para no interferir en otros proyectos.
La indexación y la vista previa real dependen de cada buscador/plataforma.

### Futuro dominio propio

El sitio no depende de la dirección actual para funcionar. Al mudar a un
dominio propio, establecer la URL final (https) en `PUBLIC_BASE` de
`tools/build_locales.py` y regenerar. Eso actualiza las URL públicas del
canonical, hreflang, Open Graph y sitemap. Las imágenes, estilos y
navegación interna usan rutas relativas. Si se reubica además el portfolio
o alguno de los proyectos, actualizar sus destinos en `links.js`.
Un dominio requiere registro y configuración de DNS/hosting aparte;
esta versión no registra ni configura dominios.
### Imágenes y adaptación a pantallas (V4 y V5)

La V4 mantiene las fotografías de la versión anterior y corrige su presentación. La V5 añade las dos fotografías ilustrativas de los nuevos proyectos siguiendo el mismo diseño. Los proyectos reservan una superficie 16:9 independiente de los atributos de altura de la imagen, respetando la composición horizontal. La cuadrícula pasa de cuatro columnas en escritorio a dos en tablet y una en móviles de hasta 520 px.

Todas las secciones comparten un marco centrado con un ancho máximo de 1480 px; en pantallas superiores, incluidas las configuraciones de zoom reducido, el exterior se presenta con un fondo azul grisáceo discreto, sin que los banners se extiendan fuera del marco. El pie se sitúa directamente después del contenido.

Las imágenes emplean picture, srcset y sizes para que el navegador elija un único candidato apropiado para el espacio disponible y la densidad de pantalla. Se reserva espacio antes de la carga. Los banners principales se descubren directamente en el HTML y tienen prioridad alta; las imágenes de proyectos, tarjetas y contacto utilizan carga diferida. En móvil se separa la imagen del texto de los banners y se utiliza un encuadre más compacto, sin modificar los textos.

- Cada proyecto conserva su WebP original de 836 × 470 y sus variantes de 320 × 180, 480 × 270 y 640 × 360.
- Los móviles de hasta 420 px seleccionan entre 320 y 480 px para los proyectos, incluso en pantallas de alta densidad; los de mayor ancho disponen de candidatos adicionales. Es una elección deliberada para priorizar la descarga de estas imágenes ilustrativas, no para capturas con texto pequeño.
- Los banners de cabecera conservan sus originales de 1672 × 941, con versiones de escritorio de 768 y 1120 px y encuadres móviles de 320, 480 y 720 px.
- La foto de Mendoza tiene versiones de escritorio de 900 y 1440 px, más el original de 2172 px, y encuadres móviles de 360, 480 y 720 px.
- Las fotografías tenues de las tarjetas son ahora recursos independientes de 160, 240 y 400 px. El mosaico anterior ya no es necesario.
- Las fuentes WOFF contienen las mismas fuentes y tablas que las TTF anteriores, con compresión sin pérdida. Se mantienen los archivos TTF como respaldo.

Pesos reales de las diez imágenes de proyectos, sin contar fuentes ni otras imágenes:
| Candidato | Peso total | Reducción frente a originales |
| --- | ---: | ---: |
| 836 px (original) | 449.582 bytes | — |
| 640 px | 247.800 bytes | 44,9 % |
| 480 px | 168.740 bytes | 62,5 % |
| 320 px | 98.088 bytes | 78,2 % |

Los pesos indicados son la suma de un mismo candidato para los diez proyectos, no una medición de descarga real: el navegador selecciona cada imagen según el espacio, densidad y política de carga. El archivo comprimido y el repositorio ocupan algo más porque contienen todas las variantes, pero no se descargan todas al visitar una página.

Las fotografías fueron generadas para reproducir la dirección visual de las maquetas; no son capturas reales de los proyectos ni fotografías documentales de Milán o Mendoza. Para sustituir una imagen de proyecto por una captura real, prepara las cuatro resoluciones, conserva el formato WebP y la proporción 16:9, mantén los nombres o actualiza todos los srcset y src del picture correspondiente en el soluciones-digitales.html de la raíz y vuelve a generar las versiones. Si los anchos cambian, actualiza sus descriptores w para que coincidan con los tamaños reales.


### Licencias de los recursos de diseño

Se mantienen Montserrat e Inter y sus licencias OFL. Los iconos de redes
se renderizan con un subconjunto local de Font Awesome Free 6.7.2
(licencia incluida; solo 13 glifos, **3,6 KB**). El logotipo
monocromático de Gmail proviene de Simple Icons 11.10.0 (licencia incluida).
Los iconos representan las marcas correspondientes: su empleo no implica
afiliación ni patrocinio.

### Comprobaciones V6

**Resultado final:** 84 comprobaciones superadas en Chromium real, sin errores de JavaScript ni HTTP en recursos locales. Además se comprobaron 12 HTML, 380 nodos traducidos, 971 referencias locales, la coherencia recíproca de las alternativas SEO, y la regeneración idempotente.

- Pruebas en Chromium real: detección en variantes regionales, lista de
  preferencias, idioma no admitido, almacenamiento bloqueado, elección
  manual, retorno posterior, URL explícita, enlace legado, query y fragmento.
- Navegación entre páginas equivalentes con el idioma conservado.
- Renderizado de todas las páginas y los tres idiomas en 1440, 1280, 1024,
  760, 390 y 320 px: cargas de imágenes y fuentes, ausencia de desbordamiento
  horizontal, 10 proyectos y 14 redes donde corresponden. El footer se
  comprobó visualmente en escritorio y móvil; se mantuvieron los otros
  elementos del diseño.
- Apertura y cierre del diálogo de contacto y devolución de foco.
- Las nueve páginas localizadas con JavaScript deshabilitado; entrada
  neutra y selector de idioma; apertura desde file://.
- Nuevas imágenes OG revisadas a 400 × 400 px; enlaces canónicos y
  alternativos recíprocos, sitemap y archivos referenciados.
- Destino nuevo de Discord validado con respuesta HTTP 200.

Las pruebas se realizaron localmente, simulando la subcarpeta de GitHub
Pages. No se publicó la V6 ni se confirmó el acceso a todos los canales
externos (algunos requieren inicio de sesión). El listado de redes
coincide con las 14 presentes en el portfolio consultado y las últimas
indicaciones del titular. El sitio anterior y el portfolio no se
modificaron en GitHub.

**Nota:** el portfolio existente todavía contenía una antigua URL de
WhatsApp por nombre de usuario que aún no está habilitada y la invitación
anterior de Discord, que había caducado. Las URL correctas ya se usan en
este sitio profesional V6; para actualizar el portfolio habría que editar
ese proyecto por separado.

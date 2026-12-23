# Sitio profesional — Juan Matías Coria Brera
## Versión 5 · diciembre de 2026

Sitio estático independiente del portfolio profesional existente. HTML5, CSS y JavaScript sin frameworks, dependencias externas ni necesidad de instalación.

### Cómo abrirlo

1. Extraer **todo** el contenido del ZIP en una carpeta conservando la estructura.
2. Abrir `index.html` con un navegador. También se puede utilizar Live Server de VS Code.
3. Para publicar en GitHub Pages basta con que los archivos estén en la carpeta de publicación del repositorio elegido.

**Importante:** el enlace a tu portfolio apunta al sitio existente `https://maticoriabrera.github.io/`. No se debe sobrescribir el portfolio con esta web en esa misma dirección sin reubicarlo y actualizar el enlace. La ubicación confirmada para el sitio es la subcarpeta `projects/sitio-profesional/` del repositorio de GitHub Pages. Todas las rutas de navegación internas son relativas; las URL públicas de SEO y Open Graph son absolutas.

### Estructura

- `index.html`: presentación, tres ejes y ventana modal de contacto.
- `consultoria.html`: consultoría y soporte IT, método de trabajo, soporte empresarial y necesidades habituales.
- `soluciones-digitales.html`: propuesta, principios y diez proyectos.
- `assets/css/styles.css`: diseño común, colores, fuentes, iconos, tarjetas, banners y adaptación responsive.
- `assets/js/content.js`: todos los textos traducibles en ES/EN/IT.
- `assets/js/links.js`: destinos externos editables.
- `assets/js/site.js`: navegación y selección de idioma.
- `assets/js/contact.js`: apertura y cierre de la ventana modal nativa del index.
- `assets/fonts/`: Montserrat e Inter en pesos 400/700, fuentes WOFF comprimidas sin pérdida, TTF de respaldo y sus licencias OFL.
- `assets/img/`: recursos fotográficos, iconos de sitio, diez imágenes individuales de proyectos con variantes responsive, los banners y la imagen Open Graph compartida `og-profesional.png`.
- `sitemap.xml`: las tres URL canónicas, para facilitar su descubrimiento por buscadores.

### Editar enlaces

Abre `assets/js/links.js`. Cada propiedad representa un destino. Por ejemplo:

```js
"portfolio": "https://maticoriabrera.github.io/",
"contact": "mailto:mati.coria.brera@gmail.com",
"whatsapp": "https://wa.me/5492614680828",
"linkedin": "https://www.linkedin.com/in/mati-coria-brera-39614260/",
"teammates": "https://maticoriabrera.github.io/projects/teammates/"
```

Para dejar un enlace sin destino, utiliza una cadena vacía (`""`). El script retirará el atributo href; el texto seguirá visible y quedará señalado como pendiente. No es necesario modificar el código JS de navegación. Si quieres que el destino funcione también con JavaScript desactivado, actualiza el `href` correspondiente en el HTML; para desactivarlo permanentemente, elimínalo allí también.

Las rutas de los ocho proyectos anteriores se dedujeron de las carpetas del sitio original facilitado. En la V5 se incorporaron Mi plan alimentario (`projects/plan-nutricional/`) e IT Support Skills Lab (`projects/roadmap-professional-skills/`), a partir de sus archivos ZIP y de la ubicación de publicación indicada por el titular. Se comprobó que existe un index.html para cada ruta en los materiales aportados, pero **no se verificó su publicación en Internet**. No se incluyen los archivos de los dos proyectos en este ZIP: permanecen en sus propias carpetas de publicación. Los tres destinos de contacto fueron confirmados por el titular del sitio. No hay formulario ni envío automático.


### Ventana de contacto (V3)

El botón Contactar del index abre un diálogo modal nativo de HTML, con fondo oscurecido y tres filas seleccionables:

- Correo electrónico: abre el cliente de correo predeterminado (mailto).
- WhatsApp: abre el enlace click-to-chat con el número en formato internacional sin signos ni espacios.
- LinkedIn: abre el perfil público.

La ventana puede cerrarse con la X, Escape o pulsando fuera de ella. Utiliza el mismo idioma seleccionado en el sitio y permite navegación por teclado. Al cerrarse, devuelve el foco al botón Contactar. En navegadores sin soporte de diálogo nativo o con JavaScript desactivado se conserva el enlace de correo directo, para evitar que Contactar quede inutilizable.

Los destinos pueden modificarse en `assets/js/links.js`. Si cambias un dato, actualiza también el texto visible y el href de respaldo en el diálogo HTML de `index.html`; no se realiza ninguna búsqueda o validación de los perfiles en servicios externos. La versión normal no muestra el enlace alternativo de correo junto al botón. La modal solo existe en index.html; las otras dos páginas permanecen sin contacto adicional.

Los tres datos son públicos una vez que el sitio esté publicado, ya que el visitante puede leerlos y utilizar los enlaces. No se envían datos a los servicios hasta que el visitante seleccione un canal.

### Idiomas y textos

La página presenta el contenido original en español y, con JavaScript habilitado, permite seleccionar inglés o italiano. La elección se conserva mediante la URL y, cuando el navegador lo permite, almacenamiento local. Los enlaces entre páginas mantienen el idioma elegido. El portfolio existente reconoce el parámetro `lang`.

Para cambiar los textos traducidos, edita las mismas claves en cada uno de los tres bloques de `content.js` (es/en/it). Si cambias el texto en español, actualiza también el texto HTML correspondiente para conservar el contenido inicial y el fallback sin JS. Los nombres de los proyectos se mantienen iguales en los tres idiomas por ser nombres propios.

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

Las fotografías fueron generadas para reproducir la dirección visual de las maquetas; no son capturas reales de los proyectos ni fotografías documentales de Milán o Mendoza. Para sustituir una imagen de proyecto por una captura real, prepara las cuatro resoluciones, conserva el formato WebP y la proporción 16:9, mantén los nombres o actualiza todos los srcset y src del picture correspondiente en soluciones-digitales.html. Si los anchos cambian, actualiza sus descriptores w para que coincidan con los tamaños reales.

### Open Graph (WhatsApp y otras plataformas)

Las tres páginas incluyen metadatos estáticos en el head; al compartir cada página se solicita la misma imagen, pero el título y la descripción son propios de esa página y og:url es su URL pública correspondiente. Las vistas previas están en español (el contenido web sigue disponible en ES/EN/IT).

- Imagen: `assets/img/og-profesional.png`, PNG, 400 × 400 px, 30.890 bytes.
- URL pública de la imagen: `https://maticoriabrera.github.io/projects/sitio-profesional/assets/img/og-profesional.png`
- No se depende de JavaScript para que WhatsApp lea los metadatos.
- Si cambias la ubicación de publicación, actualiza og:url, og:image, og:image:secure_url, canonical y sitemap.xml con las URL reales.
- Para sustituir la imagen, puedes mantener el nombre y actualizar el tamaño/tipo declarado en los tres HTML si cambia. Si una plataforma conserva una versión antigua en caché, prueba con un nuevo nombre de archivo y actualiza las tres referencias.

**Prueba después de publicar:** abrir directamente la URL de la imagen; debe responder públicamente y mostrar el PNG. Después pegar por separado el enlace a index.html, consultoria.html y soluciones-digitales.html en WhatsApp, y esperar la vista previa sin enviar todavía. Cada plataforma decide si muestra la vista previa; no puede garantizarse de antemano.

### SEO y publicación en Google

En la V2 se mantienen títulos y descripciones únicos, contenido principal presente en HTML, enlaces rastreables, estructura semántica y CSS adaptable. Cada página tiene una URL canónica absoluta, una directiva explícita de indexación y forma parte del sitemap.

Sitemap previsto: `https://maticoriabrera.github.io/projects/sitio-profesional/sitemap.xml`

Pasos tras publicar:

1. Comprobar que las tres páginas y la imagen OG responden HTTP 200 y son accesibles sin autenticación.
2. Verificar que el robots.txt de la raíz del dominio (si existe) no bloquee `/projects/sitio-profesional/`. No se añade un robots.txt en la subcarpeta: las reglas de rastreo se aplican desde la raíz del host y no se debe modificar el archivo que pueda gestionar otros proyectos.
3. En Google Search Console, verificar la propiedad del sitio o prefijo de URL y enviar el sitemap.
4. Inspeccionar las tres URL públicas y solicitar indexación cuando corresponda.
5. Revisar rendimiento real, indexación y posibles problemas de experiencia móvil en el sitio publicado.

Los requisitos técnicos de Google hacen que una página sea elegible para indexarse, pero no garantizan la indexación ni una posición determinada. El HTML de partida es español. Aunque el selector admite parámetros lang y ofrece traducciones completas por JavaScript, esta versión conserva las tres URL canónicas principales: para optimizar las búsquedas en inglés e italiano de forma independiente, una mejora posterior sería servir versiones HTML localizadas con URL propia y anotaciones hreflang recíprocas.

Documentación oficial:
- https://developers.google.com/search/docs/essentials/technical
- https://developers.google.com/search/docs/fundamentals/seo-starter-guide
- https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites
- https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap
- https://developers.facebook.com/documentation/business-messaging/whatsapp/link-previews/

### Alcance de las comprobaciones

Se comprobaron los tres documentos HTML, la correspondencia exacta de los textos en español con el diccionario, las claves en cada idioma, los archivos y rutas relativas, la carga de las fuentes, la decodificación de las imágenes, la estructura aprobada y el funcionamiento del JavaScript en 29 escenarios de prueba con un DOM simulado. Los contrastes de colores planos principales superan 4.5:1. El diseño CSS define puntos de adaptación para escritorio, tablet y móvil.

**V2:** verificación adicional de las etiquetas OG, la coherencia de las URL canónicas con el sitemap y el archivo PNG compartido.

**V3:** implementación y comprobación estructural de la modal de contacto, tres canales confirmados, traducción en los tres idiomas y pruebas de la lógica de apertura y cierre con un DOM simulado.

**V4:** variantes responsive y encuadres móviles comprobados visualmente como recursos independientes; estructura de las tres páginas, tamaños declarados, peso y archivos referenciados, fuentes comprimidas y comprobaciones de regresión de scripts. Los contenidos, los enlaces, la modal, las etiquetas OG, las URL canónicas y el sitemap conservan los valores de V3. El sitio completo no se ha renderizado en un navegador por la indisponibilidad de un ejecutable de navegador local.

**V5:** dos nuevas tarjetas y sus enlaces, textos ES/EN/IT y cuatro variantes WebP por proyecto. Los ocho proyectos anteriores, las demás páginas, los estilos, las fuentes, la modal, las etiquetas OG, las URL canónicas y el sitemap se conservan. Se comprobaron los recursos nuevos, la correspondencia de los enlaces con las carpetas aportadas, las traducciones y las pruebas de regresión de scripts.

**Pendiente:** validación de las URL en producción, la vista previa real en WhatsApp y la indexación en Google Search Console; validación visual y navegación interactiva en un navegador real. El entorno de trabajo no permitió abrir la vista previa local en navegador. No se afirma que se haya realizado esa prueba ni una auditoría completa de accesibilidad. Antes de publicar, comprobar las tres páginas a las resoluciones habituales y confirmar los destinos de los enlaces.

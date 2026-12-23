# Sitio profesional — Juan Matías Coria Brera
## Versión 1 · diciembre de 2026

Sitio estático independiente del portfolio profesional existente. HTML5, CSS y JavaScript sin frameworks, dependencias externas ni necesidad de instalación.

### Cómo abrirlo

1. Extraer **todo** el contenido del ZIP en una carpeta conservando la estructura.
2. Abrir `index.html` con un navegador. También se puede utilizar Live Server de VS Code.
3. Para publicar en GitHub Pages basta con que los archivos estén en la carpeta de publicación del repositorio elegido.

**Importante:** el enlace a tu portfolio apunta al sitio existente `https://maticoriabrera.github.io/`. No se debe sobrescribir el portfolio con esta web en esa misma dirección sin reubicarlo y actualizar el enlace. Para mantener los dos sitios independientes, puedes publicar esta V1 en un repositorio diferente o en una subcarpeta específica del repositorio actual. Todas las rutas internas son relativas.

### Estructura

- `index.html`: presentación, tres ejes y único enlace de contacto.
- `consultoria.html`: consultoría y soporte IT, método de trabajo, soporte empresarial y necesidades habituales.
- `soluciones-digitales.html`: propuesta, principios y ocho proyectos.
- `assets/css/styles.css`: diseño común, colores, fuentes, iconos, tarjetas, banners y adaptación responsive.
- `assets/js/content.js`: todos los textos traducibles en ES/EN/IT.
- `assets/js/links.js`: destinos externos editables.
- `assets/js/site.js`: navegación y selección de idioma.
- `assets/fonts/`: Montserrat e Inter en pesos 400/700 con sus licencias OFL.
- `assets/img/`: recursos fotográficos, iconos de sitio y ocho imágenes individuales de proyectos.

### Editar enlaces

Abre `assets/js/links.js`. Cada propiedad representa un destino. Por ejemplo:

```js
"portfolio": "https://maticoriabrera.github.io/",
"contact": "mailto:mati.coria.brera@gmail.com",
"teammates": "https://maticoriabrera.github.io/projects/teammates/"
```

Para dejar un enlace sin destino, utiliza una cadena vacía (`""`). El script retirará el atributo href; el texto seguirá visible y quedará señalado como pendiente. No es necesario modificar el código JS de navegación. Si quieres que el destino funcione también con JavaScript desactivado, actualiza el `href` correspondiente en el HTML; para desactivarlo permanentemente, elimínalo allí también.

Las rutas a los ocho proyectos se dedujeron de las carpetas del sitio original facilitado. Se comprobó que existe un index.html para cada ruta en ese material, pero **no se verificó su publicación en Internet**. El correo de contacto se tomó del portfolio existente como destino provisional; confírmalo antes de publicar. Contactar abre el cliente de correo del visitante (no hay formulario ni envío automático).

### Idiomas y textos

La página presenta el contenido original en español y, con JavaScript habilitado, permite seleccionar inglés o italiano. La elección se conserva mediante la URL y, cuando el navegador lo permite, almacenamiento local. Los enlaces entre páginas mantienen el idioma elegido. El portfolio existente reconoce el parámetro `lang`.

Para cambiar los textos traducidos, edita las mismas claves en cada uno de los tres bloques de `content.js` (es/en/it). Si cambias el texto en español, actualiza también el texto HTML correspondiente para conservar el contenido inicial y el fallback sin JS. Los nombres de los proyectos se mantienen iguales en los tres idiomas por ser nombres propios.

### Imágenes

Las fotografías fueron generadas para reproducir la dirección visual de las maquetas, no son capturas reales de los proyectos ni fotografías documentales de Milán o Mendoza.

Cada tarjeta de soluciones digitales dispone de un archivo WebP independiente llamado `project-*.webp`. Puedes sustituirlo por una captura real de la misma proporción (16:9), manteniendo el nombre. Si prefieres usar otro nombre o extensión, cambia el atributo src de la imagen en soluciones-digitales.html. El tamaño se adapta con CSS. Los textos y las imágenes están separados para permitir su actualización.

Los banners tienen estas imágenes: hero-milan.webp, hero-support.webp, hero-digital.webp y contact-mendoza.webp. La transparencia de las tarjetas de inicio y soporte se consigue mediante CSS y las imágenes de fondo. Todos los recursos están dentro del ZIP, incluidas las tipografías: no se necesitan Google Fonts u otros CDN.

### Alcance de las comprobaciones

Se comprobaron los tres documentos HTML, la correspondencia exacta de los textos en español con el diccionario, las 81 claves en cada idioma, los archivos y rutas relativas, la carga de las fuentes, la decodificación de las imágenes, la estructura aprobada y el funcionamiento del JavaScript en 29 escenarios de prueba con un DOM simulado. Los contrastes de colores planos principales superan 4.5:1. El diseño CSS define puntos de adaptación para escritorio, tablet y móvil.

**Pendiente:** validación visual y navegación interactiva en un navegador real. El entorno de trabajo no permitió abrir la vista previa local en navegador. No se afirma que se haya realizado esa prueba ni una auditoría completa de accesibilidad. Antes de publicar, comprobar las tres páginas a las resoluciones habituales y confirmar los destinos de los enlaces.

# NewsView — Versión 2

Panel de diarios de funcionamiento local, sin backend y sin dependencias.

## Uso

- Una portada en directo ocupa la vista principal.
- El carrusel inferior contiene las imágenes de los otros diarios. Pulsa una imagen para cambiar el diario.
- Cuando no caben todas las imágenes, el carrusel se desplaza horizontalmente con la barra de desplazamiento, el trackpad o gestos táctiles.
- **Portada** vuelve a cargar la portada original; **Abrir sitio** abre una pestaña independiente.
- El último diario seleccionado se guarda en localStorage del navegador. Si se elimina ese diario, se carga el primero de la configuración. No se guarda el contenido de los diarios ni su sesión.

## Diarios incluidos

Corriere della Sera, El País, Clarín, Diario UNO Mendoza, Los Andes Mendoza y Olé.

## Configuración

Edita `js/diarios.js`. Cada elemento contiene:

- `id`: identificador único y estable.
- `nombre`: nombre del diario.
- `corto` y `pais`: datos opcionales para documentar la configuración.
- `url`: enlace HTTPS de la portada.
- `imagen`: ruta relativa a `index.html`, por ejemplo `images/ole.webp`.

Coloca las nuevas imágenes en `images/`. Las incluidas son diseños identificativos estáticos de 1200 × 630 píxeles en formato WebP; no son capturas de las portadas ni logotipos oficiales. Para conservar las proporciones, utiliza imágenes con el mismo formato.

Puedes añadir, eliminar o reordenar diarios en el arreglo sin modificar el HTML, CSS ni app.js. El carrusel se adapta a la cantidad total. Con un solo diario se oculta el carrusel.

## GitHub Pages

1. Descomprime el ZIP.
2. Sube el contenido de la carpeta (incluidos `index.html`, `css/`, `js/` e `images/`) a la raíz del repositorio de GitHub.
3. En Settings > Pages, elige Deploy from a branch y selecciona la rama y carpeta raíz correspondientes.
4. Abre la URL HTTPS publicada.

No hace falta instalar paquetes ni ejecutar un proceso de compilación. Se puede probar el proyecto localmente con Live Server.

## Límites de los sitios externos

Las portadas se cargan directamente mediante iframes: el control de cookies, muros de pago, permisos de incrustación, anuncios y navegación es del diario. NewsView no evita estas restricciones. En algunos navegadores, las cookies de terceros pueden bloquearse, por lo que un diario puede mostrar avisos que debas gestionar o no mantener la sesión.

Los diarios pueden cambiar sus políticas de seguridad. Diario UNO y Los Andes cargaron en las pruebas, pero ambos incluyen una comprobación JavaScript de incrustación que podría afectar su comportamiento en otros orígenes. Ante problemas, siempre puedes utilizar «Abrir sitio». Al cambiar de diario se vuelve a cargar su portada; no se puede conservar ni inspeccionar de forma fiable la URL interna de un iframe de otro dominio.

## Archivos

- `index.html`: interfaz.
- `css/styles.css`: diseño adaptable.
- `js/diarios.js`: configuración de medios.
- `js/app.js`: lógica de visualización.
- `images/`: seis tarjetas identificativas y favicon.

Versión 2: diciembre de 2026.

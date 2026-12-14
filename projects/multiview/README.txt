MULTIVIEW V3.0 — Monitor de YouTube · Grilla y Enfoque

INICIO
1. Descomprimir el ZIP.
2. Abrir la carpeta en VS Code y usar Live Server sobre index.html.
   Alternativamente, ejecutar en la carpeta: python -m http.server 8000
   y abrir http://localhost:8000/ en el navegador.
3. Esperar que los cuatro reproductores estén listos y presionar Play en cada uno.
4. Usar Audio en el encabezado de un canal para escucharlo y silenciar el resto.
   Silenciar todo deja los cuatro sin sonido. No pausa ningún video.

También se puede publicar el contenido de la carpeta en GitHub Pages.
No se requiere backend, cuenta, Firebase, npm ni clave de YouTube Data API.
Sí se requiere conexión a internet y acceso a YouTube. No usar file://.

CANALES
Se incluyen cuatro enlaces de ejemplo: TN, A24, DW Español, France 24 Español.
Cada enlace corresponde a un identificador de video específico. Si el canal
reinicia la transmisión, usar el engranaje para pegar el nuevo enlace.
El botón de flecha abre el video original. El de recarga reinicia solo ese
reproductor (hay que volver a presionar Play). Los cambios de nombre o URL
se guardan en localStorage del navegador; no se sincronizan entre equipos.
Restaurar predefinido permite recuperar el enlace de canales.json al guardar.

AUDIO
Todos se inicializan silenciados y sin reproducción automática. El botón Audio
selecciona un solo reproductor. Si se usa el control de volumen nativo de
YouTube, se comprueba su estado periódicamente y puede haber una transición
breve de audio simultáneo. La API no notifica cambios de volumen directamente.

LIMITACIONES
YouTube controla anuncios, marca, disponibilidad y restricciones de inserción.
Los enlaces de ejemplo se localizaron en fuentes públicas el 13/12/2026; no se
ha comprobado la reproducción real simultánea en el entorno de entrega.
En móviles la grilla se convierte en una columna para mantener la superficie
mínima del reproductor. El modo pantalla completa depende del navegador.

DOCUMENTACIÓN
https://developers.google.com/youtube/iframe_api_reference
https://developers.google.com/youtube/player_parameters
https://developers.google.com/youtube/terms/required-minimum-functionality

FUENTES DE LOS EJEMPLOS
https://www.youtube.com/watch?v=cb12KmMMDJA
https://globenow.tv/tv/argentina/a24
https://globenow.tv/tv/germany/dw-espanol
https://globenow.tv/tv/spain/france-24-espanol

NOVEDADES V2 — CONFIGURACIÓN DE CANALES Y MODOS DE VISUALIZACIÓN
El archivo canales.json es la configuración de los cuatro canales
predefinidos. Editá ese archivo con VS Code; conservá las cuatro entradas,
las comillas dobles y las comas entre entradas. Cada entrada tiene dos campos:
  "nombre": nombre visible (1 a 60 caracteres)
  "url": enlace de un video o directo específico de YouTube (o ID de video)
Guardá el archivo y recargá la página. En GitHub Pages hay que publicar el
archivo actualizado y recargar una vez que termine el despliegue.
Si cambiás una entrada del archivo, su nuevo valor reemplaza el guardado local
para esa posición; las demás posiciones conservan su configuración personal.
El engranaje permite modificar un canal solo en el navegador; el botón
Restaurar predefinido y Guardar canal recuperan el valor de canales.json.
Los datos anteriores de V1 se migran si se utiliza el mismo origen web y no
se modificó la entrada predefinida correspondiente. Si el JSON es inválido,
la aplicación muestra un aviso y no carga canales de forma silenciosa.

Grilla: conserva la distribución anterior (2 × 2, una columna en pantallas
angostas). Enfoque: un reproductor principal y tres secundarios en fila.
El icono de ampliar en el encabezado de cada secundario lo convierte en el
principal y selecciona su audio si está listo. En pantallas estrechas,
desplazá horizontalmente la zona inferior para ver todos los secundarios.
Entrar a Enfoque selecciona el canal con audio activo o el primero si no hay
ninguno. Volver a Grilla recupera el orden original. Se guarda el último modo
(no el canal principal). Pantalla completa es independiente de los dos modos.
Los cambios de distribución no recrean los iframes ni solicitan Play o pausa.


NOVEDADES V3 — VISTA PREVIA AL COMPARTIR Y FAVICON
Se agregó la imagen vertical aprobada (og-preview.jpg), sin recorte ni
cambio de proporciones, optimizada como JPEG. Se incluyeron metadatos
Open Graph estáticos en el <head> de index.html, la descripción y el
favicon en SVG e ICO. No se modificaron app.js, styles.css ni canales.json.
Las claves de localStorage se conservan de V2 para no perder la configuración
si se publica la nueva versión en el mismo origen y no cambian los predefinidos.

IMPORTANTE: CONFIGURAR LA URL PÚBLICA PARA WHATSAPP
La dirección definitiva del sitio no se conoce al preparar esta versión.
Por eso index.html contiene dos rutas relativas provisionales. La aplicación
funciona con ellas, pero WhatsApp requiere las URLs absolutas para la vista
previa. Antes de compartir, editar estas dos etiquetas de index.html:

  <meta property="og:url" content="./">
  <meta property="og:image" content="og-preview.jpg">

Por ejemplo, si la URL pública de TU proyecto fuera
https://TU-USUARIO.github.io/TU-REPOSITORIO/ (ejemplo, no una URL real),
las etiquetas quedarían así:

  <meta property="og:url" content="https://TU-USUARIO.github.io/TU-REPOSITORIO/">
  <meta property="og:image" content="https://TU-USUARIO.github.io/TU-REPOSITORIO/og-preview.jpg">

Usar la dirección real de GitHub Pages o el dominio personalizado y conservar
la ruta de la carpeta del proyecto si corresponde. No hace falta modificar
JavaScript ni los canales. No usar JavaScript para generar estas etiquetas.
Publicar todos los archivos y comprobar que la URL pública de og-preview.jpg
abra la imagen sin iniciar sesión. Después, probar el enlace en un mensaje
nuevo de WhatsApp. La vista previa puede variar según cliente, caché y
recorte aplicado por WhatsApp; no se puede imponer su formato desde el sitio.

Referencia Open Graph: https://ogp.me/

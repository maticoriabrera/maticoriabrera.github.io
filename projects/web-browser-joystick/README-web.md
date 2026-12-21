# WebBrowser-Joystick — sitio de presentación

Autor del proyecto: **Juan Matías Coria**.

Esta web estática en HTML, CSS y JavaScript presenta la extensión gratuita de Chrome en español e inglés. No necesita instalar dependencias, ejecutar una compilación ni configurar un backend.

## Cómo visualizarla
1. Extraer `WebBrowser-Joystick_Sitio.zip` en una carpeta.
2. Abrir `index.html` desde esa carpeta. También puede abrirse con Live Server de Visual Studio Code para servirla por HTTP en un entorno local.
3. Probar la demostración y el enlace de descarga. La demostración actúa sobre una página de ejemplo; no es la extensión instalada.

## Cómo alojarla
Subir el contenido de la carpeta extraída (incluido `index.html` y la carpeta `assets`) a la raíz del sitio o a un subdirectorio de un alojamiento estático, como GitHub Pages. Los enlaces son relativos. No hace falta crear una base de datos ni un repositorio para visualizarla localmente.

## Estructura

```
index.html                            Página en español
en.html                               Página en inglés
privacidad.html                       Información de privacidad (es)
privacy.html                          Información de privacidad (en)
assets/
  style.css                           Estilos y adaptación responsive
  demo.js                             Demostración interactiva
  img/                                Iconos
  downloads/WebBrowser-Joystick.zip   Extensión Chrome V2.0.0 beta
  legal/LICENSE.txt                   Apache License 2.0
  legal/NOTICE.txt                    Aviso de autoría
README-web.md                         Esta guía
```

La extensión se descarga por separado haciendo clic en el botón de descarga del sitio. El ZIP de la extensión contiene su propia carpeta, código, manifest.json, instrucciones, tests, LICENSE y NOTICE. No se debe instalar el ZIP del sitio como extensión.

Para futuras versiones, sustituir el ZIP de `assets/downloads/` por la nueva distribución con el mismo nombre, y actualizar en ambas páginas los textos relativos a la versión, el tamaño, el funcionamiento y la privacidad cuando corresponda.

La extensión conserva la lógica de la versión V2, con la marca y avisos legales actualizados para difusión.

La extensión se distribuye con licencia Apache 2.0; consultar su LICENSE y NOTICE. Autor: Juan Matías Coria.

COLOMBIAQUEST WEBSITE v3.0

ESTRUCTURA
- index.html: página principal.
- assets/images: imágenes del sitio y fotografía del desarrollador.
- assets/css/styles.css: estilos y diseño adaptable.
- assets/js/main.js: navegación y carrusel.
- downloads/windows: carpeta para el ZIP de la versión Windows.
- game/webgl: carpeta para los archivos completos de la exportación WebGL de Unity.

JUEGO WEBGL
- El videojuego se carga automáticamente en el área de juego mediante game/webgl/index.html.
- Copia dentro de game/webgl todo el contenido de la exportación WebGL de Unity: Build, TemplateData, index.html y ProjectVersion.txt.
- No coloques la carpeta de exportación completa dentro de otra subcarpeta. El index.html de Unity debe quedar directamente en game/webgl.
- El WebGL requiere un servidor web o hosting compatible. No se debe probar abriendo el sitio con file://.

FORMULARIO DE EVALUACIÓN
- El formulario está integrado mediante Microsoft Forms.
- Enlace: https://forms.cloud.microsoft/r/ftYDLb19nm
- Las respuestas se administran desde Microsoft Forms y pueden exportarse/abrirse en Excel, según las opciones disponibles en la cuenta institucional.
- Antes de publicar, verifica la política de tratamiento de datos y las condiciones de privacidad de la cuenta institucional.

VERSIÓN WINDOWS
- Coloca el ZIP de Windows dentro de downloads/windows/ y verifica que el enlace de descarga en index.html coincida con su nombre.

PUBLICACIÓN
- Publica la carpeta completa en un hosting estático que sirva los archivos WebGL con los tipos MIME y compresión requeridos por Unity.


VERSIÓN WINDOWS v3.0
El archivo ColombiaQuest-Windows.zip está incluido en downloads/windows/. El botón de descarga de la página apunta a este archivo. Descomprime el ZIP y ejecuta "Colombia Quest 2D.exe" desde la carpeta extraída, sin separar el ejecutable de sus archivos de soporte.

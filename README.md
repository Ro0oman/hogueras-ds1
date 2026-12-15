# Hogueras de Lordran (ds1bonfires)

Menú de viaje entre hogueras de Dark Souls Remastered (43 hogueras en 25 zonas, DLC Artorias of the Abyss incluido), multiidioma (ES/EN), con una URL por hoguera. Es una guía de fans: no es una réplica del juego. Solo se viaja a 21 hogueras (con la Orbe del señor); las demás se marcan como «a pie».

## Estructura
- `src/hogueras.json`: datos (áreas y hogueras, nombres ES/EN).
- `src/detalles.json`: datos opcionales por id de hoguera: `como_llegar {es,en}`, `youtube` (id), `wiki` (URL), `imagen` (ruta en `public/`), `datos {es:{},en:{}}`.
- `src/i18n.json`: textos de la interfaz por idioma (añadir un idioma = añadir su bloque y su código en `LANGS` de `build.mjs`).
- `build.mjs`: genera `dist/` con `/{lang}/`, `/{lang}/{area}/`, `/{lang}/{area}/{hoguera}/`, `sitemap.xml` (con hreflang), `robots.txt` y `404.html`.
- `public/`: fuentes (EB Garamond, licencia OFL), `og.png` e imágenes del juego en `public/img/`.

## Imágenes
Capturas de la [wiki de Fextralife](https://darksouls.wiki.fextralife.com): una por hoguera (con las flechas de su guía, que enseñan dónde está) y el atardecer de Anor Londo como fondo. `scripts/imagenes.json` lista la URL de cada una y `node scripts/imagenes.mjs` las descarga y las deja en `public/img/` (WebP; necesita `ffmpeg`): `hogueras/<id>.webp` (ficha y vista previa), `hogueras/t/<id>.webp` (miniatura) y `fondo.webp`.

## Rutas y mapa de desbloqueo

`src/rutas.json` guarda, para cada hoguera, la hoguera que hay que encender antes en la ruta habitual (`from`), el requisito (`req`: objeto, palanca, PNJ) y el jefe (`jefe`) que hay entre medias, el texto de «Cómo llegar» (`ruta`, ES y EN), si es opcional (`opt`) y la confianza del dato (`conf`: `a` alta, `m` media, `b` por confirmar; las `b` muestran un aviso en la ficha). Se redactó a partir de las guías de Fextralife (Game Progress Route y las páginas de cada zona), con texto propio. Los nombres en español de jefes y objetos son provisionales.

Con eso el build genera, en cada ficha, la cadena de hogueras desde el inicio, y `/{idioma}/rutas.json`, que usa el **mapa de rutas** (botón «Mapa de rutas», tecla M o X en el mando): un árbol en el que la rama más grande sigue en la misma columna y las demás cuelgan sangradas, con el camino a la hoguera elegida en dorado.

## Controles

- **Teclado:** flechas para moverse, Enter para aceptar, Esc para volver, M para el mapa de rutas; en la ficha, ← → pasan a la hoguera anterior o siguiente. E marca la hoguera como encendida.
- **Mando** (Gamepad API, cualquier mando con distribución estándar: Xbox, PlayStation, Switch Pro…): cruceta o stick izquierdo para moverse, A para aceptar y B para volver (desde la ficha vuelve a la fila de hogueras, y otra vez B a la rejilla). LB/RB cambian de área, o de hoguera con la ficha abierta. En la ficha, arriba/abajo recorre sus enlaces y desplaza el texto; el stick derecho desplaza. X abre el mapa de rutas, Y marca la hoguera como encendida, Start pone o quita la música y View/Select cambia de idioma.

## Mi partida
En la ficha, «Marcar como encendida» (o E en el teclado, Y en el mando) guarda la hoguera en el navegador (`localStorage` `ds1-lit`). Con alguna marcada, el contador pasa a «encendidas/43», las áreas sin ninguna encendida se oscurecen como en el juego, y la ruta y el mapa muestran ✓ en las encendidas. «Reiniciar mi partida», en el menú superior, lo borra.

## Vídeos
Un vídeo completo por idioma, con el segundo exacto de cada hoguera, en `src/videos.json` (`es` / `en`: `videos` = id → autor, `marks` = hoguera → `[idVídeo, segundo]`). La ficha carga el reproductor (youtube-nocookie) solo al pulsar y arranca en ese segundo; si un idioma aún no tiene vídeo para una hoguera, enseña el botón de búsqueda en YouTube. `scripts/gen-videos-es.mjs` saca los tiempos de los capítulos de la descripción del vídeo español.
`scripts/check-videos.mjs` se ejecuta en el Dockerfile antes de construir: si un vídeo fue borrado, es privado, ya no deja incrustarse o algún segundo supera su duración, el despliegue falla y se queda la versión anterior; si YouTube no responde solo avisa.

## Local
```
node build.mjs && npx http-server dist -p 8080
```
`SITE_URL` cambia el dominio de canónicas y sitemap (por defecto `https://ds1bonfires.romandev.app`).

## Música
`firelink.mp3` no se versiona (derechos de Bandai Namco / FromSoftware). Si existe en la raíz al construir, se copia a `dist/`; si no, la web permite cargar un archivo propio.

## Coolify
Build Pack **Dockerfile** (compila con Node y sirve con nginx), puerto 80.

> Dark Souls y su música son propiedad de FromSoftware / Bandai Namco. Proyecto de fans sin ánimo de lucro. Nombres: Fextralife, Wikidot y EliteGuias. Imágenes: Fextralife.

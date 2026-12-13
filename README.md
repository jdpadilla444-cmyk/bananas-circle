# Sitio web de Bananas Circle

Sitio estático de una sola página (HTML, CSS y JavaScript, sin framework ni dependencias). Se ve con doble clic en `index.html` y se publica gratis en GitHub Pages.

## Archivos

```
index.html               Estructura de la página. No hace falta tocarlo.
404.html                 Página que sale si alguien abre una dirección que no existe.
robots.txt, sitemap.xml  Le indican a Google qué leer. Si algún día la página tiene más direcciones, se añaden al sitemap.
manifest.webmanifest     Nombre e ícono cuando alguien guarda la página en la pantalla de inicio del celular.
CNAME                    Lo creó GitHub: conecta el dominio bananascircle.com. No lo borres.
datos/contenido.js       TODO el texto, los enlaces y las cifras. Lo que tú editas.
js/pintar.js             Construye las secciones a partir de los datos.
css/estilos.css          Diseño base: retícula, tipografías y espaciado.
css/estilos-quanta.css   Estilo «Revista» (blanco y negro), encima del base.
assets/img/              Ícono del servidor (original de 1024 px y copias de 512, 320, 192, 180 y 64 px; 180, 192 y 512 son para celulares) y vista-previa.png (1200 × 630), la imagen que aparece al compartir el enlace. Usa la pregunta de la portada: si cambias esa pregunta o el logo, pídeme que la rehaga.
assets/img/temas/        Imágenes de los temas (generadas con IA), en 720 y 1344 px.
assets/fuentes/          Fraunces (títulos), Figtree (interfaz) y Source Serif 4 (textos largos), alojadas aquí (licencia SIL OFL; el texto de la licencia y los autores están en assets/fuentes/OFL.txt, que debe acompañar siempre a las fuentes).
css/estilos-oscuro.css   Modo oscuro (se activa desde el menú).
respaldo/                Estilos anteriores: «El ensayo» (claro) y «Noche banana» (oscuro). Solo en este ordenador: no se publica (ver .gitignore).
.nojekyll                Le indica a GitHub Pages que sirva los archivos tal cual.
```

## Cómo está organizada la página

Para que la página no sea larga, tiene dos niveles:

- **Página principal**, siempre visible: portada → ¿Es para ti? (con los primeros pasos) → «Sigue leyendo», un índice con un enlace a cada vista.
- **Nueve vistas aparte**, que solo aparecen al tocar su enlace: **El origen** (`#origen`, por qué existe y de dónde viene el nombre), **Preguntas frecuentes** (`#preguntas`), **El recorrido** (`#recorrido`, las categorías del servidor), **El ciclo** (`#ciclo`), **Temas** (`#temas`, todos los temas y la imagen de portada), **Las reglas** (`#reglas`), **Herramientas** (`#herramientas`, cómo argumentar, citar y evitar falacias; es material de apoyo, no reglas del servidor), **Las fuentes** (`#fuentes`) y **En obras** (`#en-obras`). Cada una tiene un enlace «Volver a la página principal», que devuelve al punto exacto desde el que se abrió; el botón «atrás» del navegador también funciona.

Puedes compartir el enlace directo a una vista: `https://…/#fuentes` abre las fuentes.

En escritorio, la página principal mide unos 2 800 px de alto (antes, unos 13 900). El encabezado queda fijo arriba al desplazarse.

## Estilo visual

Estilo «Revista», inspirado en Quanta Magazine: fondo blanco, texto casi negro, títulos en serif negrita (Fraunces), etiquetas pequeñas en mayúsculas, secciones separadas por filetes finos y un solo color de acento, el amarillo banana del ícono (Quanta usa naranja). Como el amarillo no se lee como texto sobre blanco, las etiquetas y los enlaces de color van en ocre oscuro (#8A5300). El pie va en negro.

Está hecho en dos capas:

- `css/estilos.css`: la estructura, la retícula y el diseño anterior, «De la caverna a la luz» (oscuro, con curvas de cueva).
- `css/estilos-quanta.css`: se carga después y lo pasa a blanco y negro, quita las curvas y ajusta tamaños.

**Para volver al diseño oscuro** «De la caverna a la luz», borra en `index.html` la línea `<link rel="stylesheet" href="css/estilos-quanta.css">` y cambia `theme-color` a `#0F0B07`.

- **Títulos en forma de pregunta**, en Fraunces en su corte clásico. Sobre cada uno, una etiqueta corta en mayúsculas. La versión más suave de Fraunces está guardada como `assets/fuentes/fraunces-display-suave*.woff2`.
- **Portada:** solo la pregunta, el propósito, el botón y el Círculo de Sabios (12 asientos alrededor del ícono; uno levanta la mano).
- **Nombres de canal** (`#reglas`, `#proponer-tema`…) se muestran solos como etiquetas: basta con escribirlos con `#` en los datos.

**En los datos** (`datos/contenido.js`):

- `frases`: reglas citadas en grande (`origen`, `cita` y `sigue`). Ahora no se muestran: para mostrar la primera después de la portada, añade en `index.html`, debajo de la sección `inicio`, la línea `<section id="frase-1" class="frase principal" aria-label="Una regla del servidor"></section>`.
- El índice «Sigue leyendo» toma la `etiqueta` y el `titulo` de cada sección, así que se actualiza solo.
- `etiqueta` y `titulo` de cada sección: la etiqueta pequeña y la pregunta grande.
- `ciclo.fases[].dias`: los días del calendario de 14 días, `[primero, último]` (1 = lunes de la semana 1). `quiza` marca un día que depende de la semana (se dibuja punteado).
- `portada.destacar`: la palabra de la pregunta de portada que va en amarillo.

### Menú y modo oscuro

El botón de tres líneas, a la derecha del encabezado, abre un menú con cuatro bloques: todas las secciones, las redes sociales, el contacto y el interruptor «Modo oscuro». El menú se cierra con Esc, pulsando fuera o eligiendo una sección.

- Las redes sociales se añaden en `menu.redes`, en `datos/contenido.js`. Mientras la lista esté vacía, el menú muestra un marcador [FALTA].
- La página **siempre abre en modo claro**. El modo oscuro dura mientras la página siga abierta y no se guarda.
- Los colores del estilo «Revista» están como variables (`--q-tinta`, `--q-hoja`, etc.) al principio de `css/estilos-quanta.css`. El modo oscuro, en `css/estilos-oscuro.css`, solo les da otros valores. En oscuro, las bananas dibujadas se muestran sobre un fondo crema, porque sus contornos son negros.
- Contraste en oscuro: texto 15,2:1, gris de párrafo 10,1:1, gris tenue 7,4:1 y amarillo de etiquetas 11,1:1.

## Cómo editar el contenido

Abre `datos/contenido.js` con cualquier editor de texto (VS Code, el Bloc de notas…). Está dividido en bloques con comentarios: enlaces, portada, ¿es para ti?, contrato (reglas), recorrido (categorías), ciclo, fuentes, en obras y pie.

- **Cambia solo lo que está entre comillas.** Si un texto necesita comillas dentro, usa «comillas latinas».
- **Para añadir un elemento** (una regla, una estación, una fuente), copia uno existente con sus llaves `{ … }`, pégalo debajo y sepáralo con una coma.
- **Marcadores:** cualquier texto con la forma `[FALTA: …]` aparece resaltado en amarillo en la página. Cuando tengas el dato, reemplaza el marcador entero.
- **Interruptores:** `true` muestra un bloque y `false` lo oculta. No llevan comillas.
- **El enlace de Discord** va en `enlaces.discord`. Mientras esté vacío, los botones muestran el marcador. En cuanto lo pongas, se convierten en enlaces.
- **Si te equivocas** (falta una coma o unas comillas), la página muestra un aviso en lugar del contenido. Deshaz el último cambio o revisa esa línea. Para encontrar el error exacto, pulsa F12 en el navegador y abre la pestaña «Consola».

Después de editar, guarda y recarga la página.

## Cómo añadir un tema

1. Genera la imagen con el prompt de estilo común (abajo), en formato 16:9.
2. Guárdala en `assets/img/temas/` en dos tamaños: `NOMBRE-1344.jpg` (1344 px de ancho) y `NOMBRE-720.jpg` (720 px). Si no puedes redimensionarla, pásamela y lo hago yo.
3. En `datos/contenido.js`, bloque `temas.items`, copia un tema existente y rellena: `etiqueta`, `titulo`, `pregunta` (puede ir vacía `""`), `texto`, `origen` (p. ej. «Debatido el …» o «Propuesto por la comunidad»), `imagen` (solo `NOMBRE`) y `alt` (qué se ve en la imagen, para quien no puede verla).
   Si el tema partió de un video, un artículo o un libro, añade `fuente: { texto: "…", url: "https://…" }` y la tarjeta mostrará el enlace. Si no, no pongas la línea.
4. El orden de la lista es el de la página: los 3 primeros salen también en la página principal. Pon arriba el más reciente.

Si un tema no tiene imagen todavía, deja `imagen: ""`: la tarjeta mostrará un marcador [FALTA].

Todas las imágenes de temas llevan la etiqueta «Imagen generada con IA». No la quites: el servidor pide usar la IA como herramienta y a la vista.

**Prompt de estilo común** (pegar antes de la escena de cada tema):

> Fotografía cinematográfica fotorrealista, formato horizontal 16:9. Plano contrapicado, luz volumétrica que entra entre neblina, un destello de lente sutil y grano de película analógica. Paleta cálida y limitada: sombras casi negras (#0F0B07), tonos ámbar y marrón (#5A3416) y un único punto de luz amarillo intenso (#F2C12E) que atrae la mirada. Atmósfera contemplativa, de asombro y pregunta, no de catástrofe ni de terror. El tercio inferior de la imagen debe ser oscuro y despejado, porque irá texto encima. Sin texto, letras, números, logotipos ni marcas en ninguna parte. Sin personas reconocibles: como mucho una silueta lejana, de espaldas. Que no parezca una ilustración ni un videojuego.
>
> Escena: [qué se ve]. Elemento simbólico: [el objeto que resume la pregunta]. El punto de luz amarillo está en: [dónde].

## Cómo publicar en GitHub Pages

1. Crea una cuenta en github.com, si no la tienes.
2. Crea un repositorio nuevo, público (por ejemplo, `bananas-circle`).
3. En el repositorio: **Add file › Upload files**. Arrastra todo el contenido de esta carpeta (no la carpeta en sí: `index.html` debe quedar en la raíz) y pulsa **Commit changes**.
   - El archivo `.nojekyll` empieza por punto y algunos sistemas lo ocultan. Si no se sube, créalo en GitHub con **Add file › Create new file**, con ese nombre y vacío.
4. Ve a **Settings › Pages**. En «Build and deployment» elige **Deploy from a branch**, rama `main`, carpeta `/ (root)`, y guarda.
5. En uno o dos minutos el sitio estará en `https://TU-USUARIO.github.io/bananas-circle/`.

Para actualizarlo, vuelve a subir los archivos que cambiaste; normalmente solo `datos/contenido.js`. Si usas git: `git add . && git commit -m "Actualiza contenido" && git push`.

**Dominio propio (opcional):** en **Settings › Pages › Custom domain**, escribe el dominio y sigue las instrucciones de GitHub para configurar el DNS en tu proveedor.

## Lista de pendientes

### Marcadores [FALTA] visibles en la página

| # | Dónde | Qué falta | Dónde se edita |
|---|---|---|---|
| — | Ninguno | Todos los marcadores están resueltos. Si añades uno nuevo con la forma `[FALTA: …]`, aparecerá resaltado en amarillo. | — |

### Decisiones (sin marcador visible; algunas tienen interruptor)

| Decisión | Valor actual | Dónde se cambia |
|---|---|---|
| Mostrar Wise Banana Bot ya, como «En desarrollo» | se muestra (confirmado el 13/12/2026) | `enObras.mostrarBot` |
| Mostrar Bananas Family ya, como «En construcción» | se muestra (confirmado el 13/12/2026) | `enObras.mostrarFamily` (si ocultas los dos, desaparecen la sección y su entrada del menú) |
| Nombrar las 7 facultades o solo las cifras | se nombran (en un desplegable) | `enObras.bot.mostrarFacultades` |
| Logo | definitivo (confirmado el 13/12/2026): `Icono Bananas Circle.png` | si algún día cambia, hay que rehacer `assets/img/icono-*.png` y `vista-previa.png` |
| Widget de Discord con miembros conectados | no incluido (carga contenido de terceros) | pídelo si lo quieres |
| Historia del nombre «Bananas» | se explica en «El origen» (Urabá y su industria bananera) | `origen.parrafos` |
| Capturas del servidor | no hay | sin nombres ni avatares de miembros |
| Imagen para redes sociales (`og:image`) | hecha: `assets/img/vista-previa.png` | en `index.html` |

## Qué se comprobó

- **Pantallas:** capturas a 1440 px (escritorio) y 390 px (móvil) con Edge en modo sin interfaz. No hay desbordes horizontales en móvil.
- **Contraste (WCAG AA), estilo «Revista»:** sobre blanco, texto 17,4:1, gris de párrafo 8,5:1, gris tenue 5,7:1 y ocre de etiquetas y enlaces 6,3:1. En el pie negro, blanco 17,4:1, gris claro 10,8:1, gris tenue 7,8:1 y amarillo 10,3:1. Texto oscuro sobre los botones amarillos 11,6:1.
- **Navegación (prueba automática, 44 comprobaciones, 13/12/2026):** «Saltar al contenido» se queda en la vista abierta; abrir cada vista desde el índice, el encabezado y el menú; «Volver» y el botón «atrás» regresan al mismo punto, con el foco en el enlace que abrió la vista; el logo y «Página principal» llevan arriba; «Volver arriba» no saca de la vista; entrada directa con `#fuentes` o `#para-ti`; dirección con un `#` desconocido; menú (abrir, cerrar con Esc o con un clic fuera) y modo oscuro. También comprueba que las anclas internas existen, que los enlaces externos llevan `rel=noopener` y que todas las imágenes tienen `alt`.
- **Teclado:** enlace «Saltar al contenido», foco visible en todos los enlaces y desplegables, y fichas de las fuentes con `<details>` nativo, que se abren con Intro o Espacio.
- **Enlaces:** las anclas internas existen. Las 11 direcciones de los medios se verificaron (todas responden 200) el 10/12/2026.
- **Texto:** se revisó en busca de las frases prohibidas del encargo (ninguna) y de datos que no vinieran del encargo o de las respuestas. Las reglas y las fichas son el texto literal de los canales; la página no añade justificaciones propias.
- **Animación:** un latido lento en la mano levantada de la portada y, en «El origen», las hojas del banano, los rayos del sol y las olas. Por decisión del administrador se muestran siempre, aunque el sistema pida reducir el movimiento; son lentas y sin destellos. Solo el desplazamiento suave al saltar entre secciones se desactiva en ese caso.
- **Peso:** unos 400 KB sin contar las imágenes de los temas, que se cargan solo al llegar a ellas (unos 120 KB más en móvil). La mayor parte son las tipografías. El ícono original de 1024 px está en la carpeta, pero la página no lo carga. Sin peticiones a servidores externos.
- **Windows y banderas:** Windows no dibuja el emoji 🇨🇴. La página lo sustituye automáticamente por una bandera en SVG, así que puedes seguir escribiendo 🇨🇴 en los datos.

## Limitación conocida

El contenido se pinta con JavaScript, para que puedas editarlo en un solo archivo. Con JavaScript desactivado, la página muestra un aviso breve. Los buscadores modernos ejecutan JavaScript, así que no debería afectar a la indexación.

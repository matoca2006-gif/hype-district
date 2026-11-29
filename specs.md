# specs.md — Parcial: sitio de HYPE DISTRICT (`web/`)

> Un spec por cada criterio de la hoja del profe. Cada spec dice **qué cambia** en el sitio y **cuándo queda listo**. Los puntos de «Listo cuando» son los de la hoja.
> **Alcance:** el sitio académico `web/`, publicado en https://hype-district-nine.vercel.app/. El sitio de Hostinger no se toca (ver `CONTEXT.md`).
> **Fuente de datos:** `CONTEXT.md` (sección 17, «Datos reales») y `web/data/productos.json`. Lo que no esté confirmado se escribe **[PENDIENTE]**.
> **Escala:** Completo = cumple todos los puntos (en criterios de 5 o 6 puntos se tolera uno que falte). Parcial = más de la mitad. Mínimo = al menos uno. Sin evidencia = ninguno.
> **Estado revisado:** 2026-11-26, antes de cambiar nada. `index.html` no se modificó al escribir este archivo.

### Decisiones del equipo (2026-11-26)

1. **Criterio 7, opción A:** precios y tallas se muestran como **[PENDIENTE]** en todo el sitio. Se quitan los precios y tallas de demostración. El carrito se reemplaza por una **«Lista de interés»** (modelo y color) que se envía por Instagram o por correo; el menú dice «Mi lista».
2. **Ubicación confirmada:** el negocio opera desde **Querétaro**, con envíos a todo México (agregado a «Datos reales» de `CONTEXT.md`). El `title` usa Querétaro. La dirección exacta sigue **[PENDIENTE]**.

---

## Spec 1 — Estructura y jerarquía de contenido (12%)

**Estado actual:**
- Un solo `h1` («Sneakers de diseñador, en tu talla MX»).
- `h2` en este orden: Compra con confianza → Cómo comprar → Destacados → ¿Dudas con tu talla?
- Hay `header`, `nav`, `main`, `section`, `aside` y `footer`.
- El menú lleva a otras páginas (Catálogo, Ayuda, Nosotros), no a secciones del inicio.
- No hay una sección «Contacto» con `h2`: el contacto solo está en el pie.

**Qué cambia:**
- Ordenar los `h2` del inicio como pide la hoja:
  1. **Qué ofrece** (el héroe)
  2. **Por qué elegirnos** («Compra con confianza»)
  3. **Productos** («Destacados»)
  4. **Contacto** (sección nueva con `h2`, con Instagram, correo y WhatsApp **[PENDIENTE]**)
- «Cómo comprar» queda dentro de «Por qué elegirnos» o antes de Contacto, sin romper el orden.
- Agregar `id` a cada sección. El menú del inicio suma enlaces internos (`#ofrece`, `#por-que`, `#productos`, `#contacto`) además de las páginas.
- Revisar que los `h3` (nombres de productos, pasos) estén dentro de su `h2`, sin saltar niveles.
- Todo el texto sale de `CONTEXT.md` y de `productos.json`, sin relleno.

**Implementado (2026-11-26):**
- Orden del inicio:
  1. **Qué ofrece**: `#ofrece`, el héroe con el `h1`.
  2. **Por qué elegirnos**: `#por-que`, `h2` «Compra con confianza».
  3. **Productos**: `#productos`, `h2` «Destacados» con los nombres de producto en `h3`.
  4. **Cómo comprar**: `#como-comprar`, `h2` con sus 3 pasos en `h3`.
  5. **Contacto**: `#contacto`, `h2` nuevo.
- La sección Contacto incluye:
  - Instagram `@hype__district__`.
  - El correo.
  - WhatsApp **[PENDIENTE]**.
  - «Operamos desde Querétaro · Envíos a todo México».
- La banda «¿Dudas con tu talla?» se integró a Contacto.
- El menú del inicio enlaza a «Por qué elegirnos», «Productos», «Contacto» y «Catálogo». Ayuda y Nosotros siguen en el pie.
- El menú hamburguesa ahora aparece hasta 900 px, para que el menú quepa en tableta.
- Verificación:
  - Detector sin hallazgos a 1440, 768 y 390 px.
  - Capturas en las tres medidas.

**Listo cuando:**
- [x] Hay un solo `h1` que dice qué ofrece el negocio.
- [x] Las secciones tienen `h2` en orden lógico: qué ofrece, por qué elegirlo, productos o servicios, contacto.
- [x] Los subtítulos `h3` están dentro de sus secciones, sin saltarse niveles.
- [x] Se usan las etiquetas semánticas `header`, `nav`, `main`, `section` y `footer`.
- [x] El menú o los enlaces internos llevan a cada sección.
- [x] El contenido sale del inventario de productos o la lista de servicios y del archivo de contexto, no es relleno. *(Cumple desde la segunda verificación; ver abajo.)*

**Segunda verificación (2026-11-26, sin cambiar nada, en el sitio publicado con el commit `02daaca`): 6/6.**
1. Un solo `h1`: «Sneakers de diseñador, en tu talla MX».
2. Orden de los `h2`: Qué ofrecemos → Compra con confianza → Destacados → Cómo comprar → Contacto.
3. `h3` dentro de su sección: 3 nombres de producto en Destacados y 3 pasos en Cómo comprar.
4. Etiquetas: header 1, nav 1, main 1, section 5, footer 1. Ya no hay `aside`.
5. El menú lleva a `#por-que`, `#productos` y `#contacto`; el botón «Cómo comprar» lleva a `#como-comprar`. Matiz: no hay enlace explícito a `#ofrece`, pero el logo lleva al inicio de la página.
6. Destacados muestra «Precio [PENDIENTE]» y «Tallas MX [PENDIENTE]». «Cómo comprar» habla de «Mi lista».

**Verificación (2026-11-26, sin cambiar nada).** Se pidió al agente revisar el sitio publicado en Vercel, no solo el código.

- **Resultado: 5/6.** Los puntos 1 a 5 se cumplen; el punto 6 no.
- **Qué faltó en el punto 6:**
  - «Destacados» mostraba precios y tallas de demostración que no están en `CONTEXT.md`: «Precio demo: $11,900 / $13,200» y «Tallas MX: 23–28, 25–29, 22½–25½».
  - «Cómo comprar» decía «Filtra el catálogo por modelo, talla y precio» y «Agrégalo al carrito», que ya no aplican tras la decisión del Spec 7.
- **Por qué se había marcado mal:** al implementar el Spec 1, el agente marcó los 6 puntos como cumplidos aunque en su propio reporte avisó que el punto 6 dependía del Spec 7. Marcó la casilla por el trabajo de estructura, no por lo que el sitio mostraba. Se desmarca hasta que el Spec 7 esté implementado.
- **Matices del punto 2:**
  - «Qué ofrece» no tenía `h2` propio, solo el `h1`.
  - «Por qué elegirnos» era un `<aside>` dentro del héroe, en vez de una `<section>`.
- **Matiz del punto 5:** ningún enlace llevaba explícitamente a `#ofrece`; el logo lleva al inicio de la página.
- **Estado tras la corrección:** con el Spec 7 implementado, el inicio ya no muestra precios ni tallas, y «Cómo comprar» habla de la lista. El punto 6 se marcó **después** de la segunda verificación (ver arriba), no al implementar.
- **Corrección:** se hace en commits separados:
  1. Esta anotación.
  2. `section` y `h2` para «Qué ofrece» y «Por qué elegirnos».
  3. Implementación del Spec 7.

**Archivos:** `web/index.html`, `web/css/estilos.css`.

---

## Spec 2 — Llamado a la acción (8%)

**Estado actual:**
- El botón principal del héroe es «Ver catálogo» y está visible sin hacer scroll en laptop y en celular.
- «Escríbenos por DM» (Instagram real) aparece al final de la página, pero no es el mismo botón.
- WhatsApp está **[PENDIENTE]**.

**Qué cambia:**
- El botón principal pasa a ser una acción que contacta de verdad: **«Pedir por Instagram (DM)»**, que abre `https://www.instagram.com/hype__district__/`.
- Si WhatsApp se confirma, el botón cambia a «Pedir por WhatsApp» con `https://wa.me/<número>`. Mientras no se confirme, el número aparece como **[PENDIENTE]** y no se pone ningún enlace falso.
- «Ver catálogo» queda como acción secundaria.
- El mismo botón principal se repite al final del inicio, en la sección Contacto.

**Implementado (2026-11-26).** Las casillas se marcan solo después de verificar en el sitio publicado.

- **Botón principal:** **«Pedir por Instagram»** (`#cta-principal`), que abre `https://ig.me/m/hype__district__` en otra pestaña. Para lectores de pantalla incluye un texto oculto que avisa que abre el chat de Instagram en otra pestaña.
- **Posición:** quedó justo después del lede del héroe, antes de «Qué ofrecemos», para que se vea sin hacer scroll.
- **Acciones secundarias:** «Ver catálogo» (botón con borde) y «Cómo comprar» (enlace a `#como-comprar`).
- **Al final:** el mismo botón se repite en la sección Contacto (`#cta-final`) y reemplaza a «Escríbenos por DM». WhatsApp sigue como **[PENDIENTE]** en Contacto, sin ningún enlace falso.
- **Evidencia local:** `impeccable first-viewport` dio «wholly inside the first viewport» a 1440×900 y a 390×844.
  - A 1440 marcó «100% originales» como una cifra sin marcar como muestra. Es un dato del contexto («Golden Goose 100% originales»), no una cifra inventada.

**Listo cuando:**
- [x] Hay un botón principal visible sin hacer scroll, en laptop y en celular.
- [x] El texto del botón dice qué pasa al pulsarlo (por ejemplo, «Pedir por WhatsApp» en una tienda), no «Haz clic aquí».
- [x] Funciona: abre WhatsApp, llamada o correo reales, o el dato dice [PENDIENTE].
- [x] Se repite al final de la página.

**Verificación (2026-11-26, sin cambiar nada, en el sitio publicado con el commit `fcc870b`): 4/4.**
1. **Visible sin scroll:** `impeccable first-viewport` sobre https://hype-district-nine.vercel.app/ dio «#cta-principal: wholly inside the first viewport» a **1440×900** y a **390×844**. Las capturas de las dos medidas lo confirman.
2. **Texto:** el texto visible es «Pedir por Instagram». Para lectores de pantalla agrega «abre el chat de Instagram en otra pestaña». La página no dice «Haz clic aquí» en ningún lado.
3. **Funciona:**
   - Los dos botones apuntan a `https://ig.me/m/hype__district__` con `target="_blank"`, y el enlace redirige a `instagram.com/m/hype__district__`.
   - **Prueba del equipo:** desde el celular, el botón abrió el chat de Instagram con @hype__district__.
   - WhatsApp está **[PENDIENTE]** en Contacto, sin enlaces `wa.me`.
4. **Se repite:** `#cta-final` («Pedir por Instagram», mismo enlace) está dentro de Contacto, la última sección antes del pie.

**Archivos:** `web/index.html`.

---

## Spec 3 — Diseño visual (15%)

**Estado actual:**
- El mundo «Etiqueta de caja» (`DESIGN.md`) está aplicado.
- Los colores están en variables en `:root` (`web/css/estilos.css`).
- Usa 2 tipografías: Archivo y Archivo Narrow.
- No hay fotos: las imágenes son ilustraciones SVG propias, con la misma proporción.

**Qué cambia:**
- Comprobar que los colores de `:root` coinciden con la sección «Diseño» de `CONTEXT.md`:
  - cartón #1a1a1a
  - etiqueta #ffffff
  - tinta #111111
  - rojo #e0322b
  - texto sobre cartón #f2efea
- Corregir cualquier diferencia que aparezca.
- Revisar el contraste de botones y de texto sobre rojo y sobre cartón (debe ser al menos 4.5:1).
- Aclarar que las ilustraciones son marcadores («Ilustración de demostración»).
- Revisar el aire entre secciones en celular y en laptop.

**Implementado (2026-11-26).** Las casillas se marcan solo después de verificar en el sitio publicado.

- **Colores solo en variables:**
  - Fuera de `:root` ya no queda ningún color escrito a mano en CSS, HTML ni JS. La única excepción es `<meta name="theme-color">`, que no admite variables.
  - El logo «HD» de las 6 páginas usa clases con `var(--etiqueta)` y `var(--tinta)`.
  - Las ilustraciones usan `currentColor`, que es la tinta.
  - La flecha del selector de orden se dibuja con `var(--tinta)`.
  - La sombra al pasar el cursor pasó a la variable `--sombra-etiqueta-alta`, y el texto sobre rojo a la variable `--sobre-rojo`.
- **Coinciden con el contexto:**
  - La guía de marca tenía los colores en [PENDIENTE]. La paleta de `DESIGN.md` pasó a ser la **paleta oficial** en `docs/guia-de-marca.md` §6 y en la sección «Diseño» de `CONTEXT.md`, con los tonos de apoyo del sitio.
  - Los 12 valores hex de `:root` aparecen en `CONTEXT.md` (comprobado uno por uno).
- **Contraste de las variables, contra el mínimo de 4.5:1:**
  - Tinta sobre etiqueta: 18.88:1.
  - Blanco hueso sobre cartón: 15.18:1.
  - Blanco sobre rojo: **4.51:1** (justo en el mínimo).
  - Blanco sobre rojo hondo (al pasar el cursor): 6.37:1.
  - Texto tenue de los campos: 5.48:1.
  - Solo el gris de controles deshabilitados queda debajo (3.45:1), y está exento.
- **Dos tipografías:** Archivo y Archivo Narrow. `<code>` ya no usa la monoespaciada del navegador: en Ayuda pasó a negritas y además se fija a Archivo Narrow.
- **Detector:** `impeccable detect` sobre las 6 páginas, a 1440 y 390 px, en local.
  - Dio 0 hallazgos en 5 páginas.
  - En Ayuda avisa que «[PENDIENTE]» se repite. Es intencional (Spec 7), así que no se cambia.

**Listo cuando:**
- [x] Hay jerarquía visual: título, subtítulo y texto tienen tamaños distintos y lo importante se lee primero.
- [x] Hay espacio en blanco: las secciones respiran, sin bloques pegados.
- [x] Hay contraste: el texto se lee sobre su fondo, botones incluidos.
- [x] No hay más de dos tipografías, y son legibles.
- [x] Los colores están en variables en `:root` y coinciden con el archivo de contexto.
- [x] Las imágenes tienen calidad y proporción consistente, o hay marcadores claros.

**Primera verificación (2026-11-26, sin cambiar nada, en el sitio publicado con el commit `70cb59d`): 4/6.**
- Medición: Edge sin ventana, leyendo los estilos calculados de las 6 páginas a 1440 y 390 px, más capturas de página completa.
- **Punto 1, casi:** en la ficha, el nombre del producto y «También te puede gustar» medían igual (44 px a 1440 y 27 a 390).
- **Punto 5, casi:** los colores de las ilustraciones salían de `productos.json` y no estaban en el contexto. Además apareció un negro sin origen ubicado.
- **Cumplían:** espacio, contraste (mínimo 4.51:1), dos tipografías e imágenes.
- **Matices:**
  - En la ficha a 1440 quedaba un hueco de ~790 px bajo la ilustración.
  - Los rótulos de las tarjetas medían 11.2 px.
  - El aviso de ilustración en las tarjetas solo existía para lectores de pantalla.

**Correcciones (commits aparte):**
- `b6a9825`: nombre del producto en headline-md y plegables bajo la ilustración. El hueco bajó a 131 px.
- `83f719f`: los 15 colores de contenido de las ilustraciones van en `CONTEXT.md`. El negro resultó ser el `fill` inicial del navegador, que no pinta ninguna forma.
- `7157000`: rótulos de las tarjetas a 12 px y aviso visible «Ilustración de demostración». Entre 1024 y 1279 px el catálogo pasa a 2 columnas porque «[PENDIENTE]» se desbordaba.
- `bd5132a`: «Pedir por Instagram» también en Nosotros.

**Segunda verificación (2026-11-26, sin cambiar nada, en el sitio publicado con el commit `bd5132a`): 6/6.**
1. **Jerarquía:**
   - En la ficha, el nombre mide 64 px a 1440 y 34 a 390, contra 44 y 27 de «También te puede gustar».
   - En las 6 páginas los tamaños bajan en orden: `h1` 64–84 / 34–40, `h2` 44–64 / 27–34, `h3` 17–24, texto 15–16 px.
2. **Espacio:** entre secciones hay 112 px a 1440 y 56 a 390; entre tarjetas, 20–32 px. No hay scroll horizontal en ninguna página.
3. **Contraste:** 0 textos bajo el mínimo. El mínimo medido es 4.51:1 (blanco sobre rojo).
4. **Tipografías:** solo Archivo y Archivo Narrow. Ningún texto visible mide menos de 12 px.
5. **Colores:**
   - Todos los colores que pinta la interfaz son variables de `:root` (0 fuera), y las 12 variables están en `CONTEXT.md`.
   - Los 14 colores de ilustración que aparecen en las páginas están en `CONTEXT.md` como colores de contenido.
6. **Imágenes:**
   - Todas comparten la proporción del dibujo (320×160).
   - Las 16 tarjetas revisadas muestran el aviso visible y ninguna tiene texto desbordado.
   - La ficha dice «no es foto del producto» y el pie de las 6 páginas aclara que son dibujos propios.

- **Matices que quedaban:**
  - «Qué ofrecemos» (inicio) y «En esta página» (Ayuda) son `h2` que se veían como rótulos de 12–14 px.
  - En Mi lista, los nombres de modelo (17 px) apenas destacaban sobre el texto (16 px).
  - Se corrigieron después, en el commit «Títulos de sección visibles y nombres de modelo destacados en Mi lista».

**Archivos:** `web/css/estilos.css`, `CONTEXT.md` (solo si hace falta documentar algún color).

---

## Spec 4 — Responsivo (10%)

**Estado actual:**
- Revisado a 1440, 820, 390, 360 y 320 px, sin scroll horizontal.
- En celular hay menú hamburguesa y el carrito queda visible.
- Los botones del header miden al menos 44 px de alto.
- **No se ha revisado específicamente a 768 px.**

**Qué cambia:**
- Revisar a **768 px**, sobre todo la etiqueta del héroe con la de «Compra con confianza», la rejilla de 2 columnas y el header.
- Corregir lo que se corte o quede apretado.
- Revisar que el texto se lea sin zoom (cuerpo de al menos 16 px) y que todos los enlaces del pie y del menú sean fáciles de pulsar con el dedo.
- Agregar las nuevas secciones del Spec 1 sin romper el diseño en celular.

**Implementado (2026-11-26).** Se probó a 390, 768 y 1440 px. Las casillas se marcaron después de la verificación en el sitio publicado (ver abajo).

- **Auditoría local de las 6 páginas a las 3 medidas:** se midieron el scroll horizontal, los elementos fuera de pantalla, el texto recortado, el tamaño de letra, el tamaño táctil de cada enlace y botón, y el menú.
- **Lo que ya estaba bien:**
  - No hay scroll horizontal.
  - Hay menú hamburguesa a 390 y 768 px (abre 3–4 enlaces de 49 px) y barra visible a 1440.
- **Correcciones** (bloque «Spec 4» al final de `web/css/estilos.css`):
  - **Objetivos táctiles de 44 px como mínimo.** Antes medían menos:
    - enlaces del pie: 16 px;
    - correo e Instagram en Contacto: 20 px;
    - «Ver catálogo» en Destacados y «Volver al catálogo»: 22 px;
    - nombres en Mi lista: 21 px;
    - logo a 390: 28 px;
    - filtros del catálogo: 37 px;
    - menú de escritorio: 38 px.

    Los enlaces dentro de un párrafo quedan exentos.
  - **Texto corrido de 16 px como mínimo.** Antes medían menos:
    - pie: 14.7 px;
    - descripciones de «Compra con confianza» y de Contacto: 14.7 px;
    - notas de la ficha y color en Mi lista: 15.2 px.

    Los rótulos en mayúsculas de las tarjetas siguen en 12 px, y el valor «[PENDIENTE]» en 15.2 px negritas.
  - **Nombres de tarjeta completos:** se quitó el recorte a 2 renglones, que a 1440 cortaba «Ball Star Blanco / Marino».
  - **Destacados y «También te puede gustar» en 3 columnas desde 720 px:** a 768 la tercera tarjeta quedaba sola con un hueco al lado.
- **Revisado en capturas a 768 px:** inicio (héroe y «Compra con confianza» apilados), catálogo (2 columnas y filtros plegados), ficha y Ayuda.

**Listo cuando:**
- [x] No hay scroll horizontal en celular.
- [x] El menú se usa en celular (visible o hamburguesa).
- [x] El texto se lee sin hacer zoom.
- [x] Las columnas y las imágenes se adaptan, sin cortes.
- [x] Los botones y enlaces son fáciles de pulsar con el dedo.
- [x] Se ve bien en una ventana de tableta (unos 768 px de ancho).

**Verificación (2026-11-26, sin cambiar nada, en el sitio publicado con el commit `ad5fae4`): 6/6.**
- **Método:** Edge sin ventana, con estilos calculados de las 6 páginas a 390, 768 y 1440 px, más capturas de página completa de inicio (390 y 768), catálogo (768) y Nosotros (768).
1. **Scroll horizontal:** no hay en ninguna página a 390 ni a 768, y ningún elemento se sale de la pantalla.
2. **Menú:**
   - A 390 y 768 hay hamburguesa en las 6 páginas. Al pulsarla abre 3–4 enlaces de 49 px de alto, y «Mi lista» siempre se ve.
   - A 1440 el menú se ve completo en la barra.
3. **Texto sin zoom:**
   - Todo el texto corrido mide al menos 16 px y el zoom no está bloqueado (`width=device-width, initial-scale=1`).
   - Quedan por debajo dos rótulos cortos de las tarjetas: «Ilustración de demostración» (12 px, mayúsculas) y el valor «[PENDIENTE]» (15.2 px, negritas).
4. **Columnas e imágenes:**
   - Las tarjetas pasan a 1 columna a 390, 2 en el catálogo y 3 en Destacados a 768, y 3 a 1440.
   - Ninguna imagen se sale de la pantalla y no hay texto recortado, nombres cortados ni desbordes.
5. **Objetivos táctiles:** ningún enlace ni botón mide menos de 44 px de alto a ninguna medida (de 9 a 36 por página). Los enlaces dentro de un párrafo quedan exentos.
6. **768 px:**
   - El héroe y «Compra con confianza» quedan apilados.
   - Los filtros del catálogo se pliegan y el pie va en 2 columnas.
   - Matiz: en Destacados, a 768, los nombres ocupan 3 renglones.

**Archivos:** `web/css/estilos.css`.

---

## Spec 5 — SEO técnico básico (15%)

**Estado actual:**
- `html lang="es"` en las 6 páginas.
- Título del inicio (54 caracteres): «HYPE DISTRICT · Sneakers de diseñador en tu talla MX». **No menciona ciudad ni país.**
- Meta description del inicio: 130 caracteres.
- **No hay** etiquetas Open Graph, ni `sitemap.xml`, ni `robots.txt`.
- No hay etiquetas `<img>`. Las ilustraciones son SVG: las de la ficha llevan `<title>` y las decorativas están ocultas a lectores de pantalla.
- Los títulos de las otras páginas son cortos («Ayuda · HYPE DISTRICT»).

**Qué cambia:**
- **Título del inicio (decidido):** «HYPE DISTRICT · Sneakers de diseñador en Querétaro, México» (58 caracteres): negocio, qué ofrece y ciudad.
  - Querétaro está confirmado en `CONTEXT.md` («Datos reales»). Se agrega «México» porque los envíos son a todo el país.
  - Cada página tiene su propio título y menciona Querétaro cuando cabe en unos 60 caracteres.
  - La meta description del inicio también dice que el negocio opera desde Querétaro con envíos a todo México.
- Meta description de unos 150 caracteres que invite a entrar, en cada página.
- Open Graph en cada página:
  - `og:title`, `og:description`, `og:url` y `og:type`.
  - `og:image`: una imagen propia de 1200×630 (la etiqueta «HD», sin fotos ni logo de Golden Goose), guardada en `web/`.
- `web/sitemap.xml` con las 6 páginas, y `web/robots.txt` que apunte al sitemap. Que abran en `https://hype-district-nine.vercel.app/sitemap.xml` y `/robots.txt`.
- Toda imagen o SVG con significado tiene texto alternativo que describe lo que muestra.

**Implementado (2026-11-26).** Las casillas se marcaron después de la verificación en el sitio publicado (ver abajo).

- **Títulos:** únicos, de 54 a 60 caracteres, y todos mencionan Querétaro.
  - Inicio: «HYPE DISTRICT · Sneakers de diseñador en Querétaro, México».
  - En la ficha, el título cambia con el modelo: «<nombre> · HYPE DISTRICT Querétaro», de 51 caracteres como máximo.
- **Meta descriptions:** de 137 a 148 caracteres, con datos solo de `CONTEXT.md`: Golden Goose 100% originales, numeración MX, envíos a todo México desde Querétaro, acabado desgastado hecho a mano en Italia e historias de Instagram.
- **`html lang="es"`** en las 6 páginas.
- **Texto alternativo:**
  - No hay etiquetas `<img>`.
  - Todas las ilustraciones de producto son `<svg role="img">` con `aria-label` y `<title>` que describen el dibujo. Por ejemplo: «Dibujo de demostración de unos Golden Goose Ball Star, blanco con detalle negro (no es foto del producto)».
  - Los íconos y el logo, que ya tienen texto al lado, quedan como decorativos (`aria-hidden`), el equivalente a `alt=""`.
- **Open Graph en las 6 páginas:**
  - `og:title`, `og:description`, `og:url` y `og:image`.
  - También `og:type`, `og:site_name`, `og:locale`, `og:image:width`/`height`/`alt`, `twitter:card` y `link rel="canonical"` (menos en la ficha; ver abajo).
- **Imagen OG:** `web/og-imagen.png`, de 1200×630 y 51 KB.
  - Estilo «Etiqueta de caja»: etiqueta blanca sobre cartón, logo «HD», titular y fila de campos con la casilla MX en rojo.
  - Sin fotos ni logo de Golden Goose.
  - Fuente para regenerarla: `docs/recursos/og-imagen-fuente.html`.
- **`web/sitemap.xml`:** 15 URL (inicio, catálogo, las 10 fichas, Nosotros, Ayuda y Mi lista).
- **`web/robots.txt`:** permite todo y apunta al sitemap.

**Listo cuando:**
- [x] El `title` es único y descriptivo: negocio, qué ofrece y ciudad, en unos 60 caracteres.
- [x] La meta description tiene unos 150 caracteres e invita a entrar.
- [x] Está `html lang="es"`.
- [x] Todas las imágenes tienen un `alt` que describe lo que muestran.
- [x] Hay etiquetas Open Graph: título, descripción e imagen.
- [x] `sitemap.xml` y `robots.txt` existen y abren en su dirección.

**Verificación (2026-11-26, sin cambiar nada, en el sitio publicado con el commit `5de0fbe`): 6/6.**
- **Método:** se leyó el HTML que recibe un buscador (sin JavaScript) y el ya renderizado, en Edge sin ventana. Se abrieron en la dirección pública `/sitemap.xml`, `/robots.txt` y `/og-imagen.png`.
1. **Títulos:**
   - Los 6 son únicos, de 54 a 60 caracteres, y todos dicen Querétaro.
   - Inicio: «HYPE DISTRICT · Sneakers de diseñador en Querétaro, México» (58).
   - Ficha ya renderizada: «Ball Star Blanco / Negro · HYPE DISTRICT Querétaro» (50).
2. **Descripciones:** las 6 son únicas, de 137 a 148 caracteres, y cierran con una invitación.
3. **Idioma:** `html lang="es"` en las 6 páginas.
4. **Texto alternativo:**
   - Hay 0 `<img>` y 0 SVG sin texto alternativo.
   - Hay 19 ilustraciones con texto alternativo descriptivo; por ejemplo: «Dibujo de demostración de unos Golden Goose Super-Star, blanco con detalle y talón negros (no es foto del producto)».
   - El resto son íconos decorativos con `aria-hidden`.
5. **Open Graph:**
   - `og:title`, `og:description`, `og:image` y `og:url` están en el HTML de las 6 páginas, antes de ejecutar JavaScript.
   - `/og-imagen.png` responde HTTP 200 (`image/png`, 51 KB, 1200×630) y tiene `og:image:alt`.
6. **Sitemap y robots:**
   - `/sitemap.xml` responde HTTP 200 (`application/xml`) con un XML válido de 15 URL, y las 15 abren con 200.
   - `/robots.txt` responde HTTP 200 (`text/plain`), permite todo y apunta al sitemap.

- **Hallazgo:**
  - El `canonical` de `producto.html` apuntaba a `/producto.html` sin `?id=`, lo que podía unir las 10 fichas en una sola URL para los buscadores.
  - Se quitó en el commit `089aa11`.
- **Matices:**
  - Al compartir una ficha, la vista previa muestra el título y la descripción generales de producto, no los del modelo, porque el modelo se carga con JavaScript.
  - La vista previa no se probó en WhatsApp ni en Facebook; solo se revisaron las etiquetas.

**Archivos:** las 6 páginas `web/*.html`, `web/sitemap.xml`, `web/robots.txt` y la imagen OG en `web/`.

---

## Spec 6 — Rendimiento y accesibilidad (8%)

**Estado actual:**
- Sin librerías externas: HTML, CSS y JS puro.
- Las fuentes se sirven desde el propio sitio y las imágenes son SVG inline.
- Ya pasó una auditoría de Impeccable (17/20).
- **No se ha medido con Lighthouse / PageSpeed Insights.**

**Qué cambia:**
- Medir el inicio publicado en PageSpeed Insights (celular) y Lighthouse, y guardar captura de los puntajes como evidencia.
- Corregir lo que impida llegar a 90. Puntos probables:
  - Precarga de fuentes.
  - Tamaño de la imagen Open Graph.
  - Contraste.
  - Nombres accesibles.
- Confirmar que no se carga ningún script que no se use. Cada página carga solo su módulo y `comun.js`.

**Implementado (2026-11-26).** Las casillas se marcaron después de la verificación en el sitio publicado (ver abajo).

**Medición inicial: PageSpeed Insights en celular, sitio publicado antes de los cambios.**
- La API pública de PageSpeed agotó su cuota diaria anónima, así que se midió en pagespeed.web.dev.

| Página | Rendimiento | Accesibilidad | Causa principal |
|---|---|---|---|
| Inicio | 100 | 96 | `<dl>` con `<p>` sueltos (en «Compra con confianza» y Contacto) |
| Catálogo | **82** | 100 | CLS 0.394: el pie salta cuando llegan las tarjetas |
| Ficha | **76** | 100 | CLS 0.801: `#ficha` se pinta con JavaScript y empuja el pie |
| Mi lista | 99 | 100 | CLS 0.065 |
| Ayuda | 100 | 100 | — |
| Nosotros | 100 | 100 | — |

En todas, además: «solicitudes que bloquean el renderizado» (la hoja de estilos, unos 130 ms) y «minifica CSS» (2 KiB).

**Correcciones:**
- **CLS:**
  - En catálogo y ficha, el aviso de carga ocupa una pantalla, así que el pie arranca fuera de la vista.
  - Mi lista se pinta enseguida desde `localStorage` y se repinta con las ilustraciones cuando llega el catálogo.
  - Resultado en local: CLS de 0 a 0.012 en las 6 páginas, a 390 y 1440 px.
- **Accesibilidad:** las notas bajo cada valor pasan a un segundo `<dd class="campo-nota">`; la vista no cambia.
- **Código sin uso:**
  - Se quitaron 62 reglas CSS del carrito y el checkout anteriores: selector de tallas, cantidades, totales, formulario, rango de precio, `display`, `.push`, `.tallas` y `.carrito`. La hoja bajó de 40.2 a 34.2 KB.
  - Se quitaron 3 variables sin uso (`--fs-display`, `--error-suave` y `--texto-tenue`), también de `CONTEXT.md`.
  - `actualizarContador` ya no se exporta, porque solo la usa `comun.js`.
  - `web/.vercelignore` deja fuera del sitio publicado `README.md` y `servir.ps1`, que solo sirven para desarrollar.
- **Imágenes:**
  - No hay fotos. Las ilustraciones son SVG dentro del HTML y se adaptan al tamaño en que se muestran.
  - `og-imagen.png` (1200×630, 51 KB) solo la usan las redes al compartir; ninguna página la descarga.
  - Las fuentes son WOFF2 propias (19–35 KB) con `unicode-range`, así que solo se descarga la parte latina.
- **Sin cambiar:**
  - La hoja de estilos sigue bloqueando el renderizado unos 130 ms y sin minificar. Quitar eso exige incrustar el CSS en cada página o agregar un paso de compilación, y las páginas sin CLS ya marcan 100.

**Listo cuando:**
- [x] El rendimiento es de 90 o más en celular.
- [x] La accesibilidad es de 90 o más.
- [x] Las imágenes son ligeras y del tamaño en que se muestran.
- [x] No hay librerías ni scripts que no se usen.

**Verificación (2026-11-29, sin cambiar nada, en el sitio publicado con el commit `509dac7`): 4/4.**
- **Medición del equipo** (pagespeed.web.dev, celular, inicio, 29 nov 2026 10:12): Rendimiento 100, Accesibilidad 100, Prácticas recomendadas 100 y SEO 100.
- **Medición del agente** en pagespeed.web.dev, celular (informe del inicio del 29 nov 2026 a las 10:10:49):

| Página | Rendimiento | Accesibilidad | Prácticas | SEO | CLS |
|---|---|---|---|---|---|
| Inicio | 100 | 100 | 100 | 100 | 0 |
| Catálogo | 92 | 100 | 100 | 100 | 0.174 |
| Ficha | 100 | 100 | 100 | 100 | 0.015 |
| Mi lista | 99 | 100 | 100 | 100 | 0.065 |
| Ayuda | 100 | 100 | 100 | 100 | 0.002 |
| Nosotros | 100 | 100 | 100 | 100 | 0 |

1. **Rendimiento ≥ 90 en celular:** cumple en las 6 páginas; la mínima es el catálogo, con 92.
2. **Accesibilidad ≥ 90:** 100 en las 6 páginas. La del inicio subió de 96 a 100 tras corregir los `<dl>`.
3. **Imágenes:**
   - No hay `<img>`: las ilustraciones son SVG dentro del HTML y se adaptan al tamaño mostrado.
   - `og-imagen.png` pesa 49.9 KB y ninguna página la carga.
   - Las fuentes WOFF2 pesan 34.1 y 18.3 KB, y `favicon.svg` 0.8 KB.
4. **Sin librerías ni scripts sin usar:**
   - Cada página carga un solo módulo propio: inicio, catálogo, ficha y Mi lista, el suyo; Ayuda y Nosotros, `comun.js`.
   - Los imports son solo `comun`, `tarjeta` e `ilustracion`, según lo que usa cada página.
   - Ninguna página carga recursos de otros dominios, y no queda ninguna clase CSS sin uso.
   - `README.md`, `servir.ps1`, `js/ayuda.js`, `carrito.html` y `js/carrito.js` dan 404 en el sitio publicado.

- **Matices:**
  - El catálogo varía entre corridas: dio 100 con CLS 0 el 26 nov y 92 con CLS 0.174 el 29 nov. Sigue arriba de 90.
  - PageSpeed aún sugiere minificar el CSS (2 KiB) y evitar que bloquee el renderizado (~130 ms); no se cambió, porque requiere un paso de compilación.

**Archivos:** los que señale la medición. La evidencia va en la nota de entrega.

---

## Spec 7 — Sin datos inventados (12%)

**Estado actual:**
- Los datos de contacto, los envíos a todo México y la historia de Golden Goose son reales y están en `CONTEXT.md`.
- **Los precios y las tallas de `web/data/productos.json` son de demostración:** no están en el contexto.
- El sitio los marca como «Precio demo» y lo avisa en el pie.
- No hay testimonios ni cifras inventadas.

**Decisión:** **opción A**, para buscar **Completo**: precios y tallas como **[PENDIENTE]** en todo el sitio.

**Implementado (2026-11-26).** Las casillas de «Listo cuando» se marcaron solo después de la verificación en el sitio publicado (ver abajo).

- **Datos:** `productos.json` tiene `precio: null` y `tallas: []` en los 10 modelos. `precio()` devuelve «[PENDIENTE]».
- **Tarjetas:** «Precio [PENDIENTE]» y «Tallas MX [PENDIENTE]».
- **Ficha:** precio y tallas en [PENDIENTE], «Pregunta por tu talla por DM en Instagram» y el botón «Agregar a mi lista». Se quitó el selector de talla.
- **Catálogo:** solo filtro por modelo y orden «Destacados» o «Nombre». Se quitaron los filtros de talla y precio.
- **«Mi lista»** (`lista.html` y `js/lista.js`, antes `carrito.html` y `carrito.js`):
  - Guarda `{id, modelo, color}` en `localStorage` (`hd-lista-v1`). El carrito viejo (`hd-carrito-v1`) se borra.
  - «Enviar por Instagram» copia la lista, avisa «Lista copiada…» y abre `https://ig.me/m/hype__district__`. Si no se puede copiar, muestra la lista para copiarla a mano.
  - «Enviar por correo» abre un `mailto:hypedistrict111@gmail.com` con asunto «Mi lista de interés · HYPE DISTRICT» y un modelo y color por renglón.
  - El menú dice «Mi lista» y usa ícono de marcador.
- **Inicio:** «Cómo comprar» pasa a «Elige los modelos que te gustan», «Agrégalos a tu lista» y «Te confirmamos todo antes de pagar».
- **Pie de las 6 páginas:** «los modelos son de ejemplo, precios y tallas están [PENDIENTE]».
- **Ayuda:** los pendientes de las políticas se muestran como «[PENDIENTE]» en vez de «Por definir».
- **Evidencia del agente** (local, antes de publicar):
  - HTML renderizado de las 6 páginas: 0 precios con «$», 0 tallas numéricas y 0 menciones de «carrito» o «checkout». La excepción es Ayuda, donde una pregunta frecuente de `docs/politicas/` dice «agrégalo al carrito» (texto de la tienda oficial).
  - Prueba con clics en Chrome:
    - Agregar guarda modelo y color, y el contador sube a 1.
    - El `mailto` lleva el destinatario, el asunto y la lista.
    - «Enviar por Instagram» muestra «Lista copiada…» y apunta a `ig.me/m/hype__district__`. Durante la prueba se bloqueó la apertura de Instagram.
    - «Quitar» vacía la lista.
  - Detector de Impeccable: 0 hallazgos en inicio, catálogo, ficha y lista, en 1440 y 390 px.
- **Nombres de los modelos:** los 10 nombres son de ejemplo, porque el inventario está [PENDIENTE] en `CONTEXT.md`. Se declaran en el catálogo («Modelos de ejemplo · Inventario [PENDIENTE]»), en el pie y en la nota de entrega.
- **Códigos:** los códigos HD-GG-… se quitaron (commit `02daaca`). Los lotes decorativos (HD·WEB·…, HD·NOS·…) se quitaron después de la verificación (commit «Quita los lotes decorativos de todas las páginas»).

**Qué cambia:**
- **Datos:** `web/data/productos.json` deja de tener precios y tallas inventados. `precio` y `tallas` quedan vacíos (`null` / `[]`) y el código los muestra como [PENDIENTE].
- **Tarjetas** (inicio, catálogo, relacionados): «Precio: **[PENDIENTE]**» y «Tallas MX: **[PENDIENTE]**».
- **Ficha de producto:**
  - El precio se muestra como **[PENDIENTE]**.
  - El selector de talla se cambia por «Tallas MX: **[PENDIENTE]**. Pregunta por tu talla por DM», con enlace a Instagram.
  - «Agregar al carrito» se cambia por el botón de contacto del Spec 2.
- **Catálogo:**
  - Se quitan los filtros por talla y por precio, porque sin datos no se puede filtrar.
  - Queda el filtro por modelo.
  - El orden se reduce a «Destacados» y «Nombre (A–Z)».
- **El carrito se reemplaza por una «Lista de interés»** (decidido el 2026-11-26):
  - Se guarda en `localStorage` y solo lleva **modelo y color** de cada par. No lleva talla, precio ni total.
  - El texto «Carrito» del menú cambia a **«Mi lista»** en las 6 páginas. El contador cuenta los modelos de la lista.
  - En la ficha, «Agregar al carrito» pasa a **«Agregar a mi lista»**.
  - Desaparecen el checkout simulado, el subtotal y el total.
  - Al final de la lista hay dos botones:
    - **«Enviar por Instagram»:** copia la lista al portapapeles, avisa en pantalla que se copió («Lista copiada: pégala en el chat») y abre `https://ig.me/m/hype__district__`.
    - **«Enviar por correo»:** abre un `mailto:hypedistrict111@gmail.com` con asunto y con la lista en el cuerpo, un modelo y color por renglón.
  - Si el navegador no deja copiar, se muestra la lista seleccionable para copiarla a mano.
- Revisar todo el sitio contra «Datos reales» de `CONTEXT.md`: teléfonos, dirección, años, cifras y testimonios.
- Únicos datos permitidos:
  - Instagram, correo, envíos a todo México y Querétaro.
  - El año 2000, Marghera, Venecia y los fundadores de Golden Goose.
  - «100% originales», que es la promesa de la marca registrada en el contexto.
- Quitar del pie el aviso «productos, precios y tallas son de ejemplo», porque ya no aplica. Se conserva «sitio académico» y «pago simulado».

**Listo cuando:**
- [x] Todo precio, teléfono, dirección, año, cifra o testimonio es real o dice [PENDIENTE].
- [x] **Completo:** todo dato del sitio está en el archivo de contexto o dice [PENDIENTE]. *(Matiz: los nombres de los modelos son de ejemplo y están declarados como tales.)*
- [x] Ninguna página muestra un precio ni una talla que no estén en `CONTEXT.md`. Se comprueba buscando «$» y números de talla en el HTML ya renderizado de las 6 páginas.
- [x] La «Lista de interés» guarda modelo y color en `localStorage`; «Enviar por Instagram» copia la lista, avisa y abre `ig.me/m/hype__district__`; «Enviar por correo» abre el correo a hypedistrict111@gmail.com con la lista en el cuerpo. El menú dice «Mi lista». *(Matiz: la copia al portapapeles con su aviso se probó en local con clics reales en Chrome; en producción solo se comprobó el enlace.)*

**Verificación (2026-11-26, sin cambiar nada, en el sitio publicado con el commit `02daaca`).** Se revisó el HTML ya renderizado de las 6 páginas: inicio, catálogo, producto, `lista.html?demo=1`, ayuda y nosotros.

| Página | «$» | Tallas | «carrito» | Códigos HD-GG |
|---|---|---|---|---|
| Inicio | 0 | 0 | 0 | 0 |
| Catálogo | 0 | 0 | 0 | 0 |
| Producto | 0 | 0 | 0 | 0 |
| Mi lista | 0 | 0 | 0 | 0 |
| Ayuda | 0 | 0 | 0 | 0 |
| Nosotros | 0 | 0 | 0 | 0 |

- **Otros datos:**
  - Sin teléfonos, testimonios ni años.
  - WhatsApp [PENDIENTE].
  - Querétaro y el correo están confirmados en `CONTEXT.md`.
  - Únicas cifras: «100% originales» (está en el contexto), «10 modelos» (conteo real del catálogo de ejemplo) y la numeración de los pasos.
- **Mi lista en producción:**
  - 2 modelos de ejemplo con modelo y color, sin talla ni precio.
  - «Enviar por Instagram» apunta a `https://ig.me/m/hype__district__`.
  - El `mailto` va a hypedistrict111@gmail.com con un modelo por renglón.
  - «Mi lista» aparece en el menú de las 6 páginas.
- **Matiz encontrado:** quedaban lotes decorativos (HD·WEB·01, HD·NOS·01…) que podían parecer códigos inventados. Se quitaron en un commit aparte.

**Hallazgo fuera de los specs, en la misma verificación: Ayuda estaba rota en producción.**
- **Qué pasaba:** Vercel solo publica `web/`, y Ayuda leía `../docs/politicas/*.md`, que en el sitio publicado da error 404.
  - La página mostraba «No pudimos cargar las políticas… ejecuta web/servir.ps1 y abre http://localhost:8080/web/ayuda.html», con rutas técnicas a la vista del visitante.
  - Se renderizaban 0 documentos.
  - En local funcionaba porque el servidor sirve todo el repositorio. Por eso el agente no lo vio antes: nunca había verificado Ayuda en producción.
- **Corrección:** commit «Corrige Ayuda en producción tras verificación».
  - Las preguntas frecuentes y las políticas quedan como HTML estático dentro de `ayuda.html`.
  - Se elimina `js/ayuda.js` junto con su mensaje de error.
- **Verificación posterior:** en el sitio publicado, ver la nota de entrega.

**Archivos:** `web/data/productos.json`, `web/js/tarjeta.js`, `web/js/producto.js`, `web/js/catalogo.js`, `web/catalogo.html`, `web/js/carrito.js`, el pie de las 6 páginas y `web/index.html` (cuando se implemente; no se tocó al escribir este spec).

---

## Spec 8 — Proceso con el agente (10%)

**Estado actual:**
- `CONTEXT.md` ya tiene las secciones de la plantilla: commit «Contexto con secciones de la plantilla».
- Este `specs.md` va en el commit «Specs del parcial».
- Ya hubo pedidos de verificación sin cambiar nada: `/impeccable audit` y `/impeccable critique`, y después sus correcciones en commits aparte.
- El repo tiene muchos commits con mensaje descriptivo. **Falta** uno que diga «versión aprobada» y **falta** la nota de entrega.

**Qué cambia:**
- Crear `NOTA-DE-ENTREGA.md` con:
  - Qué se le pidió al agente.
  - Qué falló o inventó. Ejemplos del historial:
    - El error de las etiquetas `<0 class="celda-producto">` en Destacados.
    - Decir que el reporte de auditoría se había subido a GitHub cuando Impeccable lo deja solo en el equipo.
    - Precios de demostración que no estaban en el contexto.
    - Mencionar el comprobante de compra antes de definir el proveedor.
  - Qué ajustó el equipo.
- Hacer un commit final con el mensaje «Versión aprobada» cuando el equipo revise el sitio.

**Listo cuando:**
- [ ] El archivo de contexto tiene las secciones de la plantilla (negocio, cliente, tono, diseño, datos reales, reglas).
- [ ] `specs.md` tiene un spec por criterio de esta hoja, cada uno con «listo cuando».
- [ ] Hay al menos un pedido de verificación al agente sin cambiar nada, y la corrección que se hizo después.
- [ ] Hay al menos cuatro commits con nota, y uno dice «versión aprobada».
- [ ] La nota de entrega dice qué se le pidió, qué falló o inventó el agente y qué ajustó el equipo.

**Archivos:** `CONTEXT.md`, `specs.md`, `NOTA-DE-ENTREGA.md`.

---

## Spec 9 — Argumento de negocio (5%)

**Estado actual:** no existe.

**Qué cambia:**
- Escribir tres frases, en la nota de entrega o en `web/README.md`, que decidan entre HTML/CSS/JS puro y WordPress para HYPE DISTRICT.
- Deben apoyarse en al menos dos de las preguntas vistas en clase, con datos del negocio:
  - **Quién cambia los textos:** Malco carga los productos y su socio no programa.
  - **Cada cuánto cambian:** el catálogo cambia con cada par sobre pedido y con cada campaña.
  - **Si vende:** sí, con carrito y pagos (WooCommerce).
- La decisión y su redacción son del equipo.

**Listo cuando:**
- [ ] **Completo:** decide y se apoya en al menos dos de las preguntas vistas (quién cambia los textos, cada cuánto cambian, si vende, agenda o publica seguido), hablando de HYPE DISTRICT.

**Archivos:** `NOTA-DE-ENTREGA.md` o `web/README.md`.

---

## Spec 10 — Bitácora de equipo (5%)

**Estado actual:**
- No existe.
- El historial de Git y la sección «Historial» de `CONTEXT.md` tienen fechas, pero no dicen quién hizo qué.
- El rol del socio está **[PENDIENTE]**.

**Qué cambia:**
- Crear `BITACORA.md` con una tabla `Fecha | Integrante | Qué hizo`, desde el 2026-11-17.
- Debe incluir a todos los integrantes y los aportes de quien no tuvo laptop: revisión, textos, decisiones, pruebas en celular.
- Los nombres y aportes los llena el equipo. El agente solo puede proponer las fechas de los commits como referencia.

**Listo cuando:**
- [ ] **Completo:** dice quién, qué y cuándo, con todos los integrantes. En trabajo individual: qué y cuándo.

**Archivos:** `BITACORA.md`.

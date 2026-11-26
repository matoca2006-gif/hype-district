---
name: HYPE DISTRICT
description: 'Etiqueta de caja. Sistema visual propuesto y construido para las plantillas de Instagram de Navidad 2026, semana 1. La paleta es la oficial desde 2026-11-26 (guía de marca §6); tipografías y logo siguen como propuesta.'
colors:
  carton: "#1a1a1a"
  etiqueta: "#ffffff"
  tinta: "#111111"
  rojo: "#e0322b"
  sobre-carton: "#f2efea"
typography:
  display:
    fontFamily: "Archivo, sans-serif"
    fontSize: "300px"
    fontWeight: 900
    lineHeight: 0.8
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Archivo, sans-serif"
    fontSize: "106px"
    fontWeight: 900
    lineHeight: 1.02
    letterSpacing: "-0.035em"
  headline-md:
    fontFamily: "Archivo, sans-serif"
    fontSize: "96px"
    fontWeight: 900
    lineHeight: 1.02
    letterSpacing: "-0.035em"
  headline-sm:
    fontFamily: "Archivo, sans-serif"
    fontSize: "86px"
    fontWeight: 900
    lineHeight: 1.02
    letterSpacing: "-0.035em"
  lede:
    fontFamily: "Archivo, sans-serif"
    fontSize: "44px"
    fontWeight: 500
    lineHeight: 1.18
    letterSpacing: "-0.01em"
  field-value:
    fontFamily: "Archivo, sans-serif"
    fontSize: "46px"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.02em"
  field-key:
    fontFamily: "Archivo Narrow, Archivo, sans-serif"
    fontSize: "24px"
    fontWeight: 700
    letterSpacing: "0.12em"
  wordmark:
    fontFamily: "Archivo, sans-serif"
    fontSize: "30px"
    fontWeight: 900
    letterSpacing: "0.02em"
  action:
    fontFamily: "Archivo, sans-serif"
    fontSize: "40px"
    fontWeight: 900
    letterSpacing: "-0.01em"
rounded:
  etiqueta: "14px"
  pill: "999px"
spacing:
  filete: "3px"
  margen-lamina: "96px"
  padding-etiqueta: "56px"
  celda: "18px 20px 22px"
  aire-bloque: "44px"
components:
  etiqueta:
    backgroundColor: "{colors.etiqueta}"
    textColor: "{colors.tinta}"
    rounded: "{rounded.etiqueta}"
    padding: "56px 56px 44px"
  campo:
    textColor: "{colors.tinta}"
    typography: "{typography.field-value}"
    padding: "{spacing.celda}"
  campo-mx:
    backgroundColor: "{colors.rojo}"
    textColor: "{colors.etiqueta}"
    typography: "{typography.field-value}"
    padding: "{spacing.celda}"
  accion:
    backgroundColor: "{colors.rojo}"
    textColor: "{colors.etiqueta}"
    typography: "{typography.action}"
    rounded: "{rounded.pill}"
    padding: "22px 30px 22px 34px"
  lamina-feed:
    backgroundColor: "{colors.carton}"
    textColor: "{colors.sobre-carton}"
    width: "1080px"
    height: "1350px"
    padding: "160px 96px 72px"
  lamina-reel:
    backgroundColor: "{colors.carton}"
    textColor: "{colors.sobre-carton}"
    width: "1080px"
    height: "1920px"
    padding: "400px 96px 300px"
---

# Design System: HYPE DISTRICT

> **Estado:** sistema propuesto y construido para las plantillas de Instagram de la semana 1 de Navidad 2026 (`campanas/navidad-2026/posts-semana-1/`). Los colores y tipografías oficiales de marca siguen **por definir** en `docs/guia-de-marca.md`; este documento registra lo que se publicó, no una identidad cerrada. Si la marca fija su identidad, ésta manda.

## Overview

**Creative North Star: "Etiqueta de caja"**

Cada lámina es la etiqueta pegada en una caja de sneakers. El suelo es cartón casi negro a sangre; encima va una sola etiqueta adhesiva blanca, la única superficie de lectura. La información se ordena como en un inventario: campos con nombre (MARCA, DESDE, NUMERACIÓN), filetes negros que arman la retícula, un código de lote legible y una franja de código de barras decorativa. La talla MX es el dato estrella y es lo único que se pinta de rojo, junto con la acción.

El tono es de tienda seria y cuidadosa, no de lujo minimalista: títulos enormes en Archivo 900 en mayúsculas que llenan la etiqueta, datos secos en Archivo Narrow espaciado, cero fotografía de producto. El premium sale del orden y del oficio tipográfico, no de la exageración. Se rechaza el post de lujo con foto de producto al centro.

La densidad es alta pero ordenada: todo cabe en la etiqueta, y lo que vive fuera (marca, lote, acción, pie) se queda en el cartón, alineado al margen de 96 px.

**Key Characteristics:**
- Suelo de cartón oscuro a sangre y una sola etiqueta blanca por lámina.
- Retículas de campos con filetes de 3 px en tinta.
- Rojo reservado para la casilla MX y la acción.
- Archivo pesado en mayúsculas para títulos; Archivo Narrow espaciado para claves y metadatos.
- Código de lote legible y código de barras decorativo como firma.

## Colors

Paleta casi monocroma de cartón, papel y tinta, con un solo rojo de señal.

### Primary
- **Rojo Señal** (`rojo`): rellena la casilla MX de la retícula de campos y la píldora de acción («Desliza», «Pregunta por tu talla por DM»). Texto encima siempre en blanco. También marca la selección de texto, el foco y el subrayado de enlaces en la vista previa.

### Neutral
- **Cartón de Caja** (`carton`): suelo a sangre de toda lámina y de la página de vista previa.
- **Papel de Etiqueta** (`etiqueta`): la etiqueta adhesiva; única superficie de lectura.
- **Tinta** (`tinta`): todo el texto sobre la etiqueta, los filetes, el código de barras y la estrella dibujada.
- **Blanco Hueso** (`sobre-carton`): texto sobre el cartón (marca, lote de esquina, pie, prosa de la vista previa). Es cálido a propósito para no competir con el blanco de la etiqueta.

### Named Rules
**The Una Sola Señal Rule.** El rojo sólo aparece en la casilla MX y en la acción. Nunca en títulos, filetes ni decoración. Si una lámina no tiene casilla MX ni acción, no lleva rojo.

**The Paleta Es Contenido Rule.** Los colores de las muestras de los looks (índigo, camel, carbón…) son datos del contenido, no tokens del sistema. Se escriben por look y no se reutilizan como acentos.

## Typography

**Display Font:** Archivo (variable 400–900, auto-hospedada en `fonts/`, con sans-serif de respaldo)
**Label Font:** Archivo Narrow (variable 400–700, con Archivo y sans-serif de respaldo)

**Character:** Una sola familia en dos anchos. Archivo ancho y pesado grita como la impresión de una caja; Archivo Narrow espaciado habla como los rótulos de campo de una etiqueta de inventario.

### Hierarchy
- **Display** (900, 300 px, 0.8, en mayúsculas): una cifra protagonista que llena la etiqueta (p. ej. «2000»). Una por lámina como máximo.
- **Headline** (900, 1.02, mayúsculas, `text-wrap: balance`): título de lámina, en tres pasos según la longitud del texto: por defecto para títulos cortos, **headline-md** para títulos medianos y **headline-sm** para títulos largos (valores en el frontmatter). Se elige el paso; no se inventan tamaños intermedios.
- **Lede** (500, 44 px, 1.18, máx. 22ch, `text-wrap: pretty`): una frase de apoyo bajo el título; `strong` sube a 900.
- **Field value** (800, 46 px, 1): valor de un campo. Variante corta de 34 px / 1.08 para valores de varias palabras. Listas de contenido usan 800 a 50 px; tallas, 900 a 50 px con cifras tabulares.
- **Field key** (Narrow 700, 22–26 px, tracking 0.10–0.16em, mayúsculas): clave del campo, cabecera de lista, lote, pie y esquinas del cartón.
- **Wordmark** (900, 30 px, tracking 0.02em, mayúsculas): «HYPE DISTRICT» arriba a la izquierda sobre el cartón.
- **Action** (900, 40 px, mayúsculas): texto de la píldora roja.

### Named Rules
**The Tres Pasos Rule.** El título usa headline, headline-md o headline-sm según su longitud, o display para una sola cifra. Un tamaño fuera de esos pasos es una excepción de lámina, no una regla.

**The Dos Anchos Rule.** Archivo ancho para lo que se lee de lejos (títulos, valores, acción); Archivo Narrow espaciado para lo que nombra o clasifica (claves, lotes, cantidades). No se cruzan.

**The Cifras Tabulares Rule.** Lotes, cantidades y tallas usan `font-variant-numeric: tabular-nums`.

## Layout

Las láminas se diseñan a tamaño real: feed a 1080 × 1350 (4:5) y reel a 1080 × 1920 (9:16). Margen lateral fijo de 96 px. En feed, el cartón deja 160 px arriba para la banda de marca y lote, y la etiqueta se estira en columna flexible hasta 48 px sobre la acción. En reel, el contenido respeta la zona segura de Instagram (texto entre 300 y 400 px de los bordes superior e inferior) y la etiqueta tiene altura mínima de 980 px.

Dentro de la etiqueta, el título va arriba y los bloques de datos (campos, tallas, muestras, lote) se empujan al fondo con `margin-top: auto`, de modo que la etiqueta siempre termina en retícula + código de barras. El elemento que precede al bloque anclado deja siempre al menos `spacing.aire-bloque` de aire, aunque la etiqueta vaya llena: si el texto no cabe con ese aire, se baja un paso de headline. Las retículas de campos usan columnas iguales (1, 2 o 3); dos retículas apiladas comparten filete eliminando el borde superior de la segunda.

Las esquinas del cartón siguen un patrón fijo: marca arriba a la izquierda, código de lote o folio (`HD·S1·01/06`, `01/05`) arriba a la derecha, acción abajo a la izquierda o pie abajo a la derecha.

Existe una variante superpuesta para reels (`?solo=p2-N&overlay=1`, exportada como `exports/p2-N-overlay.png`): fondo transparente, etiqueta a la altura de su contenido y anclada abajo, sin esquinas ni pie, para colocar sobre las tomas.

## Elevation & Depth

Plano salvo por un objeto: la etiqueta. Es la única superficie elevada y lleva una sombra doble, corta y suave, como un adhesivo sobre cartón (ver sidecar). Nada más proyecta sombra: ni campos, ni píldora, ni estrella. La variante superpuesta usa una sombra un poco más amplia para despegar la etiqueta del video.

### Named Rules
**The Un Solo Adhesivo Rule.** Una etiqueta por lámina y sólo ella tiene sombra. La jerarquía dentro de la etiqueta se resuelve con filetes y peso tipográfico, nunca con más capas.

## Shapes

Esquinas apenas redondeadas en la etiqueta (`rounded.etiqueta`), como un adhesivo troquelado. Todo lo interior es recto: celdas, tallas, muestras y listas son rectángulos con filetes de 3 px en tinta. La única forma totalmente redonda es la píldora de acción, que vive fuera de la etiqueta. Los iconos son SVG de trazo (flecha de 5 px con remate cuadrado; estrella de cinco puntas con unión en ángulo), en `currentColor`.

## Components

### Etiqueta
- **Character:** el adhesivo blanco; único contenedor de lectura.
- **Shape:** esquinas suaves (`rounded.etiqueta`).
- **Background / texto:** papel de etiqueta con tinta.
- **Padding:** 56 px a los lados y arriba, 44 px abajo.
- **Shadow:** ver Elevation & Depth.

### Retícula de campos
- **Estructura:** lista de definiciones en columnas iguales, filete de 3 px arriba y abajo y entre celdas; la primera celda va al ras izquierdo sin padding.
- **Celda:** clave en Field key, valor en Field value, 8 px entre ambos.
- **Casilla MX:** la celda de numeración se rellena de rojo con texto blanco y conserva su padding izquierdo aunque sea la primera.

### Acción
- **Shape:** píldora (`rounded.pill`).
- **Color:** rojo con texto blanco, 900 en mayúsculas.
- **Contenido:** verbo + flecha SVG de 56 × 28 px, o una instrucción corta sin flecha en la lámina de cierre.
- **Posición:** sobre el cartón, abajo a la izquierda, nunca dentro de la etiqueta.

### Lote y código de barras
- **Firma del sistema:** franja de código de barras de 84 px de alto que ocupa el ancho restante, generada a partir del código de lote (decorativa, no escaneable), con el lote legible en Narrow a la derecha («LOTE HD·S1·01», «TOMA 1»).
- **Posición:** al pie de la etiqueta.

### Lista de contenido
- **Uso:** «contenido de la caja» de un look. Filas separadas por filetes de 3 px; cantidad en Narrow tabular (`01`, `+`) y prenda en 800 a 50 px. Primera fila de cabecera «CANT. / PRENDA» en Field key, con menos padding. La fila «+» baja a peso 500.
- **Tras muestras:** cuando sigue a la fila de muestras, la lista se compacta (44 px por prenda, cabecera de 22 px, 32 px de separación).

### Fila de muestras
- **Uso:** paleta de un look, anclada al fondo de la etiqueta y seguida por la lista de contenido.
- **Estructura:** tres columnas con borde de 3 px; bloque de color de 68 px arriba y nombre en Narrow mayúsculas (22 px) abajo. El título que la precede deja 36 px.
- **Color:** el relleno de cada muestra es dato del look (ver Paleta Es Contenido), no un token.

### Rejilla de tallas / opciones
- **Estructura:** celdas iguales con borde de 3 px y cifras en 900 tabulares, centradas. Sirve para tallas MX y para opciones de respuesta (1, 2, 3).

### Estrella dibujada
- Estrella de trazo en tinta: pequeña (92 px) en la esquina superior derecha de la etiqueta, o grande (380 px) como ilustración de lámina. Es un dibujo propio, nunca el logo de Golden Goose.

## Do's and Don'ts

### Do:
- **Do** poner una sola etiqueta blanca por lámina sobre cartón a sangre, con margen lateral de 96 px.
- **Do** expresar los datos como campos con clave y valor separados por filetes de 3 px en tinta.
- **Do** reservar el rojo para la casilla MX y la píldora de acción.
- **Do** cerrar cada etiqueta con el código de barras decorativo y un lote legible.
- **Do** usar Archivo 900 en mayúsculas para títulos y Archivo Narrow espaciado para claves, lotes y folios.
- **Do** dibujar iconos como SVG de trazo en `currentColor`.

### Don't:
- **Don't** centrar una foto de producto como protagonista; la etiqueta es el protagonista.
- **Don't** usar el rojo en títulos, filetes, fondos de etiqueta o decoración.
- **Don't** apilar superficies con sombra dentro de la etiqueta ni poner más de una etiqueta por lámina.
- **Don't** usar el logo oficial de Golden Goose; la estrella es siempre un dibujo de trazo propio.
- **Don't** redondear celdas, tallas o muestras; sólo la etiqueta y la píldora tienen radio.

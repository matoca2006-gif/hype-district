# CONTEXT.md — HYPE DISTRICT

> Documento de contexto del proyecto. Sirve para el equipo (Malco y su socio), el coach, la profesora y los asistentes de IA que trabajen en el proyecto.
> **Última actualización:** 2026-11-17 · **Responsable:** Malco Ian Torres Carrera
> Convención: **[PENDIENTE]** = no definido aún · **[SUPUESTO]** = asumido, falta confirmar · **[URGENTE]** = bloquea la temporada navideña · **[EN PAUSA]** = detenido a propósito, se retoma después.

> ## ⚠️ Regla del repositorio
> **Este repositorio es para documentación, planeación, campañas y el sitio académico `web/`.**
> El sitio en Hostinger (WordPress, WooCommerce, Kadence y su child theme, Elementor, la base de datos y los archivos del servidor) **queda fuera del repositorio**:
> - No se sube al repo ningún archivo del sitio de Hostinger: ni el child theme, ni código, plugins, respaldos o exportaciones.
> - Ningún colaborador ni asistente de IA accede, descarga ni modifica el sitio de Hostinger como parte del trabajo de este repositorio.
>
> **Excepción permitida: `web/`.** Es un sitio independiente de HYPE DISTRICT para la **materia de programación**, hecho en HTML, CSS y JavaScript puro, con productos y precios de demostración. No es el sitio de Hostinger, no usa WordPress y **no se sube a Hostinger**.

---

## 1. Resumen

**HYPE DISTRICT** es una tienda en línea de sneakers premium y de diseñador en México.

- **Sitio:** https://hypedistrict.com.mx
- **Marca inicial:** Golden Goose
- **Siguiente marca:** Veja
- **Visión a largo plazo:** vender muchas marcas de diseñador, como Alexander McQueen, Balenciaga, Gucci y Prada.
- **Mercado:** todo México.

## 2. Problema y propuesta de valor

- **Problema:** en México es difícil conseguir tenis de diseñador **originales**, de forma **confiable** y **en un solo lugar**.
- **Propuesta:** un canal propio y profesional, la tienda web, para vender sneakers premium originales a todo el país, con tallas en numeración MX.
- **Origen:** el negocio empezó vendiendo por **historias de Instagram**. La tienda web es la evolución profesional de ese canal.

## 3. Equipo y partes interesadas

| Persona | Rol | Acceso |
|---|---|---|
| Malco Ian Torres Carrera | Socio. Desarrollo del sitio, carga de productos, campañas, tracking y landing page | Hostinger, WordPress, repositorio |
| Socio | Socio del negocio. **[PENDIENTE]** qué funciones tiene | **[PENDIENTE]** repositorio o solo panel de WordPress |
| Coach / mentor | Revisa avances | Carpeta de Drive "Malco Torres (Coaching)" |
| Profesora (clase con Gennova Innovation) | Revisa avances de tracking, landing page y campañas | Carpeta compartida con las ligas del sitio |
| Asesora de ventas | Recomendó vender a todo México y empezar con Golden Goose, luego Veja | — |

- **Contacto de la empresa:**
  - Instagram: `@hype__district__`
  - Correo: hypedistrict111@gmail.com (la cuenta de Instagram está registrada con este correo)
  - WhatsApp: **[PENDIENTE: número]**
- Hostinger y el sitio están registrados con el **correo personal** de Malco.

## 4. Clientes

- Personas en México interesadas en **sneakers de lujo y marcas de diseñador**.
- En temporada navideña también quien busca un **regalo premium**.

## 5. Alcance

### Dentro del alcance

- Tienda e-commerce: catálogo, tallas MX, carrito y pagos.
- Landing page de campaña.
- Tracking y analítica.
- Campañas de marketing, empezando por la **campaña navideña Golden Goose "regalo de Navidad"**.
- Envíos a todo México.

### Fuera del alcance (por ahora)

- Marcas distintas de Golden Goose antes de Veja. *(Confirmado.)*
- Envíos fuera de México. *(Confirmado.)*
- Marketplaces (Mercado Libre, Amazon), tienda física y app móvil. *(Propuesto: nunca se mencionaron. Falta confirmar con el socio.)*

### Por decidir

- **[PENDIENTE]** ¿Se sigue vendiendo por Instagram en paralelo al sitio? La cuenta sigue activa.

## 6. Stack técnico

| Capa | Tecnología |
|---|---|
| CMS | WordPress |
| E-commerce | WooCommerce |
| Tema | Kadence + **child theme** |
| Constructor visual | Elementor Free |
| Hosting | Hostinger |
| Base de datos | MySQL (la de WordPress) |
| Dominio | hypedistrict.com.mx |
| Control de versiones | Git + GitHub privado: https://github.com/matoca2006-gif/hype-district (solo documentación, planeación y campañas; ver la regla al inicio) |

## 7. Estado actual (17 nov 2026)

- El sitio está **casi terminado** y publicado en Hostinger con su dominio.
- Kadence, el child theme, Elementor y WooCommerce están instalados.
- Las campañas ya están en trabajo.
- **[PENDIENTE]** Cuántos productos hay cargados.
- **[SUPUESTO]** Se trabaja **directo en el servidor**, sin copia local (LocalWP o XAMPP) ni sitio de staging.
- **Forma de cargar productos:** cada par se carga con **modelo, tallas MX, precio y foto**.

## 8. Etapas (roadmap)

| Etapa | Periodo | Objetivo |
|---|---|---|
| 1 | Nov–dic 2026 | Lanzar y vender Golden Goose. Campaña navideña "regalo de Navidad" |
| 2 | Ene–mar 2027 | Consolidar las ventas de Golden Goose |
| 3 | Después de mar 2027 | Agregar Veja |
| Visión | Largo plazo | Multimarca de diseñador (Alexander McQueen, Balenciaga, Gucci, Prada…) |

- **Metas numéricas:** **[PENDIENTE]** No hay meta de pares ni de ingresos por etapa.
- **Entregas de la clase (Gennova Innovation):** **[PENDIENTE]** fechas exactas. Los avances se documentan en la carpeta compartida con la profesora y en el Drive de coaching.

## 9. Operación

### 9.1 Proveedor e inventario — **[EN PAUSA]**

> **En pausa, se retoma después.** Decisión de Malco (2026-11-17). No proponerlo como siguiente paso hasta que se reactive.

- **Problema principal del negocio:** hoy **no hay proveedor confiable**.
- **Antecedente:** compraban en un grupo de suscripción de proveedor ("Nista"). En una venta, un par de Golden Goose costó alrededor de $8,000 MXN y se vendió en alrededor de $10,000 MXN. La entrega tardó **mes y medio**.
- **Modelo actual:** **sobre pedido** (sin stock físico).
- **Meta original:** tener proveedor definido para el **13 nov 2026**. Esa fecha ya pasó. **[EN PAUSA]** si ya hay proveedor o un candidato.

### 9.2 Entrega en Navidad — **[URGENTE]**

**Riesgo:** con tiempos de mes y medio, un pedido hecho a mediados de noviembre llegaría a inicios de enero, después del 25 de diciembre.

Opciones por decidir:

1. Preventa con entrega después del 25, comunicada claramente al cliente.
2. Tarjeta de regalo o certificado impreso para entregar el 24 o 25, con los tenis después.
3. Buscar un proveedor más rápido.
4. Comprar algunos pares en stock con las tallas más vendidas.

**[PENDIENTE]** Decisión. Esta decisión define el mensaje de la campaña navideña.

### 9.3 Autenticidad

**[PENDIENTE]** Cómo se comprueba y comunica que el producto es original (facturas, certificado, etiquetas). Depende del proveedor elegido.

### 9.4 Pagos

**[PENDIENTE]** Pasarela (Mercado Pago, Stripe, Conekta, OpenPay, PayPal…), meses sin intereses y pago en OXXO.

### 9.5 Envíos

- La meta es enviar a **todo México**.
- **[PENDIENTE]** Paquetería o agregador (Envia.com, Skydropx…) y costo de envío (gratis o con costo).

## 10. Marketing y tracking

- **Canal histórico:** historias de Instagram.
- **Canal de pauta:** **[SUPUESTO]** Meta (Instagram y Facebook). Falta confirmar.
- **Herramientas de tracking:** **[PENDIENTE]** Meta Pixel, GA4, Google Tag Manager, TikTok Pixel.
- **Landing page:** existe. Los links de la campaña navideña van a la **página de inicio** (https://hypedistrict.com.mx) con UTM.
- **Pauta pagada:** la semana 1 de la campaña navideña va **sin pauta**, solo orgánico. Semanas 2–4: **[PENDIENTE]**.
- **Campaña activa:** Golden Goose como regalo de Navidad (nov–dic 2026).
- El tracking, la landing page y las campañas son el foco de la clase con Gennova Innovation.

## 11. Catálogo

- **Definido:** las tallas se manejan en **numeración MX**.
- **[PENDIENTE]**
  - Modelos de Golden Goose (Super-Star, Ball Star, Hi Star…)
  - Rango de tallas
  - Rango de precios y margen objetivo. Los ~$2,000 por par fueron un caso único, no un objetivo.
  - Si los precios llevan IVA incluido

## 12. Legal y políticas

Todo **[PENDIENTE]**:

- Constitución formal de la empresa (persona moral o persona física con actividad empresarial).
- Facturación (CFDI).
- Aviso de privacidad (obligatorio por la LFPDPPP).
- Términos y condiciones.
- Política de cambios y devoluciones (cambio de talla, plazos).

## 13. Control de versiones (Git)

- **Remoto:** https://github.com/matoca2006-gif/hype-district (privado), rama `main`.
- **Regla:** el repositorio es para **documentación, planeación, campañas y el sitio académico `web/`**. El sitio en Hostinger queda fuera (ver la regla al inicio).

### Qué se versiona

- Documentación (`CONTEXT.md`, `PRODUCT.md`, `DESIGN.md`, `docs/`)
- Planeación y campañas (`campanas/`), incluidas las plantillas gráficas de Instagram (HTML/CSS y sus PNG)
- Contexto de diseño de Impeccable (`.impeccable/design.json`, `.impeccable/surfaces/`)
- Sitio académico `web/` (materia de programación): HTML, CSS y JavaScript puro, con datos de demostración en `web/data/`

### Qué NO se versiona (nunca)

- Nada del sitio: el child theme, el tema Kadence, Elementor, WooCommerce, el núcleo de WordPress, plugins, imágenes subidas y `wp-config.php`
- La base de datos, respaldos y exportaciones del sitio
- Contraseñas, llaves y accesos (Hostinger, WordPress, pasarelas)

`.gitignore` bloquea estos archivos como medida de seguridad.

### Estructura

```
.
├── CONTEXT.md                          # este documento
├── PRODUCT.md                          # contexto de producto para Impeccable
├── DESIGN.md                           # sistema visual propuesto «Etiqueta de caja»
├── README.md
├── .gitignore
├── docs/
│   ├── guia-de-marca.md                # tono de voz, mensajes, palabras sí/no, atención IG/WhatsApp
│   ├── plan-de-tracking.md             # eventos Meta Pixel y GA4, UTMs, KPIs semanales
│   ├── plantilla-ficha-producto.md     # estructura de ficha y ejemplo Super-Star
│   └── politicas/                      # BORRADORES (no publicados en el sitio)
│       ├── cambios-y-devoluciones.md
│       ├── envios.md
│       ├── garantia-de-autenticidad.md
│       └── preguntas-frecuentes.md
└── campanas/
    └── navidad-2026/
        ├── calendario-contenido.md     # 4 semanas de posts e historias de Instagram
        ├── brief-semana-1.md           # producción de la semana 1, sin producto
        └── posts-semana-1/             # plantillas de los 3 posts de la semana 1
            ├── index.html              # vista previa; ?solo=<id> muestra una lámina a 1080 px
            ├── styles.css
            ├── fonts/                  # Archivo y Archivo Narrow (licencia OFL)
            └── exports/                # PNG listos para publicar (p2-*-overlay = fondo transparente)
```

### Documentos del proyecto

| Documento | Para qué sirve | Estado |
|---|---|---|
| [Guía de marca](docs/guia-de-marca.md) | Cómo habla HYPE DISTRICT en el sitio, Instagram y WhatsApp | Lista. Paleta y tipografías oficiales desde 2026-11-26; logo provisional |
| [Política de cambios y devoluciones](docs/politicas/cambios-y-devoluciones.md) | Borrador de la política | Borrador **pendiente de revisión legal**. Respeta el art. 56 LFPC (revocación en 5 días hábiles). Cambios de talla **[PENDIENTE]** |
| [Política de envíos](docs/politicas/envios.md) | Borrador de la política | Borrador. Paquetería, costos y tiempos **[PENDIENTE]** |
| [Garantía de autenticidad](docs/politicas/garantia-de-autenticidad.md) | Borrador del compromiso de originalidad | Borrador. Depende del proveedor (**[EN PAUSA]**) |
| [Preguntas frecuentes](docs/politicas/preguntas-frecuentes.md) | Borrador de FAQ | Borrador. Pagos, envíos y contacto **[PENDIENTE]** |
| [Plan de tracking](docs/plan-de-tracking.md) | Qué medir (Meta Pixel + GA4), UTMs y KPIs semanales | Listo como plan. Implementación **[PENDIENTE]**, fuera del repo |
| [Calendario de contenido Navidad 2026](campanas/navidad-2026/calendario-contenido.md) | 4 semanas de posts e historias con textos | Listo. Semana 1 sin producto; semanas 2–4 marcadas 🔶 donde requieren par real |
| [Brief de la semana 1](campanas/navidad-2026/brief-semana-1.md) | Slides, tomas, captions, historias y entregables del 23 al 29 nov, sin producto | Listo. Responsables **[PENDIENTE]** |
| [Plantillas posts semana 1](campanas/navidad-2026/posts-semana-1/index.html) | Los 3 posts de la semana 1 en estilo «Etiqueta de caja»: carrusel de historia (6), placas de reel (5, opacas y transparentes) y carrusel de looks (5) | Listas, con PNG en `exports/`. Colores de los looks: sugerencias |
| [PRODUCT.md](PRODUCT.md) | Contexto de producto para la skill de diseño Impeccable | Aprobado 2026-11-23 |
| [DESIGN.md](DESIGN.md) | Sistema visual propuesto: paleta, tipografías, retícula y componentes de «Etiqueta de caja» | Su paleta y sus tipografías son las oficiales (2026-11-26). Logo provisional |
| [Plantilla de ficha de producto](docs/plantilla-ficha-producto.md) | Cómo describir cada par, con ejemplo de Super-Star | Lista. Tabla de tallas y materiales por **[VERIFICAR]** |

> Las políticas son **borradores**: no se suben al sitio desde aquí.

### Flujo de trabajo

1. Mensajes de commit en español, cortos y descriptivos. Ejemplo: `Agrega calendario de la campaña navideña`.
2. Rama principal: `main`. Para cambios grandes, usar una rama aparte y fusionarla al terminar.
3. Los cambios al sitio se hacen directamente en WordPress o Hostinger, fuera de este repositorio. Si conviene, se documenta aquí *qué* se cambió, en `docs/`, sin copiar archivos del sitio.

## 14. Riesgos principales

| Riesgo | Impacto | Mitigación propuesta |
|---|---|---|
| Sin proveedor confiable | Sin producto no hay ventas | **[EN PAUSA]** Se retoma después |
| Entrega tardía para Navidad | Clientes molestos, reembolsos | Preventa clara, tarjeta de regalo o stock mínimo |
| Autenticidad no demostrable | Pérdida de confianza | Pedir al proveedor comprobantes y mostrarlos en el sitio |
| Falta de políticas legales | Riesgo legal y menor confianza | Publicar aviso de privacidad, términos y devoluciones |
| Cambios directo en producción | Romper el sitio en plena campaña | Respaldo en Hostinger antes de cambios grandes (gestionado fuera del repo) |
| Roles del socio no definidos | Trabajo duplicado o huecos | Definir responsabilidades y accesos |

## 15. Pendientes priorizados

| # | Pendiente | Prioridad |
|---|---|---|
| 1 | Definir proveedor confiable | **EN PAUSA** (se retoma después) |
| 2 | Decidir estrategia de entrega navideña | **URGENTE** |
| 3 | Pasarela de pago (y MSI, OXXO) | Alta |
| 4 | Paquetería y costo de envío | Alta |
| 5 | Herramientas de tracking (Pixel, GA4, GTM) | Alta |
| 6 | Aviso de privacidad, términos y política de devoluciones | Alta |
| 7 | Modelos, tallas y precios del catálogo; IVA | Alta |
| 8 | Cómo comprobar la autenticidad | Alta |
| 9 | Rol y accesos del socio | Media |
| 10 | ¿Instagram en paralelo? | Media |
| 11 | Número de WhatsApp de la empresa | Alta |
| 12 | Metas numéricas por etapa | Media |
| 13 | Fechas de entrega de la clase | Media |
| 14 | Constitución formal y CFDI | Media |
| 15 | Confirmar fuera de alcance (marketplaces, tienda física, app) | Baja |

## 16. Notas para asistentes de IA

- Responder en **español**.
- **No acceder, descargar ni modificar el sitio** (Hostinger, WordPress, WooCommerce, Kadence o su child theme, Elementor, la base de datos). No subir al repositorio ningún archivo del sitio de Hostinger. El trabajo aquí es documentación, planeación, campañas y el sitio académico `web/`, que es independiente y nunca se sube a Hostinger.
- El tema del **proveedor está en pausa**. No proponerlo como siguiente paso hasta que Malco lo reactive.
- No sugerir cambiar el stack (WordPress, WooCommerce, Kadence, Elementor Free, Hostinger) salvo que se pida.
- No inventar datos marcados como **[PENDIENTE]**. Preguntar.
- Al resolver un pendiente, actualizar este documento y la fecha de última actualización.

## 17. Secciones de la plantilla del parcial

> Resumen de este documento con los títulos de la plantilla del profe. No sustituye a las secciones anteriores: las resume.

### Negocio

- **HYPE DISTRICT** es una tienda en línea de sneakers premium y de diseñador para todo México.
- **Por qué existe:** en México es difícil conseguir tenis de diseñador originales, de forma confiable y en un solo lugar.
- **Origen:** empezó vendiendo por historias de Instagram; la tienda web es la evolución profesional de ese canal.
- **Marcas:** primero Golden Goose (nov 2026 – mar 2027), después Veja y, a largo plazo, otras marcas de diseñador.
- **Operación:** venta sobre pedido, sin stock físico. El proveedor está **[EN PAUSA]**.
- **Sitios:**
  - El oficial está en Hostinger (WordPress + WooCommerce).
  - El académico está en `web/` (HTML, CSS y JS puro, con datos de demostración).

### Cliente

- Personas en México interesadas en sneakers de lujo y de diseñador que quieren comprar pares originales con confianza.
- En temporada navideña, también quien busca un **regalo premium**.
- Llegan sobre todo desde Instagram, es decir, desde el celular.

### Tono

- Hablamos de **tú**: cercanos, seguros, conocedores y premium sin ser fríos. Español de México natural.
- Frases cortas y emojis con moderación (1 o 2 por mensaje).
- **Confianza antes que urgencia:**
  - No prometemos disponibilidad, existencias, fechas de entrega ni precios sin confirmar.
  - Nada de presión falsa.
- **Palabras prohibidas:** réplica, 1:1, AAA, «inspirado en», «distribuidor oficial», «envío inmediato», «en stock», «barato».
- Detalle completo en `docs/guia-de-marca.md`.

### Diseño

- **Mundo visual «Etiqueta de caja»** (ver `DESIGN.md`): suelo de cartón oscuro con etiquetas blancas y retícula de campos con filetes de 3 px. En las plantillas de Instagram lleva además un código de lote decorativo; en el sitio `web/` se quitó.
- **Paleta oficial** (desde 2026-11-26, en `docs/guia-de-marca.md` §6):

  | Color | Variable en `web/css/estilos.css` | Hex | Uso |
  |---|---|---|---|
  | Cartón de caja | `--carton` | #1a1a1a | Fondo de todas las páginas |
  | Papel de etiqueta | `--etiqueta` | #ffffff | Etiquetas, única superficie de lectura |
  | Tinta | `--tinta` | #111111 | Texto, filetes e ilustraciones sobre la etiqueta |
  | Blanco hueso | `--sobre-carton` | #f2efea | Texto sobre el cartón |
  | Rojo señal | `--rojo` | #e0322b | Solo numeración MX y acciones, con texto blanco |

- **Tonos de apoyo del sitio** (derivados de la paleta, no son colores de marca):
  - `--rojo-hondo` #b8231d: rojo al pasar el cursor sobre una acción.
  - `--papel-suave` #f1efea: fondo de las ilustraciones y de los avisos.
  - `--filete-suave` #d9d5cd: separadores finos dentro de la etiqueta.
  - `--filete-carton` #3a3836: bordes sobre el cartón.
  - `--gris-inactivo` #8c8a86: controles deshabilitados.
  - `--sobre-rojo`: texto sobre el rojo (= papel de etiqueta).
- **Colores de contenido** (no son colores de marca ni de la interfaz): pintan las ilustraciones de cada modelo y viven en `web/data/productos.json`, campo `colores` (`base`, `detalle`, `talon`, `suela`). Describen el color de cada tenis de ejemplo, así que cambian con el inventario y no se usan como acentos (regla «La paleta es contenido» de `DESIGN.md`).

  | Hex | Dónde se usa |
  |---|---|
  | #f4f2ee | Piel blanca: base de Super-Star, Hi Star y Mid Star; detalle y talón del Super-Star negro |
  | #f6f4ef | Piel blanca de Ball Star (base y talón) |
  | #f7f6f2 | Piel blanca de Purestar (base y talón) |
  | #f1efea | Piel blanca de Stardan (base) |
  | #e4e0d8 | Detalle de Purestar |
  | #ece6da | Suela crema: Super-Star, Hi Star, Mid Star y Purestar |
  | #e9e2d4 | Suela de Ball Star |
  | #ddd8cd | Suela de Stardan |
  | #141414 | Negro: detalle y talón de los modelos «blanco / negro» |
  | #2a2a2c | Piel negra: base del Super-Star negro |
  | #b9bcc2 | Plata: detalle y talón del Super-Star plata |
  | #7d8088 | Gris: detalle y talón de Stardan |
  | #2f6b4f | Verde: talón del Super-Star verde |
  | #1f2d4d | Azul marino: detalle y talón del Ball Star marino |
  | #b59a72 | Arena: detalle y talón del Mid Star |

  El trazo de las ilustraciones usa `currentColor` (= `--tinta`).
- **Negro por defecto del navegador:** al medir los colores aparece `rgb(0, 0, 0)`. Es el valor inicial de la propiedad `fill`, que todos los elementos heredan. En el sitio publicado se comprobó que ninguna forma SVG se pinta con él (todas tienen relleno propio, variable o `currentColor`), así que no es un color de la interfaz y no va en `:root`.
- **Tipografías oficiales** (desde 2026-11-26, en `docs/guia-de-marca.md` §6): **Archivo** para títulos, valores, acciones y texto corrido, y **Archivo Narrow** para claves y rótulos. No se usa una tercera tipografía.
- **Logo provisional:** el «HD» del sitio `web/`, con letras en tinta sobre una etiqueta blanca y una estrella de trazo propia, junto a «HYPE DISTRICT». Variantes **[PENDIENTE]**.
- **Imágenes:**
  - Ilustraciones SVG propias.
  - **Sin** fotos ni logo oficiales de Golden Goose.

### Datos reales

Solo datos confirmados:

- **Instagram:** `@hype__district__`
- **Correo:** hypedistrict111@gmail.com
- **Envíos:** a todo México.
- **Ubicación:** el negocio opera desde **Querétaro**, con envíos a todo México. La dirección exacta sigue **[PENDIENTE]**.
- **Golden Goose:** fundada en el año 2000 en Marghera (Venecia) por Alessandro Gallo y Francesca Rinaldo.

Sin confirmar:

- **WhatsApp:** **[PENDIENTE]**
- **Precios:** **[PENDIENTE]**. Los de `web/` son de demostración.
- **Tallas disponibles:** **[PENDIENTE]**. Las de `web/` son de demostración.
- **Inventario:** **[PENDIENTE]**
- **Dirección:** **[PENDIENTE]**

### Reglas

1. **El sitio de Hostinger no se toca** desde este repositorio y ninguno de sus archivos se sube aquí. `web/` es la única excepción: es independiente y nunca se sube a Hostinger.
2. **No inventar datos.** Lo que no está confirmado se marca **[PENDIENTE]** y se pregunta.
3. **Golden Goose:**
   - Sin fotos ni logo oficiales.
   - Ninguna imagen de IA que imite el producto.
   - El acabado se describe como «desgastado hecho a mano en Italia», nunca como «todo el tenis hecho a mano».
4. **Independencia:** HYPE DISTRICT es una tienda independiente, no afiliada ni distribuidora oficial de Golden Goose.
5. **Comprobante de compra:** no se menciona en público hasta definir el proveedor.
6. **Proveedor:** está **[EN PAUSA]**. No se propone como siguiente paso.
7. **Idioma:** todo en español; commits cortos y descriptivos.

## 18. Historial

| Fecha | Cambio |
|---|---|
| 2026-11-17 | Creación del documento a partir de una entrevista de 3 rondas |
| 2026-11-17 | Regla: el repo es solo para documentación, planeación y campañas; el sitio en Hostinger queda fuera. Se quitan `snippets/` y `wp-content/` |
| 2026-11-17 | El tema del proveedor queda **en pausa**; se retoma después |
| 2026-11-17 | Se agregan guía de marca, borradores de políticas, plan de tracking, calendario de contenido Navidad 2026 y plantilla de ficha de producto |
| 2026-11-23 | Brief de la semana 1 sin producto (no hay pares en mano). El reel de acabados pasa a la semana 2 y los posts que requieren par real quedan marcados 🔶 |
| 2026-11-23 | Contacto de la empresa (Instagram y correo), links de campaña a la página de inicio y semana 1 sin pauta pagada |
| 2026-11-23 | Línea de independencia aprobada ("tienda independiente, no afiliada ni distribuidora oficial de Golden Goose… con comprobante de compra"). Dato del acabado hecho a mano en Italia verificado. El Post 11 pasa a "Cómo saber si unos Golden Goose son originales" |
| 2026-11-23 | Se quita la mención al comprobante de compra en la bio y los posts de marca (queda "Tienda independiente · Golden Goose 100% originales"). En la garantía de autenticidad, el comprobante queda **[PENDIENTE]** hasta definir el proveedor |
| 2026-11-23 | Se quita el comprobante también del FAQ y de la plantilla de DM ("Todos nuestros pares son 100% originales"). Tip 2 del Post 11 cambia a "políticas claras de devolución". Las versiones con comprobante quedan en pausa en la guía de marca |
| 2026-11-23 | Plantillas de los posts de la semana 1 con Impeccable (mundo visual «Etiqueta de caja», revisión final: ship). Se agregan `PRODUCT.md` y `DESIGN.md` |
| 2026-11-23 | La regla del repositorio permite `web/`: sitio académico independiente (materia de programación) en HTML, CSS y JS puro. El sitio de Hostinger sigue fuera |
| 2026-11-26 | Se agregan las secciones de la plantilla del parcial (Negocio, Cliente, Tono, Diseño, Datos reales y Reglas) como resumen del documento |
| 2026-11-26 | Dato confirmado: el negocio opera desde Querétaro, con envíos a todo México. Parcial: precios y tallas se mostrarán como [PENDIENTE] en el sitio `web/` (opción A del criterio 7) |
| 2026-11-26 | La paleta de «Etiqueta de caja» (`DESIGN.md`) pasa a ser la **paleta oficial** en la guía de marca y en este documento, con los tonos de apoyo del sitio. Tipografías y logo siguen [PENDIENTE] |
| 2026-11-26 | Archivo y Archivo Narrow pasan a ser las **tipografías oficiales**. El «HD» del sitio queda como **logo provisional** |
| 2026-11-26 | Se documentan los colores de contenido de las ilustraciones (15 valores de `productos.json`) y el origen del negro por defecto del navegador |
| 2026-11-26 | Spec 6: se quitan los tonos `--error-suave` y `--texto-tenue`, que solo usaba el formulario de checkout anterior |

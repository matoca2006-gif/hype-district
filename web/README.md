# HYPE DISTRICT · sitio académico (`web/`)

Sitio de HYPE DISTRICT hecho para la **materia de programación** con **HTML, CSS y JavaScript puro**, sin frameworks ni dependencias. Usa el mundo visual «Etiqueta de caja» de [`DESIGN.md`](../DESIGN.md).

> **Es una demostración.** No es la tienda oficial (que vive en Hostinger) y nunca se sube a ella. Los modelos son de ejemplo y precios y tallas están [PENDIENTE] (no hay datos confirmados); no hay pagos y las ilustraciones son dibujos propios: no hay fotos ni logos oficiales de Golden Goose.

## Cómo verlo

El sitio lee `data/productos.json` con `fetch`, así que necesita un **servidor local** (abrir el HTML con doble clic no basta). En Vercel se publica solo la carpeta `web/`. Para probarlo en tu equipo:

- **PowerShell (incluido):** `powershell -ExecutionPolicy Bypass -File web/servir.ps1` y abre <http://localhost:8080/web/>.
- **VS Code:** extensión «Live Server», abierta en la raíz del repo, y navega a `/web/`.
- **Python:** `python -m http.server 8080` en la raíz y abre <http://localhost:8080/web/>.

## Páginas

| Página | Archivo | Qué hace |
|---|---|---|
| Inicio | `index.html` | Portada con la propuesta, cómo comprar y productos destacados |
| Catálogo | `catalogo.html` | Lista desde `data/productos.json` con filtro por modelo y orden |
| Detalle | `producto.html?id=…` | Ficha con botón para agregar a «Mi lista»; tallas y precio [PENDIENTE] |
| Mi lista | `lista.html` | Lista de interés en `localStorage` (solo modelo y color) que se envía por Instagram (copia la lista y abre el chat) o por correo. `lista.html?demo=1` carga una lista de ejemplo si está vacía |
| Ayuda | `ayuda.html` | Preguntas frecuentes y políticas en HTML estático: copia de los borradores de `docs/politicas/` (Vercel solo publica `web/`, así que no se pueden leer desde ahí) |
| Nosotros | `nosotros.html` | Historia y propósito de la tienda |

## Estructura

```
web/
├── index.html, catalogo.html, producto.html, lista.html, ayuda.html, nosotros.html
├── css/estilos.css        # tokens y componentes «Etiqueta de caja»
├── js/
│   ├── comun.js           # formato, carga de productos, lista de interés (localStorage), código de barras, menú
│   ├── ilustracion.js     # sneaker genérico en SVG (placeholder propio)
│   ├── tarjeta.js         # etiqueta de producto reutilizable
│   └── <página>.js        # lógica de cada página
├── data/productos.json    # catálogo de demostración
├── fonts/                 # Archivo y Archivo Narrow (licencia OFL)
└── servir.ps1             # servidor local mínimo
```

## Conceptos de programación que usa

- Módulos ES (`import` / `export`) y `fetch` con `async/await`.
- Manipulación del DOM y delegación de eventos.
- Filtros combinados y sincronización con la URL (`URLSearchParams`, `history.replaceState`).
- Persistencia en `localStorage` con manejo de errores.
- Portapapeles (`navigator.clipboard`) con alternativa manual, y enlaces `mailto:` con asunto y cuerpo codificados.

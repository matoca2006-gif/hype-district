// Etiqueta de producto reutilizable (inicio y catálogo).
import { esc, precio, talla } from './comun.js';
import { sneakerSVG } from './ilustracion.js';

// `nivel` es el nivel del encabezado del nombre (h2, h3…) según la página.
export function tarjetaProducto(p, envoltura = 'li', nivel = 3) {
  const rango = p.tallas.length ? `${talla(p.tallas[0])}–${talla(p.tallas[p.tallas.length - 1])}` : '—';
  return `
  <${envoltura} class="celda-producto">
    <a class="etiqueta producto" href="producto.html?id=${encodeURIComponent(p.id)}">
      <div class="ilustracion">${sneakerSVG(p, false)}</div>
      <h${nivel} class="producto-nombre">${esc(p.nombre)}</h${nivel}>
      <dl class="campos">
        <div><dt>Precio demo</dt><dd>${precio(p.precio)}</dd></div>
        <div class="mx"><dt>Tallas MX</dt><dd>${rango}</dd></div>
      </dl>
      <div class="lote"><svg aria-hidden="true" data-code="${esc(p.sku)}"></svg><span>${esc(p.sku)}</span></div>
    </a>
  </${envoltura}>`;
}

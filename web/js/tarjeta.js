// Etiqueta de producto reutilizable (inicio y catálogo).
import { esc, precio, talla } from './comun.js';
import { sneakerSVG } from './ilustracion.js';

export function tarjetaProducto(p, envoltura = 'li') {
  const rango = p.tallas.length ? `${talla(p.tallas[0])}–${talla(p.tallas[p.tallas.length - 1])}` : '—';
  return `
  <${envoltura} style="display:flex;flex-direction:column">
    <a class="etiqueta producto" href="producto.html?id=${encodeURIComponent(p.id)}">
      <div class="ilustracion">${sneakerSVG(p, false)}</div>
      <h3>${esc(p.nombre)}</h3>
      <dl class="campos">
        <div><dt>Precio demo</dt><dd>${precio(p.precio)}</dd></div>
        <div class="mx"><dt>Tallas MX</dt><dd>${rango}</dd></div>
      </dl>
      <div class="lote"><svg data-code="${esc(p.sku)}"></svg><span>${esc(p.sku)}</span></div>
    </a>
  </${envoltura}>`;
}

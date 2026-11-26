// Etiqueta de producto reutilizable (inicio y catálogo).
import { esc, precio, PENDIENTE } from './comun.js';
import { sneakerSVG } from './ilustracion.js';

// `envoltura`: 'li' (en listas) o 'div'. `nivel`: nivel del encabezado del nombre (2–6).
// Se validan ambos porque `lista.map(tarjetaProducto)` pasaría el índice como envoltura.
export function tarjetaProducto(p, envoltura = 'li', nivel = 3) {
  const tag = envoltura === 'div' ? 'div' : 'li';
  const h = Number.isInteger(nivel) && nivel >= 2 && nivel <= 6 ? nivel : 3;
  // Precios y tallas sin confirmar: se muestran como [PENDIENTE] (Spec 7).
  return `
  <${tag} class="celda-producto">
    <a class="etiqueta producto" href="producto.html?id=${encodeURIComponent(p.id)}">
      <div class="ilustracion">${sneakerSVG(p)}</div>
      <p class="producto-aviso" aria-hidden="true">Ilustración de demostración</p>
      <h${h} class="producto-nombre">${esc(p.nombre)}</h${h}>
      <dl class="campos">
        <div><dt>Precio</dt><dd>${precio(p.precio)}</dd></div>
        <div class="mx"><dt>Tallas MX</dt><dd>${PENDIENTE}</dd></div>
      </dl>
    </a>
  </${tag}>`;
}

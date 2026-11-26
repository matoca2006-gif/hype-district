import { cargarProductos, mensajeErrorCarga, pintarCodigos, agregarALista, enLista, precio, PENDIENTE, esc } from './comun.js';
import { sneakerSVG } from './ilustracion.js';
import { tarjetaProducto } from './tarjeta.js';

const contenedor = document.getElementById('ficha');
const id = new URLSearchParams(location.search).get('id');

const FLECHA = '<svg viewBox="0 0 56 28" aria-hidden="true"><path d="M2 14h46M36 3l12 11-12 11" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="square"/></svg>';
const PALOMITA = '<svg viewBox="0 0 28 28" aria-hidden="true"><path d="M4 15l7 7L24 7" fill="none" stroke="currentColor" stroke-width="4.5" stroke-linecap="square"/></svg>';

function noEncontrado() {
  document.title = 'Producto no encontrado · HYPE DISTRICT';
  contenedor.innerHTML = `
    <div class="vacio">
      <h1 class="titulo sm">Producto no encontrado</h1>
      <p>El enlace no corresponde a ningún producto del catálogo de demostración.</p>
      <a class="accion" href="catalogo.html">Ver catálogo ${FLECHA}</a>
    </div>`;
}

function pintarFicha(p) {
  document.title = `${p.nombre} · HYPE DISTRICT`;
  contenedor.innerHTML = `
  <article class="ficha" aria-labelledby="producto-nombre">
    <div class="ficha-visual etiqueta">
      <div class="ilustracion">${sneakerSVG(p)}</div>
      <p class="clave">Ilustración de demostración · no es foto del producto</p>
      <div class="lote"><svg aria-hidden="true" data-code="${esc(p.id)}"></svg><span>LOTE ${PENDIENTE}</span></div>
    </div>

    <div class="etiqueta">
      <h1 id="producto-nombre" class="titulo">${esc(p.nombre)}</h1>
      <p class="lede">${esc(p.marca)} ${esc(p.modelo)} con acabado desgastado hecho a mano en Italia: no hay dos pares iguales.</p>

      <dl class="campos" style="--cols:2">
        <div><dt>Modelo</dt><dd>${esc(p.modelo)}</dd></div>
        <div class="mx"><dt>Numeración</dt><dd>MX</dd></div>
      </dl>
      <dl class="campos" style="--cols:1">
        <div><dt>Color</dt><dd>${esc(p.color)}</dd></div>
      </dl>

      <div class="ficha-precio">
        <span class="clave">Precio</span>
        <strong>${precio(p.precio)}</strong>
      </div>

      <dl class="campos" style="--cols:1">
        <div class="mx"><dt>Tallas MX</dt><dd>${PENDIENTE}</dd></div>
      </dl>
      <p class="ficha-nota">Pregunta por tu talla por <a href="https://www.instagram.com/hype__district__/" rel="noopener">DM en Instagram</a>: te confirmamos tallas MX, precio y tiempo de entrega.</p>

      <form id="form-lista" novalidate>
        <div class="ficha-comprar">
          <button class="accion" type="submit">${enLista(p.id) ? `Ya está en tu lista ${PALOMITA}` : `Agregar a mi lista ${FLECHA}`}</button>
        </div>
        <p class="confirmacion" id="confirmacion" role="status" aria-live="polite"></p>
      </form>

      <p class="aviso-pedido"><strong>Sobre pedido.</strong> Antes de pagar te confirmamos disponibilidad, precio final y tiempo de entrega.</p>

      <div class="plegables">
        <details>
          <summary>Cuidados</summary>
          <div><ul>
            <li>Limpia con un paño suave ligeramente húmedo; no los metas a la lavadora.</li>
            <li>Deja secar a la sombra, lejos del calor directo.</li>
            <li>Guárdalos en su bolsa protectora y en su caja.</li>
            <li>No intentes «limpiar» el acabado desgastado: es parte del diseño.</li>
          </ul></div>
        </details>
        <details open>
          <summary>Autenticidad</summary>
          <div><p>HYPE DISTRICT es una tienda independiente, no afiliada ni distribuidora oficial de Golden Goose. Todos nuestros pares son 100% originales. <a href="ayuda.html#garantia-de-autenticidad">Ver garantía de autenticidad</a>.</p></div>
        </details>
        <details>
          <summary>Envíos y cambios</summary>
          <div><p>Enviamos a toda la República Mexicana. Consulta la <a href="ayuda.html#envios">política de envíos</a> y la de <a href="ayuda.html#cambios-y-devoluciones">cambios y devoluciones</a>.</p></div>
        </details>
      </div>
    </div>
  </article>`;

  pintarCodigos(contenedor);

  const form = document.getElementById('form-lista');
  const confirmacion = document.getElementById('confirmacion');
  const boton = form.querySelector('button[type="submit"]');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const nuevo = agregarALista(p);
    confirmacion.innerHTML = nuevo
      ? `Agregaste ${esc(p.modelo)} · ${esc(p.color)} a tu lista. <a href="lista.html">Ver mi lista</a>`
      : `Este modelo ya está en tu lista. <a href="lista.html">Ver mi lista</a>`;
    // El botón confirma el gesto durante unos segundos y luego muestra que ya está en la lista.
    clearTimeout(boton._regreso);
    boton.classList.add('agregado');
    boton.innerHTML = `Agregado ${PALOMITA}`;
    boton._regreso = setTimeout(() => {
      boton.classList.remove('agregado');
      boton.innerHTML = `Ya está en tu lista ${PALOMITA}`;
    }, 2600);
  });
}

function pintarRelacionados(productos, p) {
  const otros = productos
    .filter((o) => o.id !== p.id)
    .sort((a, b) => Number(b.modelo === p.modelo) - Number(a.modelo === p.modelo))
    .slice(0, 3);
  const lista = document.getElementById('relacionados');
  lista.innerHTML = otros.map((o) => tarjetaProducto(o)).join('');
  pintarCodigos(lista);
  document.getElementById('relacionados-seccion').hidden = false;
}

try {
  const productos = await cargarProductos();
  const p = productos.find((x) => x.id === id);
  if (!p) noEncontrado();
  else {
    pintarFicha(p);
    pintarRelacionados(productos, p);
  }
} catch (error) {
  console.error(error);
  mensajeErrorCarga(contenedor);
}

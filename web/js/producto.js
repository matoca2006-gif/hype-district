import { cargarProductos, mensajeErrorCarga, pintarCodigos, agregarAlCarrito, precio, talla, esc } from './comun.js';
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
      <div class="lote"><svg aria-hidden="true" data-code="${esc(p.sku)}"></svg><span>${esc(p.sku)}</span></div>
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
        <span class="clave">Precio de demostración</span>
        <strong>${precio(p.precio)}</strong>
      </div>

      <form id="form-compra" novalidate>
        <fieldset class="selector-talla" id="selector-talla" aria-describedby="error-talla">
          <legend><span class="clave">Elige tu talla MX</span><a class="clave" href="ayuda.html#preguntas-frecuentes">¿Cuál es mi talla?</a></legend>
          <div class="tallas">
            ${p.tallas.map((t) => `
              <label class="talla-opcion">
                <input class="visualmente-oculto" type="radio" name="talla" value="${t}">
                <span aria-hidden="true">${talla(t)}</span>
                <span class="visualmente-oculto">Talla ${t} MX</span>
              </label>`).join('')}
          </div>
          <p class="error-campo" id="error-talla" role="alert" hidden>Elige una talla MX para agregar al carrito.</p>
        </fieldset>

        <div class="ficha-comprar">
          <button class="accion" type="submit">Agregar al carrito ${FLECHA}</button>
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

  const form = document.getElementById('form-compra');
  const selector = document.getElementById('selector-talla');
  const error = document.getElementById('error-talla');
  const confirmacion = document.getElementById('confirmacion');

  form.addEventListener('change', () => {
    selector.removeAttribute('aria-invalid');
    error.hidden = true;
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const elegida = form.elements.talla.value;
    if (!elegida) {
      selector.setAttribute('aria-invalid', 'true');
      error.hidden = false;
      form.querySelector('input[name="talla"]').focus();
      confirmacion.textContent = '';
      return;
    }
    agregarAlCarrito(p.id, Number(elegida));
    confirmacion.innerHTML = `Agregaste talla ${talla(Number(elegida))} MX al carrito. <a href="carrito.html">Ver carrito</a>`;
    // El botón confirma el gesto durante unos segundos y luego vuelve a su estado normal.
    const boton = form.querySelector('button[type="submit"]');
    clearTimeout(boton._regreso);
    boton.classList.add('agregado');
    boton.innerHTML = `Agregado ${PALOMITA}`;
    boton._regreso = setTimeout(() => {
      boton.classList.remove('agregado');
      boton.innerHTML = `Agregar al carrito ${FLECHA}`;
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

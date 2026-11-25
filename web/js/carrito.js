import { cargarProductos, mensajeErrorCarga, leerCarrito, guardarCarrito, totalPiezas, pintarCodigos, precio, talla, esc } from './comun.js';
import { sneakerSVG } from './ilustracion.js';

const raiz = document.getElementById('carrito');
const MAX_POR_LINEA = 5;
const FLECHA = '<svg viewBox="0 0 56 28" aria-hidden="true"><path d="M2 14h46M36 3l12 11-12 11" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="square"/></svg>';
const ESTADOS = ['Aguascalientes', 'Baja California', 'Baja California Sur', 'Campeche', 'Chiapas', 'Chihuahua', 'Ciudad de México', 'Coahuila', 'Colima', 'Durango', 'Estado de México', 'Guanajuato', 'Guerrero', 'Hidalgo', 'Jalisco', 'Michoacán', 'Morelos', 'Nayarit', 'Nuevo León', 'Oaxaca', 'Puebla', 'Querétaro', 'Quintana Roo', 'San Luis Potosí', 'Sinaloa', 'Sonora', 'Tabasco', 'Tamaulipas', 'Tlaxcala', 'Veracruz', 'Yucatán', 'Zacatecas'];

let productos = [];
const buscar = (id) => productos.find((p) => p.id === id);

// Solo líneas cuyo producto existe en el catálogo.
const lineasValidas = () => leerCarrito().filter((l) => buscar(l.id));
const subtotal = (lineas) => lineas.reduce((s, l) => s + buscar(l.id).precio * l.cantidad, 0);

function vacio() {
  raiz.innerHTML = `
    <div class="vacio">
      <h2 class="titulo sm">Tu carrito está vacío</h2>
      <p>Elige un modelo y tu talla MX en el catálogo.</p>
      <a class="accion" href="catalogo.html">Ver catálogo ${FLECHA}</a>
    </div>`;
}

function filaLinea(l, i) {
  const p = buscar(l.id);
  return `
    <li class="linea" data-indice="${i}">
      <div class="ilustracion">${sneakerSVG(p, false)}</div>
      <div>
        <h3><a href="producto.html?id=${encodeURIComponent(p.id)}">${esc(p.nombre)}</a></h3>
        <div class="linea-datos">
          <span class="talla-mx">Talla ${talla(l.talla)} MX</span>
          <div class="cantidad" role="group" aria-label="Cantidad de ${esc(p.nombre)}, talla ${l.talla}">
            <button type="button" data-accion="menos" aria-label="Quitar uno" ${l.cantidad <= 1 ? 'disabled' : ''}>−</button>
            <output aria-live="polite">${String(l.cantidad).padStart(2, '0')}</output>
            <button type="button" data-accion="mas" aria-label="Agregar uno" ${l.cantidad >= MAX_POR_LINEA ? 'disabled' : ''}>+</button>
          </div>
          <button type="button" class="quitar" data-accion="quitar">Quitar</button>
        </div>
        ${l.cantidad >= MAX_POR_LINEA ? `<p class="nota-linea">Máximo ${MAX_POR_LINEA} pares por talla. ¿Necesitas más? Escríbenos por DM.</p>` : ''}
      </div>
      <p class="linea-precio">${precio(p.precio * l.cantidad)}</p>
    </li>`;
}

function pintar() {
  const lineas = lineasValidas();
  if (!lineas.length) return vacio();
  const piezas = totalPiezas(lineas);
  raiz.innerHTML = `
    <div class="carrito">
      <section class="etiqueta" aria-labelledby="lineas-titulo">
        <h2 id="lineas-titulo" class="titulo sm">Tus pares <span class="folio">(${String(piezas).padStart(2, '0')})</span></h2>
        <ul class="lineas arriba-sm">${lineas.map(filaLinea).join('')}</ul>
        <div class="lote"><svg aria-hidden="true" data-code="HDCARRITO"></svg><span>CARRITO HD·${String(piezas).padStart(2, '0')}</span></div>
      </section>

      <section class="etiqueta resumen" aria-labelledby="resumen-titulo">
        <h2 id="resumen-titulo" class="titulo sm">Resumen</h2>
        <dl class="totales">
          <div><dt>Subtotal</dt><dd>${precio(subtotal(lineas))}</dd></div>
          <div><dt>Envío</dt><dd>Se confirma antes de pagar</dd></div>
          <div class="total"><dt>Total demo</dt><dd>${precio(subtotal(lineas))}</dd></div>
        </dl>
        ${formulario()}
      </section>
    </div>`;
  pintarCodigos(raiz);
}

function formulario() {
  return `
    <form class="form-checkout" id="checkout" novalidate>
      <h3>Checkout simulado</h3>
      <p>No pedimos datos de pago y no guardamos tus datos: solo se usan para mostrar la confirmación.</p>

      <div class="campo-form">
        <label class="clave" for="nombre">Nombre completo</label>
        <input class="entrada" id="nombre" name="nombre" autocomplete="name" required aria-describedby="err-nombre">
        <p class="error-campo" id="err-nombre" hidden></p>
      </div>
      <div class="campo-form">
        <label class="clave" for="correo">Correo electrónico</label>
        <input class="entrada" id="correo" name="correo" type="email" autocomplete="email" required aria-describedby="err-correo">
        <p class="error-campo" id="err-correo" hidden></p>
      </div>
      <div class="campo-form">
        <label class="clave" for="telefono">Teléfono <span class="opcional">(opcional, 10 dígitos)</span></label>
        <input class="entrada" id="telefono" name="telefono" type="tel" inputmode="numeric" autocomplete="tel-national" aria-describedby="err-telefono">
        <p class="error-campo" id="err-telefono" hidden></p>
      </div>
      <div class="campo-form">
        <label class="clave" for="estado">Estado</label>
        <select class="entrada selector" id="estado" name="estado" required aria-describedby="err-estado">
          <option value="">Elige tu estado</option>
          ${ESTADOS.map((e) => `<option>${e}</option>`).join('')}
        </select>
        <p class="error-campo" id="err-estado" hidden></p>
      </div>
      <div class="campo-form">
        <label class="clave" for="ciudad">Ciudad o municipio</label>
        <input class="entrada" id="ciudad" name="ciudad" autocomplete="address-level2" required aria-describedby="err-ciudad">
        <p class="error-campo" id="err-ciudad" hidden></p>
      </div>
      <label class="casilla">
        <input type="checkbox" id="acepto" name="acepto" required aria-describedby="err-acepto">
        <span>Entiendo que es una <strong>compra simulada</strong> de un sitio académico y que no se realizará ningún cobro.</span>
      </label>
      <p class="error-campo" id="err-acepto" hidden></p>

      <div class="resumen-errores" id="resumen-errores" tabindex="-1" hidden></div>
      <button class="accion" type="submit">Confirmar pedido simulado ${FLECHA}</button>
    </form>`;
}

// ---------- Validación ----------
const REGLAS = {
  nombre: (v) => (v.trim().length >= 3 ? '' : 'Escribe tu nombre completo.'),
  correo: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? '' : 'Escribe un correo válido, por ejemplo nombre@correo.com.'),
  telefono: (v) => (!v.trim() || /^\d{10}$/.test(v.replace(/\D/g, '')) ? '' : 'El teléfono debe tener 10 dígitos.'),
  estado: (v) => (v ? '' : 'Elige tu estado.'),
  ciudad: (v) => (v.trim().length >= 2 ? '' : 'Escribe tu ciudad o municipio.'),
  acepto: (_, el) => (el.checked ? '' : 'Marca la casilla para confirmar que es una compra simulada.'),
};

function validarCampo(form, nombre) {
  const el = form.elements[nombre];
  const mensaje = REGLAS[nombre](el.value, el);
  const error = document.getElementById(`err-${nombre}`);
  error.textContent = mensaje;
  error.hidden = !mensaje;
  if (mensaje) el.setAttribute('aria-invalid', 'true');
  else el.removeAttribute('aria-invalid');
  return mensaje;
}

function confirmar(datos, lineas) {
  const folio = 'HD-' + Date.now().toString(36).toUpperCase().slice(-6);
  const piezas = totalPiezas(lineas);
  const total = subtotal(lineas);
  guardarCarrito([]);
  raiz.innerHTML = `
    <section class="etiqueta exito" aria-labelledby="exito-titulo" tabindex="-1" id="exito">
      <h2 id="exito-titulo" class="titulo md">¡Pedido simulado!</h2>
      <p class="lede">Gracias, ${esc(datos.nombre.split(' ')[0])}. En la tienda real te escribiríamos a <strong>${esc(datos.correo)}</strong> para confirmar disponibilidad, precio final y tiempo de entrega antes de cobrar.</p>
      <dl class="campos">
        <div><dt>Folio</dt><dd>${folio}</dd></div>
        <div><dt>Pares</dt><dd>${String(piezas).padStart(2, '0')}</dd></div>
        <div><dt>Total demo</dt><dd>${precio(total)}</dd></div>
        <div class="mx"><dt>Destino</dt><dd>${esc(datos.ciudad)}, ${esc(datos.estado)}</dd></div>
      </dl>
      <p>No se realizó ningún cobro y tus datos no se guardaron.</p>
      <div class="hero-acciones">
        <a class="accion" href="catalogo.html">Seguir viendo ${FLECHA}</a>
      </div>
      <div class="lote"><svg aria-hidden="true" data-code="${folio}"></svg><span>${folio}</span></div>
    </section>`;
  pintarCodigos(raiz);
  document.getElementById('exito').focus();
}

// ---------- Eventos (delegados en la raíz) ----------
raiz.addEventListener('click', (e) => {
  const boton = e.target.closest('[data-accion]');
  if (!boton) return;
  const fila = boton.closest('.linea');
  const lineas = lineasValidas();
  const i = Number(fila.dataset.indice);
  const accion = boton.dataset.accion;
  if (accion === 'mas') lineas[i].cantidad = Math.min(lineas[i].cantidad + 1, MAX_POR_LINEA);
  if (accion === 'menos') lineas[i].cantidad = Math.max(lineas[i].cantidad - 1, 1);
  if (accion === 'quitar') lineas.splice(i, 1);
  guardarCarrito(lineas);
  pintar();
  // Devuelve el foco a un lugar útil tras volver a pintar.
  const destino = raiz.querySelector(`.linea[data-indice="${Math.min(i, lineas.length - 1)}"] [data-accion="${accion === 'quitar' ? 'quitar' : accion}"]`);
  (destino && !destino.disabled ? destino : raiz.querySelector('h2'))?.focus();
});

raiz.addEventListener('focusout', (e) => {
  const form = e.target.form;
  if (form?.id === 'checkout' && REGLAS[e.target.name] && e.target.value) validarCampo(form, e.target.name);
});

raiz.addEventListener('submit', (e) => {
  if (e.target.id !== 'checkout') return;
  e.preventDefault();
  const form = e.target;
  const errores = Object.keys(REGLAS).map((n) => [n, validarCampo(form, n)]).filter(([, m]) => m);
  const resumen = document.getElementById('resumen-errores');
  if (errores.length) {
    resumen.innerHTML = `<strong>Revisa ${errores.length === 1 ? 'un campo' : `${errores.length} campos`}:</strong>
      <ul>${errores.map(([n, m]) => `<li><a href="#${n}">${esc(m)}</a></li>`).join('')}</ul>`;
    resumen.hidden = false;
    form.elements[errores[0][0]].focus();
    return;
  }
  resumen.hidden = true;
  const datos = Object.fromEntries(new FormData(form));
  confirmar(datos, lineasValidas());
});

document.addEventListener('carrito:cambio', () => {
  if (!lineasValidas().length && !document.getElementById('exito')) vacio();
});

// ---------- Inicio ----------
try {
  productos = await cargarProductos();
  // ?demo=1 carga un carrito de ejemplo (útil para presentar la tarea).
  if (new URLSearchParams(location.search).get('demo') === '1' && !leerCarrito().length) {
    guardarCarrito([
      { id: 'superstar-blanco-negro', talla: 26, cantidad: 1 },
      { id: 'histar-blanco-negro', talla: 24.5, cantidad: 2 },
    ]);
  }
  pintar();
} catch (error) {
  console.error(error);
  mensajeErrorCarga(raiz);
}

// Lista de interés: modelos que la persona guarda (solo modelo y color) y envía
// por Instagram o por correo. Reemplaza al carrito (Spec 7): no hay tallas, precios ni pago.
import { cargarProductos, leerLista, guardarLista, quitarDeLista, esc } from './comun.js';
import { sneakerSVG } from './ilustracion.js';

const raiz = document.getElementById('lista');
const INSTAGRAM_DM = 'https://ig.me/m/hype__district__';
const CORREO = 'hypedistrict111@gmail.com';
const FLECHA = '<svg viewBox="0 0 56 28" aria-hidden="true"><path d="M2 14h46M36 3l12 11-12 11" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="square"/></svg>';

let productos = [];
const buscar = (id) => productos.find((p) => p.id === id);

// Texto que se copia o se manda por correo: un modelo y color por renglón.
function mensaje(items) {
  const renglones = items.map((it, i) => `${i + 1}. ${it.modelo} · ${it.color}`).join('\n');
  return `Hola, HYPE DISTRICT. Me interesan estos modelos:\n${renglones}\n\n¿Me confirman tallas MX, precio y tiempo de entrega?`;
}

function vacio() {
  raiz.innerHTML = `
    <div class="vacio">
      <h2 class="titulo sm">Tu lista está vacía</h2>
      <p>Guarda en tu lista los modelos que te interesan desde el catálogo.</p>
      <a class="accion" href="catalogo.html">Ver catálogo ${FLECHA}</a>
    </div>`;
}

function fila(it) {
  const p = buscar(it.id);
  return `
    <li class="linea linea-lista" data-id="${esc(it.id)}">
      <div class="ilustracion">${p ? sneakerSVG(p) : ''}</div>
      <div>
        <h3><a href="producto.html?id=${encodeURIComponent(it.id)}">${esc(it.modelo)}</a></h3>
        <p class="linea-color">${esc(it.color)}</p>
      </div>
      <button type="button" class="quitar" data-quitar>Quitar<span class="visualmente-oculto"> ${esc(it.modelo)}, ${esc(it.color)}</span></button>
    </li>`;
}

function pintar() {
  const items = leerLista();
  if (!items.length) return vacio();
  const texto = mensaje(items);
  const correo = `mailto:${CORREO}?subject=${encodeURIComponent('Mi lista de interés · HYPE DISTRICT')}&body=${encodeURIComponent(texto)}`;
  raiz.innerHTML = `
    <div class="lista-cuerpo">
      <section class="etiqueta" aria-labelledby="modelos-titulo">
        <h2 id="modelos-titulo" class="titulo sm">Tus modelos <span class="folio">(${String(items.length).padStart(2, '0')})</span></h2>
        <ul class="lineas arriba-sm">${items.map(fila).join('')}</ul>
      </section>

      <section class="etiqueta lista-enviar" aria-labelledby="enviar-titulo">
        <h2 id="enviar-titulo" class="titulo sm">Envíanos tu lista</h2>
        <p>Te confirmamos tallas MX, precio y tiempo de entrega de cada modelo antes de cualquier pago.</p>
        <div class="lista-botones">
          <a class="accion" id="enviar-instagram" href="${INSTAGRAM_DM}" target="_blank" rel="noopener">Enviar por Instagram ${FLECHA}</a>
          <a class="boton-secundario" href="${correo}">Enviar por correo</a>
        </div>
        <p class="confirmacion" id="aviso-copia" role="status" aria-live="polite"></p>
        <div class="copia-manual" id="copia-manual" hidden>
          <label class="clave" for="texto-lista">Copia tu lista y pégala en el chat</label>
          <textarea id="texto-lista" readonly rows="6">${esc(texto)}</textarea>
        </div>
      </section>
    </div>`;
}

// ---------- Eventos (delegados en la raíz) ----------
raiz.addEventListener('click', (e) => {
  const quitar = e.target.closest('[data-quitar]');
  if (quitar) {
    const id = quitar.closest('.linea').dataset.id;
    quitarDeLista(id);
    pintar();
    (raiz.querySelector('[data-quitar]') || raiz.querySelector('h2'))?.focus();
    return;
  }

  // «Enviar por Instagram»: copia la lista y deja que el enlace abra el chat de Instagram.
  if (e.target.closest('#enviar-instagram')) {
    const texto = mensaje(leerLista());
    const aviso = document.getElementById('aviso-copia');
    const manual = document.getElementById('copia-manual');
    const copiarAMano = () => {
      manual.hidden = false;
      const area = document.getElementById('texto-lista');
      area.focus();
      area.select();
      aviso.textContent = 'No pudimos copiar automáticamente: copia el texto de abajo y pégalo en el chat de Instagram.';
    };
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(texto)
        .then(() => { aviso.textContent = 'Lista copiada: pégala en el chat de Instagram que se abrió.'; })
        .catch(copiarAMano);
    } else {
      copiarAMano();
    }
  }
});

document.addEventListener('lista:cambio', () => { if (!leerLista().length) vacio(); });

// ---------- Inicio ----------
// Primero se pinta la lista guardada, sin esperar al catálogo: así el pie no «salta» (Spec 6, CLS).
// Al llegar el catálogo se vuelve a pintar con las ilustraciones (su caja ya tiene la misma altura).
pintar();
try {
  productos = await cargarProductos();
} catch (error) {
  console.error(error); // sin catálogo la lista se muestra igual, solo sin ilustraciones
}
// ?demo=1 carga una lista de ejemplo si está vacía (útil para presentar la tarea).
if (new URLSearchParams(location.search).get('demo') === '1' && !leerLista().length) {
  const demo = ['superstar-blanco-negro', 'histar-blanco-negro'].map(buscar).filter(Boolean);
  guardarLista(demo.map((p) => ({ id: p.id, modelo: p.modelo, color: p.color })));
}
pintar();

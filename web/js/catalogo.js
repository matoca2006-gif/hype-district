import { cargarProductos, mensajeErrorCarga, pintarCodigos, esc } from './comun.js';
import { tarjetaProducto } from './tarjeta.js';

// Catálogo: filtro por modelo y orden. Sin filtros de talla ni de precio,
// porque esos datos están [PENDIENTE] (Spec 7).

const $ = (id) => document.getElementById(id);
const form = $('filtros');
const cajaModelos = $('f-modelos');
const orden = $('f-orden');
const resultados = $('resultados');
const conteo = $('conteo');
const chips = $('chips');

const ICONO_X = '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2 2l8 8M10 2l-8 8" stroke="currentColor" stroke-width="2"/></svg>';
const ORDENES = {
  destacados: (a, b) => Number(b.destacado) - Number(a.destacado),
  nombre: (a, b) => a.nombre.localeCompare(b.nombre, 'es'),
};

let productos = [];

// Estado de filtros (fuente de verdad; se refleja en la URL).
const estado = { modelos: new Set(), orden: 'destacados' };

function leerURL() {
  const q = new URLSearchParams(location.search);
  (q.get('modelo') || '').split(',').filter(Boolean).forEach((m) => estado.modelos.add(m));
  if (ORDENES[q.get('orden')]) estado.orden = q.get('orden');
}

function escribirURL() {
  const q = new URLSearchParams();
  if (estado.modelos.size) q.set('modelo', [...estado.modelos].join(','));
  if (estado.orden !== 'destacados') q.set('orden', estado.orden);
  const texto = q.toString();
  history.replaceState(null, '', texto ? `?${texto}` : location.pathname);
}

function construirControles() {
  const modelos = [...new Set(productos.map((p) => p.modelo))].sort();
  cajaModelos.innerHTML = modelos.map((m) => {
    const n = productos.filter((p) => p.modelo === m).length;
    return `<label class="opcion"><input type="checkbox" name="modelo" value="${esc(m)}" ${estado.modelos.has(m) ? 'checked' : ''}>
      ${esc(m)}<span class="cuenta">${String(n).padStart(2, '0')}</span></label>`;
  }).join('');
  orden.value = estado.orden;
}

function filtrar() {
  return productos
    .filter((p) => !estado.modelos.size || estado.modelos.has(p.modelo))
    .sort(ORDENES[estado.orden]);
}

function pintarChips() {
  chips.innerHTML = [...estado.modelos].map((m) =>
    `<li><button type="button" class="chip" data-valor="${esc(m)}" aria-label="Quitar filtro ${esc(m)}">${esc(m)} ${ICONO_X}</button></li>`
  ).join('');
}

function pintar() {
  const lista = filtrar();
  conteo.textContent = `${String(lista.length).padStart(2, '0')} ${lista.length === 1 ? 'modelo' : 'modelos'}`;
  pintarChips();
  if (!lista.length) {
    resultados.innerHTML = `
      <li class="vacio completo">
        <p class="titulo sm">Sin resultados</p>
        <p>Ningún modelo coincide con ese filtro.</p>
        <button type="button" class="boton-secundario" data-limpiar>Quitar filtros</button>
      </li>`;
  } else {
    resultados.innerHTML = lista.map((p) => tarjetaProducto(p)).join('');
    pintarCodigos(resultados);
  }
  escribirURL();
}

function limpiar() {
  estado.modelos.clear();
  estado.orden = 'destacados';
  construirControles();
  pintar();
}

// ---------- Eventos ----------
form.addEventListener('change', (e) => {
  if (e.target.name === 'modelo') {
    e.target.checked ? estado.modelos.add(e.target.value) : estado.modelos.delete(e.target.value);
  } else if (e.target === orden) {
    estado.orden = orden.value;
  }
  pintar();
});

form.addEventListener('reset', (e) => { e.preventDefault(); limpiar(); });

chips.addEventListener('click', (e) => {
  const chip = e.target.closest('.chip');
  if (!chip) return;
  estado.modelos.delete(chip.dataset.valor);
  construirControles();
  pintar();
});

resultados.addEventListener('click', (e) => { if (e.target.closest('[data-limpiar]')) limpiar(); });

// En pantallas chicas los filtros empiezan cerrados.
if (window.matchMedia('(max-width: 900px)').matches) $('panel-filtros').open = false;

// ---------- Inicio ----------
try {
  productos = await cargarProductos();
  leerURL();
  construirControles();
  pintar();
} catch (error) {
  console.error(error);
  conteo.textContent = '';
  mensajeErrorCarga(resultados);
}

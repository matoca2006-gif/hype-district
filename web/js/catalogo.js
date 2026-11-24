import { cargarProductos, mensajeErrorCarga, pintarCodigos, precio, talla, esc } from './comun.js';
import { tarjetaProducto } from './tarjeta.js';

const $ = (id) => document.getElementById(id);
const form = $('filtros');
const cajaModelos = $('f-modelos');
const cajaTallas = $('f-tallas');
const rango = $('f-precio');
const rangoValor = $('f-precio-valor');
const orden = $('f-orden');
const resultados = $('resultados');
const conteo = $('conteo');
const chips = $('chips');

const ICONO_X = '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2 2l8 8M10 2l-8 8" stroke="currentColor" stroke-width="2"/></svg>';

let productos = [];
let precioMin = 0;
let precioMax = 0;

// Estado de filtros (fuente de verdad; se refleja en la URL).
const estado = { modelos: new Set(), tallas: new Set(), max: null, orden: 'destacados' };

function leerURL() {
  const q = new URLSearchParams(location.search);
  (q.get('modelo') || '').split(',').filter(Boolean).forEach((m) => estado.modelos.add(m));
  (q.get('talla') || '').split(',').filter(Boolean).forEach((t) => estado.tallas.add(Number(t)));
  if (q.get('max')) estado.max = Number(q.get('max'));
  if (q.get('orden')) estado.orden = q.get('orden');
}

function escribirURL() {
  const q = new URLSearchParams();
  if (estado.modelos.size) q.set('modelo', [...estado.modelos].join(','));
  if (estado.tallas.size) q.set('talla', [...estado.tallas].join(','));
  if (estado.max !== null && estado.max < precioMax) q.set('max', estado.max);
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

  const tallas = [...new Set(productos.flatMap((p) => p.tallas))].sort((a, b) => a - b);
  cajaTallas.innerHTML = tallas.map((t) =>
    `<button type="button" class="talla-boton" data-talla="${t}" aria-pressed="${estado.tallas.has(t)}" aria-label="Talla ${t} MX">${talla(t)}</button>`
  ).join('');

  const precios = productos.map((p) => p.precio);
  precioMin = Math.floor(Math.min(...precios) / 100) * 100;
  precioMax = Math.ceil(Math.max(...precios) / 100) * 100;
  rango.min = precioMin;
  rango.max = precioMax;
  rango.value = estado.max ?? precioMax;
  orden.value = estado.orden;
  pintarRango();
}

function pintarRango() {
  rangoValor.textContent = Number(rango.value) >= precioMax ? 'Cualquier precio' : `Hasta ${precio(Number(rango.value))}`;
}

function filtrar() {
  const lista = productos.filter((p) =>
    (!estado.modelos.size || estado.modelos.has(p.modelo)) &&
    (!estado.tallas.size || p.tallas.some((t) => estado.tallas.has(t))) &&
    (estado.max === null || p.precio <= estado.max)
  );
  const orden = {
    'precio-asc': (a, b) => a.precio - b.precio,
    'precio-desc': (a, b) => b.precio - a.precio,
    nombre: (a, b) => a.nombre.localeCompare(b.nombre, 'es'),
    destacados: (a, b) => Number(b.destacado) - Number(a.destacado),
  }[estado.orden] || (() => 0);
  return lista.sort(orden);
}

function pintarChips() {
  const activos = [
    ...[...estado.modelos].map((m) => ({ tipo: 'modelo', valor: m, texto: m })),
    ...[...estado.tallas].sort((a, b) => a - b).map((t) => ({ tipo: 'talla', valor: t, texto: `Talla ${talla(t)} MX` })),
    ...(estado.max !== null && estado.max < precioMax ? [{ tipo: 'max', valor: '', texto: `Hasta ${precio(estado.max)}` }] : []),
  ];
  chips.innerHTML = activos.map((a) =>
    `<li><button type="button" class="chip" data-tipo="${a.tipo}" data-valor="${esc(a.valor)}" aria-label="Quitar filtro ${esc(a.texto)}">${esc(a.texto)} ${ICONO_X}</button></li>`
  ).join('');
}

function pintar() {
  const lista = filtrar();
  conteo.textContent = `${String(lista.length).padStart(2, '0')} ${lista.length === 1 ? 'modelo' : 'modelos'}`;
  pintarChips();
  if (!lista.length) {
    resultados.innerHTML = `
      <li class="vacio" style="grid-column: 1 / -1">
        <p class="titulo sm">Sin resultados</p>
        <p>Ningún modelo coincide con esos filtros. Prueba con otra talla o un precio más alto.</p>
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
  estado.tallas.clear();
  estado.max = null;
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

rango.addEventListener('input', () => {
  const v = Number(rango.value);
  estado.max = v >= precioMax ? null : v;
  pintarRango();
  pintar();
});

cajaTallas.addEventListener('click', (e) => {
  const boton = e.target.closest('.talla-boton');
  if (!boton) return;
  const t = Number(boton.dataset.talla);
  const activo = estado.tallas.has(t);
  activo ? estado.tallas.delete(t) : estado.tallas.add(t);
  boton.setAttribute('aria-pressed', String(!activo));
  pintar();
});

form.addEventListener('reset', (e) => { e.preventDefault(); limpiar(); });

chips.addEventListener('click', (e) => {
  const chip = e.target.closest('.chip');
  if (!chip) return;
  const { tipo, valor } = chip.dataset;
  if (tipo === 'modelo') estado.modelos.delete(valor);
  if (tipo === 'talla') estado.tallas.delete(Number(valor));
  if (tipo === 'max') estado.max = null;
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

// HYPE DISTRICT · utilidades compartidas (JavaScript puro, módulos ES)

const CLAVE_CARRITO = 'hd-carrito-v1';
const RUTA_PRODUCTOS = 'data/productos.json';

// ---------- Formato ----------
const formatoMXN = new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN', maximumFractionDigits: 0 });
export const precio = (n) => formatoMXN.format(n);
export const talla = (t) => String(t).replace('.5', '½');

// Escapa texto para insertarlo como HTML.
export function esc(texto) {
  return String(texto).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

// ---------- Productos ----------
let cache = null;
export async function cargarProductos() {
  if (cache) return cache;
  const respuesta = await fetch(RUTA_PRODUCTOS);
  if (!respuesta.ok) throw new Error('No se pudo leer ' + RUTA_PRODUCTOS);
  const datos = await respuesta.json();
  cache = datos.productos;
  return cache;
}

// Mensaje cuando la página se abre sin servidor (file://) o falla la carga.
export function mensajeErrorCarga(contenedor) {
  const sinServidor = location.protocol === 'file:';
  const tag = contenedor.tagName === 'UL' || contenedor.tagName === 'OL' ? 'li' : 'div';
  contenedor.innerHTML = `
    <${tag} class="estado" role="alert">
      <p class="titulo sm">No pudimos cargar los productos</p>
      <p>${sinServidor
        ? 'Abriste el archivo directamente. Este sitio lee <code>data/productos.json</code>, así que necesita un servidor local: ejecuta <code>web/servir.ps1</code> (o «Live Server» en VS Code) y abre <code>http://localhost:8080/web/</code>.'
        : 'Recarga la página. Si el problema sigue, revisa que exista <code>web/data/productos.json</code>.'}</p>
    </${tag}>`;
}

// ---------- Carrito en localStorage ----------
export function leerCarrito() {
  try {
    const datos = JSON.parse(localStorage.getItem(CLAVE_CARRITO) || '[]');
    return Array.isArray(datos) ? datos.filter((l) => l && l.id && l.talla && l.cantidad > 0) : [];
  } catch {
    return [];
  }
}

export function guardarCarrito(lineas) {
  try {
    localStorage.setItem(CLAVE_CARRITO, JSON.stringify(lineas));
  } catch {
    /* almacenamiento bloqueado: el carrito vive solo en esta página */
  }
  actualizarContador();
  document.dispatchEvent(new CustomEvent('carrito:cambio'));
}

export function agregarAlCarrito(id, tallaElegida, cantidad = 1) {
  const lineas = leerCarrito();
  const existente = lineas.find((l) => l.id === id && l.talla === tallaElegida);
  if (existente) existente.cantidad = Math.min(existente.cantidad + cantidad, 5);
  else lineas.push({ id, talla: tallaElegida, cantidad });
  guardarCarrito(lineas);
}

export const totalPiezas = (lineas = leerCarrito()) => lineas.reduce((s, l) => s + l.cantidad, 0);

export function actualizarContador() {
  const n = totalPiezas();
  document.querySelectorAll('[data-contador-carrito]').forEach((el) => {
    const antes = Number(el.textContent) || 0;
    el.textContent = String(n);
    // Si subió (se agregó un par), el contador da un pequeño salto.
    if (n > antes && el.dataset.listo) {
      el.classList.remove('pulso');
      void el.offsetWidth; // reinicia la animación si se agregan pares seguidos
      el.classList.add('pulso');
    }
    el.dataset.listo = '1';
  });
  document.querySelectorAll('.carrito-enlace').forEach((el) => {
    el.setAttribute('aria-label', `Carrito, ${n} ${n === 1 ? 'par' : 'pares'}`);
  });
}

// ---------- Código de barras decorativo (no escaneable) ----------
export function pintarCodigos(raiz = document) {
  raiz.querySelectorAll('svg[data-code]:not([data-listo])').forEach((svg) => {
    const code = svg.getAttribute('data-code');
    let x = 0;
    let barras = '';
    for (let i = 0; i < code.length * 4; i++) {
      const c = code.charCodeAt(i % code.length) + i * 7;
      const w = 2 + (c % 4) * 2;
      const gap = 2 + ((c >> 2) % 3) * 2;
      barras += `<rect x="${x}" y="0" width="${w}" height="84"/>`;
      x += w + gap;
    }
    svg.setAttribute('viewBox', `0 0 ${x} 84`);
    svg.setAttribute('preserveAspectRatio', 'none');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('fill', 'currentColor');
    svg.setAttribute('data-listo', '');
    svg.innerHTML = barras;
  });
}

// ---------- Menú móvil ----------
function iniciarMenu() {
  const boton = document.querySelector('.menu-boton');
  const nav = document.getElementById('nav');
  if (!boton || !nav) return;
  boton.addEventListener('click', () => {
    const abierta = nav.classList.toggle('abierta');
    boton.setAttribute('aria-expanded', String(abierta));
  });
}

// Se ejecuta en todas las páginas.
iniciarMenu();
actualizarContador();
pintarCodigos();
window.addEventListener('storage', (e) => { if (e.key === CLAVE_CARRITO) actualizarContador(); });

import { cargarProductos, mensajeErrorCarga, pintarCodigos } from './comun.js';
import { tarjetaProducto } from './tarjeta.js';

const lista = document.getElementById('destacados');
const lado = document.getElementById('hero-destacado');

try {
  const productos = await cargarProductos();
  const destacados = productos.filter((p) => p.destacado);
  lista.innerHTML = destacados.map((p) => tarjetaProducto(p)).join('');
  if (destacados[0]) lado.innerHTML = tarjetaProducto(destacados[0], 'div', 2);
  pintarCodigos();
} catch (error) {
  console.error(error);
  mensajeErrorCarga(lista);
}

import { cargarProductos, mensajeErrorCarga } from './comun.js';
import { tarjetaProducto } from './tarjeta.js';

const lista = document.getElementById('destacados');

try {
  const productos = await cargarProductos();
  const destacados = productos.filter((p) => p.destacado);
  lista.innerHTML = destacados.map((p) => tarjetaProducto(p)).join('');
} catch (error) {
  console.error(error);
  mensajeErrorCarga(lista);
}

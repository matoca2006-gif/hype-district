// Ayuda: lee las políticas en Markdown de docs/politicas/ y las convierte a HTML
// con un mini-intérprete (solo lo que usan esos archivos).
import { esc, pintarCodigos } from './comun.js';

const DOCUMENTOS = [
  { id: 'preguntas-frecuentes', titulo: 'Preguntas frecuentes' },
  { id: 'cambios-y-devoluciones', titulo: 'Cambios y devoluciones' },
  { id: 'envios', titulo: 'Envíos' },
  // «Cómo lo comprobamos» depende del proveedor (en pausa): no se muestra.
  { id: 'garantia-de-autenticidad', titulo: 'Garantía de autenticidad', omitir: /Cómo lo comprobamos/i },
];
const RUTA = '../docs/politicas/';

// Notas internas de los borradores que no se muestran al visitante.
const NOTA_INTERNA = /PENDIENTE|Borrador|publicar|No afirmar|Agregar|Última actualización/i;
// Líneas que no deben aparecer en público (p. ej. el comprobante de compra, en pausa).
const NO_PUBLICO = /comprobante|No mencionarlo/i;
const PREGUNTA = /^\*\*(¿.+\?)\*\*$/;
// Respuestas que en este sitio académico difieren de la tienda oficial.
// Se aplican aquí para no tocar docs/politicas/, que describe la tienda real.
const RESPUESTAS_WEB = {
  '¿Cómo compro?': 'Elige en el <a href="catalogo.html">catálogo</a> los modelos que te gustan y agrégalos a <a href="lista.html">«Mi lista»</a>. Desde tu lista, envíanosla por Instagram o por correo: te confirmamos tallas MX, precio y tiempo de entrega antes de cualquier pago.',
};

function aplicarRespuestasWeb(raiz) {
  raiz.querySelectorAll('details > summary').forEach((summary) => {
    const respuesta = RESPUESTAS_WEB[summary.textContent.trim()];
    const parrafo = summary.parentElement.querySelector('p');
    if (respuesta && parrafo) parrafo.innerHTML = respuesta;
  });
}

function enLinea(texto) {
  return esc(texto)
    .replace(/\*\*\[(PENDIENTE|VERIFICAR)[^\]]*\]\*\*|\[(PENDIENTE|VERIFICAR)[^\]]*\]/g, '<span class="tbd">[PENDIENTE]</span>')
    .replace(/\*\*\[EN PAUSA\]\*\*/g, '<span class="tbd">En pausa</span>')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/(^|[^*])\*(?!\s)(.+?)\*/g, '$1<em>$2</em>')
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, txt, url) => {
      const destino = url.endsWith('.md') ? `#${url.replace(/\.md$/, '')}` : url;
      return `<a href="${destino}">${txt}</a>`;
    });
}

export function markdownAHtml(md, omitir = null) {
  const lineas = md.replace(/\r/g, '').split('\n');
  const html = [];
  let parrafo = [];
  let lista = null; // { tipo: 'ul'|'ol', items: [{ texto, hijos: [] }] }
  let cita = [];
  let preguntaAbierta = false;
  let saltando = false;

  const cerrarParrafo = () => {
    if (!parrafo.length) return;
    const texto = parrafo.join(' ');
    parrafo = [];
    if (!NO_PUBLICO.test(texto)) html.push(`<p>${enLinea(texto)}</p>`);
  };
  const cerrarPregunta = () => { if (preguntaAbierta) { html.push('</details>'); preguntaAbierta = false; } };
  const cerrarLista = () => {
    if (!lista) return;
    lista.items = lista.items.filter((it) => !NO_PUBLICO.test(it.texto));
    if (!lista.items.length) { lista = null; return; }
    html.push(`<${lista.tipo}>${lista.items.map((it) =>
      `<li>${enLinea(it.texto)}${it.hijos.length ? `<ul>${it.hijos.map((h) => `<li>${enLinea(h)}</li>`).join('')}</ul>` : ''}</li>`
    ).join('')}</${lista.tipo}>`);
    lista = null;
  };
  const cerrarCita = () => {
    if (!cita.length) return;
    if (!cita.some((l) => NOTA_INTERNA.test(l))) html.push(`<blockquote><p>${enLinea(cita.join(' '))}</p></blockquote>`);
    cita = [];
  };
  const cerrarTodo = () => { cerrarParrafo(); cerrarLista(); cerrarCita(); };

  for (const linea of lineas) {
    const titulo = linea.match(/^(#{1,3})\s+(.*)$/);
    if (titulo) {
      cerrarTodo(); cerrarPregunta();
      const nivel = titulo[1].length + 1; // # → h2, ## → h3, ### → h4
      if (nivel === 2) continue; // el título del documento lo pone la página
      saltando = nivel === 3 && omitir ? omitir.test(titulo[2]) : saltando && nivel > 3;
      // Se quita la numeración «1.» porque algunas secciones pueden omitirse.
      if (!saltando) html.push(`<h${nivel}>${enLinea(titulo[2].replace(/^\d+\.\s+/, ''))}</h${nivel}>`);
      continue;
    }
    if (saltando) continue;

    if (linea.startsWith('>')) { cerrarParrafo(); cerrarLista(); cita.push(linea.replace(/^>\s?/, '')); continue; }
    cerrarCita();

    // En el FAQ, una línea solo en negritas terminada en «?» abre una pregunta plegable.
    const pregunta = linea.trim().match(PREGUNTA);
    if (pregunta) {
      cerrarParrafo(); cerrarLista(); cerrarPregunta();
      html.push(`<details><summary>${enLinea(pregunta[1])}</summary>`);
      preguntaAbierta = true;
      continue;
    }
    if (/^---+\s*$/.test(linea)) { cerrarTodo(); continue; }

    const hijo = linea.match(/^\s{2,}[-*]\s+(.*)$/);
    if (hijo && lista) { lista.items[lista.items.length - 1].hijos.push(hijo[1]); continue; }

    const item = linea.match(/^([-*]|\d+\.)\s+(.*)$/);
    if (item) {
      cerrarParrafo();
      const tipo = /\d/.test(item[1]) ? 'ol' : 'ul';
      if (lista && lista.tipo !== tipo) cerrarLista();
      if (!lista) lista = { tipo, items: [] };
      lista.items.push({ texto: item[2], hijos: [] });
      continue;
    }

    if (!linea.trim()) { cerrarParrafo(); cerrarLista(); continue; }
    cerrarLista();
    parrafo.push(linea.trim());
  }
  cerrarTodo();
  cerrarPregunta();
  return html.join('\n');
}

// ---------- Página ----------
const indice = document.getElementById('indice');
const contenedor = document.getElementById('documentos');

indice.innerHTML = DOCUMENTOS.map((d, i) =>
  `<li><a href="#${d.id}"><span class="q">${String(i + 1).padStart(2, '0')}</span>${d.titulo}</a></li>`
).join('');

try {
  const textos = await Promise.all(DOCUMENTOS.map(async (d) => {
    const r = await fetch(`${RUTA}${d.id}.md`);
    if (!r.ok) throw new Error(`No se pudo leer ${d.id}.md`);
    return r.text();
  }));
  contenedor.innerHTML = DOCUMENTOS.map((d, i) => `
    <section class="etiqueta documento" id="${d.id}" aria-labelledby="t-${d.id}">
      <h2 id="t-${d.id}">${d.titulo}</h2>
      ${markdownAHtml(textos[i], d.omitir)}
      <div class="lote"><svg aria-hidden="true" data-code="HDAYUDA0${i + 1}"></svg><span>HD·AYUDA·0${i + 1}</span></div>
    </section>`).join('');
  aplicarRespuestasWeb(contenedor);
  pintarCodigos(contenedor);
  // Si se llegó con un ancla (#envios), baja a esa sección ya pintada.
  if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
} catch (error) {
  console.error(error);
  contenedor.innerHTML = `
    <div class="estado" role="alert">
      <p class="titulo sm">No pudimos cargar las políticas</p>
      <p>Esta página lee los archivos de <code>docs/politicas/</code>, así que el servidor local debe servir la <strong>raíz del repositorio</strong> (por ejemplo con <code>web/servir.ps1</code>) y abrir <code>http://localhost:8080/web/ayuda.html</code>.</p>
    </div>`;
}

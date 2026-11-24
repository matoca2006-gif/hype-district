// Ilustración propia de un sneaker genérico (placeholder de demostración).
// No reproduce el logo ni la estrella de Golden Goose: el panel lateral es una forma neutra.

const SILUETAS = {
  // Puntos del cuello (collar) y alto de la suela por silueta.
  baja: { cuello: 'C170,63 185,48 200,40 L262,36', suela: 22 },
  media: { cuello: 'C168,60 182,30 196,16 L262,12', suela: 22 },
  plataforma: { cuello: 'C170,63 185,48 200,40 L262,36', suela: 38 },
};

export function sneakerSVG(producto, titulo = true) {
  const { base, detalle, talon, suela } = producto.colores;
  const s = SILUETAS[producto.silueta] || SILUETAS.baja;
  const piso = 140;
  const tope = piso - s.suela; // donde termina la suela
  // Con título es una imagen con nombre; sin título es decorativa y se oculta a lectores de pantalla.
  const etiqueta = titulo ? `<title>Ilustración de demostración: ${producto.nombre}</title>` : '';
  const semantica = titulo ? 'role="img"' : 'aria-hidden="true" focusable="false"';
  const alto = producto.silueta === 'media' ? 12 : 36;

  return `
<svg viewBox="0 0 320 160" ${semantica} xmlns="http://www.w3.org/2000/svg">
  ${etiqueta}
  <g stroke="#111" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">
    <!-- suela -->
    <path d="M22,${tope} L298,${tope} L300,${piso - 6} Q300,${piso} 292,${piso} L30,${piso} Q20,${piso} 20,${piso - 8} Z" fill="${suela}"/>
    <path d="M24,${tope + 8} L297,${tope + 8}" fill="none" stroke-width="2" opacity=".5"/>
    <!-- corte -->
    <path d="M28,${tope} C26,${tope - 24} 46,${tope - 38} 80,${tope - 42} L150,${tope - 52} ${s.cuello} C278,${alto} 288,${alto + 14} 290,${alto + 30} L294,${tope} Z" fill="${base}"/>
    <!-- puntera -->
    <path d="M28,${tope} C27,${tope - 16} 40,${tope - 28} 62,${tope - 33} L74,${tope} Z" fill="${base}"/>
    <!-- panel lateral (forma neutra) -->
    <path d="M118,${tope - 16} L206,${tope - 40} L214,${tope - 14} L126,${tope - 4} Z" fill="${detalle}"/>
    <!-- talón -->
    <path d="M262,${alto} C278,${alto} 288,${alto + 14} 290,${alto + 30} L294,${tope} L268,${tope} Z" fill="${talon}"/>
    <!-- agujetas -->
    <path d="M154,${tope - 50} L166,${tope - 38} M164,${tope - 54} L176,${tope - 43} M174,${tope - 59} L186,${tope - 48} M184,${tope - 64} L195,${tope - 54}" fill="none" stroke-width="2.5"/>
  </g>
  <!-- desgaste (acabado vintage) -->
  <g stroke="#111" stroke-width="1.6" stroke-linecap="round" opacity=".28" fill="none">
    <path d="M44,${tope - 14} l10,-3 M58,${tope - 22} l7,-1 M232,${tope - 26} l9,2 M240,${tope - 12} l6,-2 M96,${tope - 30} l8,-2"/>
  </g>
</svg>`;
}

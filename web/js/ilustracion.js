// Ilustraciones propias de sneakers genéricos (placeholders de demostración), una por modelo.
// No reproducen el logo ni la estrella de Golden Goose: paneles y detalles son formas neutras.

const PISO = 140; // línea del suelo en el viewBox 320 × 160

// ---------- Piezas compartidas ----------

// Corte (upper). `t` = parte alta de la suela; `cuello` = altura del cuello sobre el talón.
function corte(t, cuello, color) {
  const a = t - cuello; // borde superior en el talón
  return `<path d="M28,${t} C26,${t - 24} 46,${t - 38} 80,${t - 42} L150,${t - 52}
    C170,${t - 55} 185,${a + 22} 200,${a + 4} L262,${a}
    C278,${a} 288,${a + 14} 290,${a + 30} L294,${t} Z" fill="${color}"/>`;
}

const puntera = (t, color) =>
  `<path d="M28,${t} C27,${t - 16} 40,${t - 28} 62,${t - 33} L74,${t} Z" fill="${color}"/>`;

function talon(t, cuello, color) {
  const a = t - cuello;
  return `<path d="M262,${a} C278,${a} 288,${a + 14} 290,${a + 30} L294,${t} L268,${t} Z" fill="${color}"/>`;
}

const agujetas = (t) =>
  `<path d="M154,${t - 50} L166,${t - 38} M164,${t - 54} L176,${t - 43} M174,${t - 59} L186,${t - 48} M184,${t - 64} L195,${t - 54}" fill="none" stroke-width="2.5"/>`;

// Suela plana de alto `h`, con una línea de canto.
function suelaPlana(h, color, canto = 8) {
  const t = PISO - h;
  return `<path d="M22,${t} L298,${t} L300,${PISO - 6} Q300,${PISO} 292,${PISO} L30,${PISO} Q20,${PISO} 20,${PISO - 8} Z" fill="${color}"/>
    <path d="M24,${t + canto} L297,${t + canto}" fill="none" stroke-width="2" opacity=".5"/>`;
}

// Desgaste hecho a mano: trazos cortos y tenues.
const desgaste = (t) => `
  <g stroke="currentColor" stroke-width="1.6" stroke-linecap="round" opacity=".28" fill="none">
    <path d="M44,${t - 14} l10,-3 M58,${t - 22} l7,-1 M232,${t - 26} l9,2 M240,${t - 12} l6,-2 M96,${t - 30} l8,-2"/>
  </g>`;

// ---------- Un dibujo por modelo ----------

const MODELOS = {
  // Baja clásica: panel lateral recto y talón contrastado.
  'Super-Star': (c) => {
    const t = PISO - 22;
    return `${suelaPlana(22, c.suela)}${corte(t, 82, c.base)}${puntera(t, c.base)}
      <path d="M118,${t - 16} L206,${t - 40} L214,${t - 14} L126,${t - 4} Z" fill="${c.detalle}"/>
      ${talon(t, 82, c.talon)}${agujetas(t)}${desgaste(t)}`;
  },

  // Retro de cancha: suela delgada con franja, puntera perforada y pestaña lateral curva.
  'Ball Star': (c) => {
    const t = PISO - 16;
    const puntos = [[40, t - 8], [48, t - 14], [52, t - 6], [60, t - 12], [44, t - 18], [62, t - 4]]
      .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.6" fill="currentColor" stroke="none"/>`).join('');
    return `<path d="M22,${t} L298,${t} L299,${PISO - 4} Q299,${PISO} 294,${PISO} L28,${PISO} Q21,${PISO} 21,${PISO - 5} Z" fill="${c.suela}"/>
      <path d="M23,${t + 5} L297,${t + 5}" fill="none" stroke-width="4" stroke="${c.detalle}"/>
      ${corte(t, 78, c.base)}
      <path d="M28,${t} C27,${t - 18} 42,${t - 30} 66,${t - 34} L80,${t} Z" fill="${c.base}"/>${puntos}
      <path d="M118,${t - 10} Q170,${t - 34} 226,${t - 26} L228,${t - 12} Q172,${t - 18} 124,${t - 1} Z" fill="${c.detalle}"/>
      ${talon(t, 78, c.talon)}${agujetas(t)}${desgaste(t)}`;
  },

  // Plataforma alta y escalonada.
  'Hi Star': (c) => {
    const h = 46;
    const t = PISO - h;
    return `<path d="M22,${t} L298,${t} L300,${PISO - 6} Q300,${PISO} 292,${PISO} L30,${PISO} Q20,${PISO} 20,${PISO - 8} Z" fill="${c.suela}"/>
      <path d="M21,${t + 16} L299,${t + 16}" fill="none" stroke-width="3"/>
      <path d="M24,${t + 30} L297,${t + 30}" fill="none" stroke-width="2" opacity=".5"/>
      ${corte(t, 70, c.base)}${puntera(t, c.base)}
      <path d="M118,${t - 14} L204,${t - 36} L212,${t - 12} L126,${t - 3} Z" fill="${c.detalle}"/>
      ${talon(t, 70, c.talon)}${agujetas(t)}${desgaste(t)}`;
  },

  // Caña media: cuello acolchado y correa sobre el empeine.
  'Mid Star': (c) => {
    const t = PISO - 22;
    const a = t - 106;
    return `${suelaPlana(22, c.suela)}${corte(t, 106, c.base)}${puntera(t, c.base)}
      <path d="M206,${a + 10} L262,${a + 6} C274,${a + 6} 282,${a + 14} 284,${a + 26}" fill="none" stroke-width="2" stroke-dasharray="4 4"/>
      ${talon(t, 106, c.talon)}${agujetas(t)}
      <path d="M146,${t - 56} L204,${t - 88} L214,${t - 70} L156,${t - 38} Z" fill="${c.detalle}"/>
      <rect x="176" y="${t - 70}" width="10" height="10" fill="${c.base}" transform="rotate(-29 181 ${t - 65})"/>
      ${desgaste(t)}`;
  },

  // Mínima: sin panel, con costuras visibles.
  Purestar: (c) => {
    const t = PISO - 20;
    return `${suelaPlana(20, c.suela, 7)}${corte(t, 80, c.base)}${puntera(t, c.base)}
      <path d="M34,${t - 4} C36,${t - 18} 46,${t - 26} 62,${t - 29}" fill="none" stroke-width="1.8" stroke-dasharray="3 4"/>
      <path d="M80,${t - 6} L268,${t - 6}" fill="none" stroke-width="1.8" stroke-dasharray="3 4"/>
      <path d="M262,${t - 74} C276,${t - 74} 284,${t - 62} 286,${t - 48}" fill="none" stroke-width="1.8" stroke-dasharray="3 4"/>
      ${talon(t, 80, c.talon)}${agujetas(t)}${desgaste(t)}`;
  },

  // Perfil de runner: guardabarros superpuesto y suela con tacos.
  Stardan: (c) => {
    const t = PISO - 26;
    const tacos = Array.from({ length: 14 }, (_, i) => `M${34 + i * 19},${PISO} l5,-6 l5,6`).join(' ');
    return `<path d="M22,${t} L298,${t} L300,${PISO - 6} Q300,${PISO} 292,${PISO} L30,${PISO} Q20,${PISO} 20,${PISO - 8} Z" fill="${c.suela}"/>
      <path d="${tacos}" fill="none" stroke-width="2"/>
      <path d="M24,${t + 9} C120,${t + 15} 200,${t + 15} 297,${t + 7}" fill="none" stroke-width="2" opacity=".5"/>
      ${corte(t, 84, c.base)}${puntera(t, c.base)}
      <path d="M30,${t} C34,${t - 14} 60,${t - 18} 110,${t - 16} C170,${t - 14} 230,${t - 22} 292,${t - 24} L294,${t} Z" fill="${c.detalle}"/>
      <path d="M150,${t - 52} L182,${t - 22} M178,${t - 62} L214,${t - 24}" fill="none" stroke-width="2.5"/>
      ${talon(t, 84, c.talon)}${agujetas(t)}${desgaste(t)}`;
  },
};

export function sneakerSVG(producto) {
  const dibujar = MODELOS[producto.modelo] || MODELOS['Super-Star'];
  // Texto alternativo (Spec 5): describe el dibujo y aclara que no es foto del producto.
  const alt = `Dibujo de demostración de unos Golden Goose ${producto.modelo}, ${producto.color.toLowerCase()} (no es foto del producto)`;
  return `
<svg viewBox="0 0 320 160" role="img" aria-label="${alt.replace(/"/g, '&quot;')}" xmlns="http://www.w3.org/2000/svg">
  <title>${alt.replace(/</g, '&lt;')}</title>
  <g stroke="currentColor" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">${dibujar(producto.colores)}</g>
</svg>`;
}

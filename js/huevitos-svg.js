/* ==========================================================================
   BLOQUE 3 · COMPONENTES SVG INLINE DE "LOS HUEVITOS"
   Funciones puras que devuelven un string <svg>. Sin imágenes externas.
   Los colores viven en CSS (clases .hv-*), así que todo sale de tokens.css.
   ========================================================================== */

const abre = (tipo, titulo) =>
  `<svg class="hv-svg hv-svg--${tipo}" viewBox="-10 0 220 290" role="img" aria-label="${titulo}" xmlns="http://www.w3.org/2000/svg">`;

/* ---------- Piezas compartidas ---------- */
const CUERPO_D =
  'M100 22C150 22 176 92 176 142C176 192 142 222 100 222C58 222 24 192 24 142C24 92 50 22 100 22Z';

const sombra = `<ellipse class="hv-sombra" cx="100" cy="277" rx="54" ry="7"/>`;

const cuerpo = (clase) => `
  <path class="hv-trazo ${clase}" d="${CUERPO_D}"/>
  <path class="hv-brillo" d="M60 78C66 58 78 44 92 38"/>`;

const piernas = `
  <g class="hv-piernas">
    <path class="hv-trazo hv-sin-relleno" d="M82 218C80 238 93 244 80 262"/>
    <path class="hv-trazo hv-sin-relleno" d="M118 218C120 238 107 244 120 262"/>
    <g class="hv-zapato">
      <ellipse class="hv-trazo hv-blanco" cx="70" cy="268" rx="19" ry="9"/>
      <path class="hv-trazo hv-sin-relleno" d="M54 271H86" style="stroke-width:2.5"/>
    </g>
    <g class="hv-zapato">
      <ellipse class="hv-trazo hv-blanco" cx="130" cy="268" rx="19" ry="9"/>
      <path class="hv-trazo hv-sin-relleno" d="M114 271H146" style="stroke-width:2.5"/>
    </g>
  </g>`;

/** Guante caricaturesco blanco (con pulgar). */
const guante = (x, y, r = 10) => `
  <g class="hv-guante">
    <circle class="hv-trazo hv-blanco" cx="${x + r * 0.75}" cy="${y - r * 0.55}" r="${r * 0.45}"/>
    <circle class="hv-trazo hv-blanco" cx="${x}" cy="${y}" r="${r}"/>
  </g>`;

/** Ojo caricatura: esclerótica + pupila (con brillito). */
const ojo = (cx, cy, { rx = 12, ry = 15, px = 2, py = 3, pr = [5, 8] } = {}) => `
  <g class="hv-ojo">
    <ellipse class="hv-trazo hv-blanco hv-fino" cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"/>
    <g class="hv-pupila">
      <ellipse class="hv-tinta" cx="${cx + px}" cy="${cy + py}" rx="${pr[0]}" ry="${pr[1]}"/>
      <circle class="hv-blanco-s" cx="${cx + px + 2}" cy="${cy + py - 3}" r="2"/>
    </g>
  </g>`;

/* ==========================================================================
   1) HUEVITO ORGÁNICO CERTIFICADO  (crema #E6C7A6, saluda, sello verde/amarillo)
   ========================================================================== */
export function huevitoOrganico() {
  return `${abre('organico', 'Huevito orgánico certificado saludando con su sello verde')}
  ${sombra}
  <g class="hv-brazo-i">
    <path class="hv-trazo hv-sin-relleno" d="M30 150C8 158 4 180 13 195"/>
    ${guante(14, 201)}
  </g>
  <g class="hv-brazo-d hv-saluda">
    <path class="hv-trazo hv-sin-relleno" d="M170 148C192 142 202 118 195 98"/>
    ${guante(195, 91)}
  </g>
  ${piernas}
  ${cuerpo('hv-cuerpo-org')}

  <g class="hv-ojos">${ojo(80, 100)}${ojo(120, 100)}</g>
  <path class="hv-trazo hv-sin-relleno hv-fino" d="M66 78Q80 69 94 77"/>
  <path class="hv-trazo hv-sin-relleno hv-fino" d="M106 77Q120 69 134 78"/>
  <path class="hv-trazo hv-tinta" d="M76 126Q100 162 124 126Q100 134 76 126Z" style="stroke-width:4"/>
  <path class="hv-cascara" d="M91 139Q100 135 109 139Q100 147 91 139Z"/>

  <g class="hv-sello">
    <circle class="hv-trazo hv-pasto" cx="100" cy="190" r="23"/>
    <circle class="hv-sin-relleno" cx="100" cy="190" r="17" style="stroke:var(--yema);stroke-width:2.5;stroke-dasharray:3 3"/>
    <path class="hv-trazo hv-limon" d="M91 198C89 182 101 174 110 176C112 188 104 198 91 198Z" style="stroke-width:2.5"/>
    <path class="hv-trazo hv-sin-relleno" d="M91 198L104 182" style="stroke-width:2"/>
  </g>
</svg>`;
}

/* ==========================================================================
   2) HUEVITO PIRATA (EL IMPOSTOR)  (café claro, parche, sombrero con calavera,
      sello "casero" chueco, una mano escondida a la espalda, mirada sospechosa)
   ========================================================================== */
export function huevitoPirata() {
  return `${abre('pirata', 'Huevito pirata impostor con parche y un sello falso')}
  ${sombra}
  <!-- brazo izquierdo escondido: se dibuja ANTES del cuerpo para que asome nomás -->
  <g class="hv-brazo-i">
    <path class="hv-trazo hv-sin-relleno" d="M28 152C0 150 -4 186 24 192"/>
    ${guante(30, 193)}
  </g>
  <g class="hv-brazo-d">
    <path class="hv-trazo hv-sin-relleno" d="M172 152C192 150 200 140 192 126"/>
    ${guante(191, 120)}
  </g>
  ${piernas}
  ${cuerpo('hv-cuerpo-pirata')}

  <!-- sello falso (chueco, sin folio) -->
  <g class="hv-sello-falso">
    <circle class="hv-trazo hv-yema" cx="188" cy="98" r="17" style="stroke-dasharray:4 3;stroke-width:3.5"/>
    <text class="hv-texto-sello" x="188" y="102" transform="rotate(-12 188 100)">ORG?</text>
  </g>

  <!-- ojos: derecho curioso mirando de lado, izquierdo tapado con parche -->
  <g class="hv-ojos">${ojo(120, 104, { px: -4, py: 3 })}</g>
  <path class="hv-trazo hv-sin-relleno" d="M106 84Q122 72 138 86" style="stroke-width:5"/>

  <g class="hv-parche">
    <path class="hv-trazo hv-sin-relleno" d="M68 97L34 72" style="stroke-width:4"/>
    <path class="hv-trazo hv-sin-relleno" d="M92 101L170 80" style="stroke-width:4"/>
    <ellipse class="hv-trazo hv-tinta" cx="80" cy="104" rx="16" ry="18" transform="rotate(-10 80 104)"/>
  </g>

  <!-- sonrisa pícara + diente de oro (amarillo yema) -->
  <path class="hv-trazo hv-tinta" d="M84 138Q104 150 128 128Q112 154 84 138Z" style="stroke-width:3.5"/>
  <rect class="hv-trazo hv-yema" x="114.5" y="134" width="6.5" height="7" rx="1.6" style="stroke-width:1.8"/>

  <!-- sombrero pirata con calavera caricaturesca -->
  <g class="hv-sombrero">
    <path class="hv-trazo hv-tinta" d="M26 58C38 22 68 4 100 4C132 4 162 22 174 58C150 44 50 44 26 58Z"/>
    <path class="hv-trazo hv-sin-relleno" d="M44 47C72 56 128 56 156 47" style="stroke:var(--yema);stroke-width:4.5"/>
    <path class="hv-sin-relleno" d="M86 14L114 36M114 14L86 36" style="stroke:var(--huevo);stroke-width:3.5;stroke-linecap:round"/>
    <circle class="hv-blanco" cx="100" cy="24" r="10" style="stroke:var(--tinta);stroke-width:2"/>
    <rect class="hv-blanco" x="94.5" y="30" width="11" height="7" rx="2" style="stroke:var(--tinta);stroke-width:2"/>
    <circle class="hv-tinta" cx="96.5" cy="23.5" r="2.6"/>
    <circle class="hv-tinta" cx="103.5" cy="23.5" r="2.6"/>
    <path class="hv-sin-relleno" d="M98.5 33.5V37M101.5 33.5V37" style="stroke:var(--tinta);stroke-width:1.4"/>
  </g>
</svg>`;
}

/* ==========================================================================
   3) HUEVITO CONVENCIONAL  (blanco #FFFDF9, sorprendido y curioso, saluda)
   ========================================================================== */
export function huevitoConvencional() {
  return `${abre('conv', 'Huevito convencional blanco, curioso y sorprendido')}
  ${sombra}
  <g class="hv-brazo-i">
    <path class="hv-trazo hv-sin-relleno" d="M30 150C8 158 4 180 13 195"/>
    ${guante(14, 201)}
  </g>
  <g class="hv-brazo-d hv-saluda">
    <path class="hv-trazo hv-sin-relleno" d="M170 148C192 142 202 118 195 98"/>
    ${guante(195, 91)}
  </g>
  ${piernas}
  ${cuerpo('hv-cuerpo-conv')}

  <g class="hv-ojos">
    ${ojo(80, 100, { rx: 14, ry: 18, px: 1, py: -4, pr: [4.6, 6] })}
    ${ojo(120, 100, { rx: 14, ry: 18, px: 1, py: -4, pr: [4.6, 6] })}
  </g>
  <path class="hv-trazo hv-sin-relleno hv-fino" d="M62 66Q80 52 98 66"/>
  <path class="hv-trazo hv-sin-relleno hv-fino" d="M102 66Q120 52 138 66"/>
  <ellipse class="hv-trazo hv-tinta" cx="100" cy="146" rx="9" ry="12" style="stroke-width:4"/>
  <path class="hv-sin-relleno" d="M94 149Q100 154 106 149" style="stroke:var(--cascara);stroke-width:3;stroke-linecap:round"/>
</svg>`;
}

/* ---------- Fábrica ---------- */
export const TIPOS = {
  organico: huevitoOrganico,
  pirata: huevitoPirata,
  convencional: huevitoConvencional,
};

export function crearHuevito(tipo) {
  const f = TIPOS[tipo];
  if (!f) throw new Error(`Huevito desconocido: "${tipo}"`);
  return f();
}

export const NOMBRES = {
  organico: 'Huevito Orgánico Certificado',
  pirata: 'Huevito Pirata (el impostor)',
  convencional: 'Huevito Convencional',
};

/* ---------- Hojitas decorativas (SVG inline) ---------- */
export function hojas() {
  const fill = ['var(--pasto)', 'var(--limon)', 'var(--hoja)', 'var(--oliva)', 'var(--pasto)'];
  const angulos = [-58, -30, -4, 22, 48];
  const hoja = (a, i) => `
    <g transform="rotate(${a} 90 225)">
      <g class="h">
        <path class="hv-trazo" style="fill:${fill[i]}" d="M90 225C58 172 68 112 90 56C112 112 122 172 90 225Z"/>
        <path class="hv-trazo hv-sin-relleno" style="stroke-width:2" d="M90 218V84"/>
      </g>
    </g>`;
  return `<svg class="hojas" viewBox="0 0 180 230" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">${angulos
    .map(hoja)
    .join('')}</svg>`;
}

/* ---------- Estrellita de chispa (amarillo yema) ---------- */
export const CHISPA_SVG = `<svg viewBox="-12 -12 24 24" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
  <path d="M0-10L3-3L10 0L3 3L0 10L-3 3L-10 0L-3-3Z" style="fill:var(--yema);stroke:var(--tinta);stroke-width:1.6;stroke-linejoin:round"/>
</svg>`;

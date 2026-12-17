/* ==========================================================================
   MINI-JUEGO "¿Cuál es el verdadero y cuál el impostor?"
   Uso: <div data-minijuego></div>  →  montarMinijuego()
   El primer toque cuenta como tu intento (¿es el pirata?). Luego puedes voltear el resto.
   ========================================================================== */
import { montarHuevitos, chispas, mostrarGlobo } from './huevitos.js';
import { DATOS } from './datos.js';

const J = DATOS.minijuego;

const barajar = (arr) => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

/* Silueta de huevo misterioso (frente de la caja) */
const MISTERIO = `<svg class="carta__misterio" viewBox="0 0 120 150" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
  <path class="hv-trazo" style="fill:var(--crema-2);stroke-width:4" d="M60 8C92 8 108 52 108 84C108 118 88 140 60 140C32 140 12 118 12 84C12 52 28 8 60 8Z"/>
  <text x="60" y="98" text-anchor="middle" style="font:900 56px var(--fuente-titulo);fill:var(--pasto)">?</text>
</svg>`;

export function montarMinijuego(raiz = document) {
  raiz.querySelectorAll('[data-minijuego]').forEach(iniciar);
}

function iniciar(contenedor) {
  const estado = { ronda: 0, aciertos: 0, jugada: false, volteadas: 0 };

  contenedor.classList.add('minijuego');
  contenedor.innerHTML = `
    <h2 class="minijuego__titulo">${J.titulo}</h2>
    <p class="minijuego__ayuda">${J.ayuda}</p>
    <div class="minijuego__grid"></div>
    <p class="minijuego__estado" role="status" aria-live="polite">Toca una caja para empezar.</p>
    <div class="minijuego__pie">
      <button type="button" class="boton-huevo" data-reiniciar>Jugar otra vez</button>
      <span class="minijuego__marcador"></span>
    </div>`;

  const grid = contenedor.querySelector('.minijuego__grid');
  const msg = contenedor.querySelector('.minijuego__estado');
  const marcador = contenedor.querySelector('.minijuego__marcador');

  function repartir() {
    estado.jugada = false;
    estado.volteadas = 0;
    msg.className = 'minijuego__estado';
    msg.textContent = 'Toca una caja para empezar.';
    marcador.textContent = estado.ronda ? `Aciertos: ${estado.aciertos} de ${estado.ronda}` : '';
    grid.innerHTML = '';

    barajar(Object.keys(J.cartas)).forEach((tipo, i) => {
      const c = J.cartas[tipo];
      const carta = document.createElement('button');
      carta.type = 'button';
      carta.className = `carta carta--${tipo}`;
      carta.dataset.tipo = tipo;
      carta.setAttribute('aria-pressed', 'false');
      carta.setAttribute('aria-label', `Caja ${'ABC'[i]}: toca para descubrir qué huevito es`);
      carta.innerHTML = `
        <span class="carta__giro">
          <span class="carta__cara">
            <span class="carta__caja">Caja ${'ABC'[i]}</span>
            ${MISTERIO}
            <ul class="carta__pistas">${c.pistas.map((p) => `<li>${p}</li>`).join('')}</ul>
          </span>
          <span class="carta__cara carta__cara--atras">
            <span data-huevito="${tipo}" data-interactivo="false" class="huevito--s"></span>
            <span class="carta__insignia">${c.insignia}</span>
            <span class="carta__veredicto">${c.veredicto}</span>
            <span class="carta__detalle">${c.detalle}</span>
          </span>
        </span>`;
      carta.addEventListener('click', () => voltear(carta));
      grid.appendChild(carta);
    });
    montarHuevitos(grid);
    // los huevitos de las cartas son más grandes que "s"
    grid.querySelectorAll('.huevito').forEach((h) => h.style.setProperty('--hv-size', '104px'));
  }

  function voltear(carta) {
    if (carta.classList.contains('is-vuelta')) return;
    carta.classList.add('is-vuelta');
    carta.setAttribute('aria-pressed', 'true');
    estado.volteadas++;

    const tipo = carta.dataset.tipo;
    const huevito = carta.querySelector('.huevito');

    if (!estado.jugada) { // primer toque = tu apuesta
      estado.jugada = true;
      estado.ronda++;
      const acierto = tipo === 'pirata';
      if (acierto) estado.aciertos++;
      msg.className = `minijuego__estado ${acierto ? 'is-ok' : 'is-casi'}`;
      msg.textContent = acierto ? J.mensajes.acierto : J.mensajes.fallo;
      marcador.textContent = `Aciertos: ${estado.aciertos} de ${estado.ronda}`;
    } else if (estado.volteadas === 3) {
      msg.className = 'minijuego__estado';
      msg.textContent = J.mensajes.final;
    }

    // Esperamos a que termine el giro para la micro-reacción del huevito
    setTimeout(() => {
      chispas(huevito);
      if (tipo === 'pirata') mostrarGlobo(huevito); // el impostor "confiesa"
      huevito.classList.add('is-reaccion');
      const cuerpo = huevito.querySelector('.huevito__cuerpo');
      cuerpo.classList.add('is-brinco');
      setTimeout(() => { huevito.classList.remove('is-reaccion'); cuerpo.classList.remove('is-brinco'); }, 950);
    }, 520);
  }

  contenedor.querySelector('[data-reiniciar]').addEventListener('click', repartir);
  repartir();
}

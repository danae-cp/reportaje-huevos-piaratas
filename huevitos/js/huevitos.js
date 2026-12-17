/* ==========================================================================
   BLOQUE 5 · LÓGICA DE LOS HUEVITOS (vanilla ES modules, sin dependencias)
   - montarHuevitos(): convierte [data-huevito] en personajes interactivos
   - reaccionar(): brinco + bracitos + chispitas + globito con dato
   - observarEntradas(): entrada elástica del hero y "asomadas" al hacer scroll
   ========================================================================== */
import { crearHuevito, NOMBRES, hojas, CHISPA_SVG } from './huevitos-svg.js';
import { DATOS } from './datos.js';

const reducirMovimiento = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const contadorFrases = new Map(); // tipo -> índice rotativo

/* ---------- Montaje ---------- */
export function montarHuevitos(raiz = document) {
  raiz.querySelectorAll('[data-hojas]').forEach((el) => {
    if (!el.dataset.montado) { el.innerHTML = hojas(); el.dataset.montado = '1'; }
  });

  raiz.querySelectorAll('[data-huevito]').forEach((el) => {
    if (el.dataset.montado) return;
    const tipo = el.dataset.huevito;
    el.classList.add('huevito');
    el.innerHTML = `<div class="huevito__cuerpo">${crearHuevito(tipo)}</div>`;
    el.dataset.montado = '1';

    if (el.dataset.interactivo !== 'false') {
      el.setAttribute('role', 'button');
      el.setAttribute('tabindex', '0');
      el.setAttribute('aria-label', `${NOMBRES[tipo]}: toca para ver un dato`);
      // pointerdown cubre mouse (click) y touch (touchstart) sin disparar doble.
      el.addEventListener('pointerdown', () => reaccionar(el));
      el.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); reaccionar(el); }
      });
    }
    if (el.dataset.entrada) el.classList.add('pre');
  });
}

/* ---------- Entrada elástica ---------- */
export function entrar(el) {
  if (!el.classList.contains('pre')) return;
  const cuerpo = el.querySelector('.huevito__cuerpo');
  el.classList.remove('pre');
  if (reducirMovimiento()) return;
  el.classList.add('is-entrando');
  cuerpo.addEventListener('animationend', () => el.classList.remove('is-entrando'), { once: true });
}

/* ---------- Reacción al toque ---------- */
export function reaccionar(el, { globo = true, chispas: conChispas = true } = {}) {
  const cuerpo = el.querySelector('.huevito__cuerpo');
  if (!cuerpo) return;

  cuerpo.classList.remove('is-brinco');
  void cuerpo.offsetWidth; // reinicia la animación aunque se toque muchas veces seguidas
  cuerpo.classList.add('is-brinco');

  el.classList.add('is-reaccion');
  clearTimeout(el._tReac);
  el._tReac = setTimeout(() => {
    el.classList.remove('is-reaccion');
    cuerpo.classList.remove('is-brinco');
  }, 950);

  if (conChispas) chispas(el);
  if (globo) mostrarGlobo(el);
}

/* ---------- Posición en la página (sirve aunque el huevito esté recortado en .asoma) ---------- */
function rectPagina(el) {
  const ancla = el.closest('.asoma') || el;
  const r = ancla.getBoundingClientRect();
  return { x: r.left + scrollX, y: r.top + scrollY, w: r.width, h: r.height, top: r.top, bottom: r.bottom };
}

export function chispas(el, n = 9) {
  if (reducirMovimiento()) return;
  const r = rectPagina(el);
  for (let i = 0; i < n; i++) {
    const s = document.createElement('span');
    s.className = 'hv-chispa';
    s.innerHTML = CHISPA_SVG;
    const ang = (Math.PI * 2 * i) / n + Math.random() * 0.6;
    const dist = 46 + Math.random() * 44;
    s.style.left = `${r.x + r.w / 2}px`;
    s.style.top = `${r.y + r.h * 0.38}px`;
    s.style.setProperty('--dx', `${Math.cos(ang) * dist}px`);
    s.style.setProperty('--dy', `${Math.sin(ang) * dist - 18}px`);
    s.style.width = s.style.height = `${14 + Math.random() * 14}px`;
    s.style.animationDelay = `${Math.random() * 90}ms`;
    document.body.appendChild(s);
    s.addEventListener('animationend', () => s.remove());
  }
}

export function mostrarGlobo(el, texto) {
  document.querySelectorAll('.hv-globo').forEach((g) => g.remove());

  const tipo = el.dataset.huevito;
  const lista = DATOS.frases[tipo] || [];
  const idx = contadorFrases.get(tipo) ?? 0;
  contadorFrases.set(tipo, idx + 1);
  const frase = texto || el.dataset.frase || lista[idx % lista.length];
  if (!frase) return;

  const g = document.createElement('div');
  g.className = 'hv-globo';
  g.setAttribute('role', 'status');
  g.textContent = frase;
  document.body.appendChild(g);

  const r = rectPagina(el);
  const ancho = g.offsetWidth;
  const centro = r.x + r.w / 2;
  const izq = Math.min(Math.max(centro - ancho / 2, 10), document.documentElement.clientWidth - ancho - 10);
  g.style.left = `${izq}px`;
  g.style.setProperty('--cola-x', `${Math.min(Math.max(centro - izq, 22), ancho - 22)}px`);

  if (r.top < g.offsetHeight + 24) { // sin espacio arriba → globo abajo
    g.classList.add('is-abajo');
    g.style.top = `${r.y + r.h + 14}px`;
  } else {
    g.style.top = `${r.y - 12}px`;
  }

  clearTimeout(mostrarGlobo._t);
  mostrarGlobo._t = setTimeout(() => {
    g.classList.add('is-saliendo');
    g.addEventListener('animationend', () => g.remove(), { once: true });
  }, 3600);
}

/* ---------- Scroll: entradas, asomadas y gráfica ---------- */
export function observarEntradas(raiz = document) {
  // Hero: entrada escalonada al cargar (data-delay en ms)
  raiz.querySelectorAll('[data-entrada][data-hero]').forEach((el) => {
    setTimeout(() => entrar(el), Number(el.dataset.delay || 0));
  });

  const objetivos = raiz.querySelectorAll('[data-entrada]:not([data-hero]), .asoma, [data-revela]');
  if (!('IntersectionObserver' in window)) {
    objetivos.forEach(activar);
    return;
  }
  const io = new IntersectionObserver((entradas) => {
    entradas.forEach((e) => {
      if (!e.isIntersecting) return;
      activar(e.target);
      io.unobserve(e.target);
    });
  }, { threshold: 0.35 });
  objetivos.forEach((el) => io.observe(el));

  function activar(el) {
    if (el.matches('[data-entrada]')) setTimeout(() => entrar(el), Number(el.dataset.delay || 0));
    else el.classList.add('is-in');
  }
}

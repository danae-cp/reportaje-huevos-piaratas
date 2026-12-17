/* ==========================================================================
   ARRANQUE DEL REPORTAJE
   - Menú de capítulos (desplegable accesible)
   - Barra de progreso de lectura
   - Botón "volver arriba"
   - Cifras con conteo al hacer scroll (solo datos del reportaje)
   - Huevitos + mini-juego
   ========================================================================== */
import { montarHuevitos, observarEntradas } from './huevitos.js';
import { montarMinijuego } from './minijuego.js';

const reducirMovimiento = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Menú de capítulos ---------- */
function montarMenu() {
  const menu = document.querySelector('.menu');
  if (!menu) return;
  const btn = menu.querySelector('.menu__boton');
  const panel = menu.querySelector('.menu__panel');
  const set = (abierto) => {
    menu.classList.toggle('is-abierto', abierto);
    btn.setAttribute('aria-expanded', String(abierto));
    panel.querySelector('.asoma')?.classList.toggle('is-in', abierto); // el huevito se asoma al abrir
  };
  btn.addEventListener('click', () => set(!menu.classList.contains('is-abierto')));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.classList.contains('is-abierto')) {
      set(false);
      btn.focus();
    }
  });
  document.addEventListener('pointerdown', (e) => { if (!menu.contains(e.target)) set(false); });
  panel.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => set(false)));
}

/* ---------- Barra de progreso de lectura ---------- */
function montarProgreso() {
  const relleno = document.querySelector('[data-progreso]');
  if (!relleno) return;
  let pendiente = false;
  const actualizar = () => {
    pendiente = false;
    const doc = document.documentElement;
    const recorrido = doc.scrollHeight - window.innerHeight;
    const avance = recorrido > 0 ? Math.min(Math.max(window.scrollY / recorrido, 0), 1) : 0;
    relleno.style.transform = `scaleX(${avance})`;
  };
  const pedir = () => {
    if (pendiente) return;
    pendiente = true;
    requestAnimationFrame(actualizar);
  };
  window.addEventListener('scroll', pedir, { passive: true });
  window.addEventListener('resize', pedir);
  actualizar();
}

/* ---------- Botón volver arriba ---------- */
function montarVolverArriba() {
  const boton = document.querySelector('.volver-arriba');
  if (!boton) return;
  let pendiente = false;
  const actualizar = () => {
    pendiente = false;
    boton.classList.toggle('is-visible', window.scrollY > 700);
  };
  const pedir = () => {
    if (pendiente) return;
    pendiente = true;
    requestAnimationFrame(actualizar);
  };
  window.addEventListener('scroll', pedir, { passive: true });
  actualizar();
}

/* ---------- Cifras que cuentan al entrar en pantalla ---------- */
function montarContadores() {
  const cifras = [...document.querySelectorAll('[data-contador]')];
  if (!cifras.length) return;

  const fmt = (el, valor) => {
    const decimales = Number(el.dataset.decimales || 0);
    const numero = valor.toLocaleString('es-MX', {
      minimumFractionDigits: decimales,
      maximumFractionDigits: decimales,
    });
    return `${el.dataset.prefijo || ''}${numero}${el.dataset.sufijo || ''}`;
  };
  const final = (el) => fmt(el, Number(el.dataset.hasta));

  if (reducirMovimiento() || !('IntersectionObserver' in window)) {
    cifras.forEach((el) => { el.textContent = final(el); });
    return;
  }

  // Estado inicial en cero (el HTML ya trae la cifra final por si no hay JS).
  cifras.forEach((el) => { el.textContent = fmt(el, 0); });

  const animar = (el) => {
    const hasta = Number(el.dataset.hasta);
    const duracion = 1500;
    let inicio = null;
    const paso = (t) => {
      if (inicio === null) inicio = t;
      const avance = Math.min((t - inicio) / duracion, 1);
      const suavizado = 1 - Math.pow(1 - avance, 3);
      el.textContent = fmt(el, hasta * suavizado);
      if (avance < 1) requestAnimationFrame(paso);
      else el.textContent = final(el);
    };
    requestAnimationFrame(paso);
  };

  const io = new IntersectionObserver((entradas) => {
    entradas.forEach((e) => {
      if (!e.isIntersecting) return;
      animar(e.target);
      io.unobserve(e.target);
    });
  }, { threshold: 0.45 });
  cifras.forEach((el) => io.observe(el));
}

/* ---------- Arranque ---------- */
montarMenu();
montarProgreso();
montarVolverArriba();
montarContadores();
montarMinijuego();
montarHuevitos();      // monta todos los [data-huevito] y [data-hojas] (incluidos los del mini-juego)
observarEntradas();    // hero, asomadas y revelados al hacer scroll

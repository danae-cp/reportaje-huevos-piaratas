/* ==========================================================================
   BLOQUE 7 · ARRANQUE (integra aquí en tu proyecto)
   ========================================================================== */
import { montarHuevitos, observarEntradas } from './huevitos.js';
import { montarMinijuego } from './minijuego.js';
import { DATOS } from './datos.js';

/* ---------- Gráfica de precios: se arma desde DATOS.precios ---------- */
function montarGrafica() {
  const cont = document.querySelector('[data-grafica]');
  if (!cont) return;
  const max = Math.max(...DATOS.precios.map((p) => p.valor));
  cont.querySelector('.grafica__barras').innerHTML = DATOS.precios.map((p) => `
    <div class="barra">
      <div class="barra__huevo"><div data-huevito="${p.tipo}" class="huevito--s"></div></div>
      <div class="barra__col" style="--h:${(p.valor / max) * 78}%;--col:${p.color}">
        <span class="barra__precio">$${p.valor}</span>
      </div>
    </div>`).join('');
  cont.querySelector('.grafica__etiquetas').innerHTML =
    DATOS.precios.map((p) => `<span>${p.etiqueta}</span>`).join('');
}

/* ---------- Menú desplegable ---------- */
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
  document.addEventListener('keydown', (e) => e.key === 'Escape' && set(false));
  document.addEventListener('pointerdown', (e) => { if (!menu.contains(e.target)) set(false); });
  panel.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => set(false)));
}

montarGrafica();
montarMenu();
montarMinijuego();
montarHuevitos();      // monta TODOS los [data-huevito] y [data-hojas] (incluidos los de la gráfica)
observarEntradas();    // hero + asomadas + gráfica al hacer scroll

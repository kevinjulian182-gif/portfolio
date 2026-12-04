/* ============================================================
   efectos.js — Efectos de interacción

   Tres cosas, todas sujetas a la misma condición: si el sistema
   pide movimiento reducido, no se monta ninguna.

   1. Barra de progreso de lectura.
   2. Botones magnéticos: se inclinan hacia el puntero.
   3. Revelado de las imágenes de proyecto al entrar en pantalla.

   Nada de esto se ejecuta en cada evento de ratón o scroll: todo
   pasa por requestAnimationFrame, que es lo que marca el ritmo al
   que el navegador pinta de verdad.
============================================================ */

(function () {
  const reducir = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (reducir.matches) return;

  /* ── 1. Progreso de lectura ──────────────────────────────── */
  const barra = document.createElement('div');
  barra.className = 'progreso-lectura';
  barra.setAttribute('aria-hidden', 'true');   // es decorativa
  document.body.appendChild(barra);

  let pendiente = false;
  function actualizarProgreso() {
    const alto = document.documentElement.scrollHeight - window.innerHeight;
    const pct = alto > 0 ? (window.scrollY / alto) : 0;
    barra.style.transform = 'scaleX(' + Math.min(1, Math.max(0, pct)) + ')';
    pendiente = false;
  }
  window.addEventListener('scroll', () => {
    if (pendiente) return;
    pendiente = true;
    requestAnimationFrame(actualizarProgreso);
  }, { passive: true });
  actualizarProgreso();

  /* ── 2. Botones magnéticos ───────────────────────────────── */
  /* Solo con puntero fino: en táctil no hay hacia dónde inclinarse. */
  if (window.matchMedia('(pointer: fine)').matches) {
    const FUERZA = 0.25;        // cuánto se deja arrastrar
    const RADIO  = 80;          // a qué distancia empieza a notarse

    document.querySelectorAll('.btn-primary, .btn-outline, .cv-download').forEach(el => {
      let raf = null;

      el.addEventListener('mousemove', e => {
        if (raf) return;
        raf = requestAnimationFrame(() => {
          const r = el.getBoundingClientRect();
          const dx = e.clientX - (r.left + r.width / 2);
          const dy = e.clientY - (r.top + r.height / 2);
          const d = Math.hypot(dx, dy);
          const fuerza = Math.max(0, 1 - d / (RADIO + r.width / 2));
          el.style.transform =
            'translate(' + dx * FUERZA * fuerza + 'px,' + dy * FUERZA * fuerza + 'px)';
          raf = null;
        });
      });

      // Vuelve a su sitio al salir, y también al perder el foco:
      // si no, con el teclado se queda desplazado.
      const soltar = () => { el.style.transform = ''; };
      el.addEventListener('mouseleave', soltar);
      el.addEventListener('blur', soltar);
    });
  }

  /* ── 3. Revelado de las imágenes de proyecto ─────────────── */
  if (!('IntersectionObserver' in window)) return;

  /* Se observa la TARJETA, no la miniatura. La miniatura se oculta
     con clip-path y eso la deja con altura visible cero: pedirle a
     un IntersectionObserver que espere a verla al 20% para poder
     descubrirla es una pescadilla que se muerde la cola, y nunca
     dispara. La tarjeta no está recortada. */
  const obs = new IntersectionObserver((entradas, o) => {
    entradas.forEach(e => {
      if (!e.isIntersecting) return;
      const mini = e.target.querySelector('.project-thumb');
      if (mini) mini.classList.add('descubierta');
      o.unobserve(e.target);
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -5% 0px' });

  /* Las tarjetas se vuelven a pintar al filtrar o al cambiar de
     idioma, así que hay que volver a observarlas. */
  function observarMiniaturas() {
    document.querySelectorAll('.project-card').forEach(card => {
      const mini = card.querySelector('.project-thumb');
      if (mini && !mini.classList.contains('descubierta')) obs.observe(card);
    });
  }
  observarMiniaturas();

  const grid = document.getElementById('projects-grid');
  if (grid) new MutationObserver(observarMiniaturas).observe(grid, { childList: true });
})();

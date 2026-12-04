/* ============================================================
   cursor.js — Cursor personalizado

   Reglas que se respetan, porque un cursor a medias estorba más
   de lo que aporta:

   1. Solo en dispositivos con puntero fino. En táctil no existe un
      cursor, así que ni se monta.
   2. Se apaga con prefers-reduced-motion.
   3. El cursor del sistema NO se oculta sobre texto ni sobre campos
      de formulario: ahí hace falta ver la barra de inserción y el
      cursor de selección, o escribir se vuelve incómodo.
   4. Nada de posicionar en cada evento de ratón: se guarda la
      posición y se dibuja en requestAnimationFrame, o la página
      pierde fluidez al desplazarse.
   5. pointer-events: none, para que nunca intercepte un clic.
============================================================ */

(function () {
  const finoYSinReducir =
    window.matchMedia('(pointer: fine)').matches &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!finoYSinReducir) return;

  const punto = document.createElement('div');
  punto.className = 'cursor-punto';
  punto.setAttribute('aria-hidden', 'true');

  const anillo = document.createElement('div');
  anillo.className = 'cursor-anillo';
  anillo.setAttribute('aria-hidden', 'true');

  document.body.append(punto, anillo);
  document.documentElement.classList.add('con-cursor');

  let ratonX = window.innerWidth / 2, ratonY = window.innerHeight / 2;
  let anilloX = ratonX, anilloY = ratonY;
  let visible = false;

  window.addEventListener('mousemove', e => {
    ratonX = e.clientX;
    ratonY = e.clientY;
    if (!visible) {
      visible = true;
      document.documentElement.classList.add('cursor-visible');
    }
  }, { passive: true });

  // Al salir de la ventana el cursor se esconde: si no, se queda
  // pegado en el borde como si la página se hubiera colgado.
  document.addEventListener('mouseleave', () => {
    visible = false;
    document.documentElement.classList.remove('cursor-visible');
  });

  /* El anillo persigue al punto con retardo. La interpolación va en
     el bucle de animación y no en el evento, que dispara muchas más
     veces de las que el navegador pinta. */
  function dibujar() {
    anilloX += (ratonX - anilloX) * 0.18;
    anilloY += (ratonY - anilloY) * 0.18;

    punto.style.transform  = 'translate3d(' + ratonX + 'px,' + ratonY + 'px,0) translate(-50%,-50%)';
    anillo.style.transform = 'translate3d(' + anilloX + 'px,' + anilloY + 'px,0) translate(-50%,-50%)';

    requestAnimationFrame(dibujar);
  }
  requestAnimationFrame(dibujar);

  /* Qué hace crecer el anillo. Se usa delegación en vez de escuchar
     cada elemento: las tarjetas de proyecto se vuelven a pintar al
     filtrar, y unos listeners fijos se quedarían huérfanos. */
  const INTERACTIVO = 'a, button, [role="button"], .project-card, summary, label';
  const TEXTO = 'input, textarea, select, [contenteditable="true"]';

  document.addEventListener('mouseover', e => {
    const sobreTexto = e.target.closest(TEXTO);
    document.documentElement.classList.toggle('cursor-texto', Boolean(sobreTexto));
    document.documentElement.classList.toggle(
      'cursor-activo', !sobreTexto && Boolean(e.target.closest(INTERACTIVO)));
  }, { passive: true });

  // Al pulsar, el anillo se contrae: da respuesta inmediata al clic.
  document.addEventListener('mousedown', () =>
    document.documentElement.classList.add('cursor-pulsado'), { passive: true });
  document.addEventListener('mouseup', () =>
    document.documentElement.classList.remove('cursor-pulsado'), { passive: true });
})();

/* TECLADO EN EL MÓVIL: cuando sale el teclado, el navegador no encoge la página y tapa el chat. Esto mide el hueco
   que deja el teclado (visualViewport) y lo publica en variables CSS (--as-kb, --as-vvh) y en la clase «as-kb-on»
   para que asistente-teclado.css suba el chat por encima. Funciona también en pantallas táctiles y con movimiento reducido. */
(function () {
  if (window.__asKb || !window.visualViewport) return; window.__asKb = 1;
  var vv = window.visualViewport, root = document.documentElement, raf = 0;
  function sync() {
    raf = 0;
    var kb = Math.max(0, Math.round(window.innerHeight - vv.height - vv.offsetTop));
    root.style.setProperty('--as-kb', kb + 'px');
    root.style.setProperty('--as-vvh', Math.round(vv.height) + 'px');
    root.classList.toggle('as-kb-on', kb > 80);
  }
  function ask() { if (!raf) raf = requestAnimationFrame(sync); }
  vv.addEventListener('resize', ask); vv.addEventListener('scroll', ask); window.addEventListener('orientationchange', ask);
  sync();
})();
/* Sigue el ratón sobre el aviso de cookies y sobre el cuadro del asistente: brillo, inclinación suave (solo cookies) y origen del relleno de los botones.
   Solo escribe variables CSS (--mx, --my, --tx, --ty, --gl, --bx, --by). No toca los componentes ni el consentimiento.
   Se desactiva con «reducir movimiento» y en pantallas táctiles. */
(function () {
  if (window.__ckFx) return; window.__ckFx = 1;
  if (!window.matchMedia || matchMedia('(prefers-reduced-motion: reduce)').matches || !matchMedia('(pointer: fine)').matches) return;
  var raf = 0, ev = null;
  var CARDS = '[data-cookie-banner] > div, #assistant';
  var BTNS = '[data-cookie-banner] button:not([role="switch"]), #assistant .assistant__chips button';
  function cards() { return document.querySelectorAll(CARDS); }
  function reset(c) { c.style.setProperty('--tx', 0); c.style.setProperty('--ty', 0); c.style.setProperty('--gl', 0); }
  document.addEventListener('pointermove', function (e) {
    ev = e; if (raf) return;
    raf = requestAnimationFrame(function () {
      raf = 0; if (!ev) return;
      cards().forEach(function (c) {
        var r = c.getBoundingClientRect(); if (!r.width) return;
        var x = (ev.clientX - r.left) / r.width, y = (ev.clientY - r.top) / r.height;
        if (x < 0 || x > 1 || y < 0 || y > 1) { reset(c); return; }
        c.style.setProperty('--mx', (x * 100).toFixed(1) + '%');
        c.style.setProperty('--my', (y * 100).toFixed(1) + '%');
        c.style.setProperty('--tx', ((x - .5) * 2).toFixed(3));
        c.style.setProperty('--ty', ((y - .5) * 2).toFixed(3));
        c.style.setProperty('--gl', 1);
      });
      var b = ev.target && ev.target.closest ? ev.target.closest(BTNS) : null;
      if (b) { var br = b.getBoundingClientRect(); b.style.setProperty('--bx', (ev.clientX - br.left).toFixed(0) + 'px'); b.style.setProperty('--by', (ev.clientY - br.top).toFixed(0) + 'px'); }
    });
  }, { passive: true });
  document.documentElement.addEventListener('mouseleave', function () { cards().forEach(reset); });
})();

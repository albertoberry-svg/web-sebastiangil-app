/* Sigue el ratón sobre el aviso de cookies: brillo, inclinación suave y origen del relleno de los botones.
   Solo escribe variables CSS (--mx, --my, --tx, --ty, --gl, --bx, --by). No toca el componente ni el consentimiento.
   Se desactiva con «reducir movimiento» y en pantallas táctiles. */
(function () {
  if (window.__ckFx) return; window.__ckFx = 1;
  if (!window.matchMedia || matchMedia('(prefers-reduced-motion: reduce)').matches || !matchMedia('(pointer: fine)').matches) return;
  var raf = 0, ev = null;
  function card() { return document.querySelector('[data-cookie-banner] > div'); }
  function reset(c) { if (!c) return; c.style.setProperty('--tx', 0); c.style.setProperty('--ty', 0); c.style.setProperty('--gl', 0); }
  document.addEventListener('pointermove', function (e) {
    ev = e; if (raf) return;
    raf = requestAnimationFrame(function () {
      raf = 0; var c = card(); if (!c || !ev) return;
      var r = c.getBoundingClientRect(), x = (ev.clientX - r.left) / r.width, y = (ev.clientY - r.top) / r.height;
      if (x < 0 || x > 1 || y < 0 || y > 1) { reset(c); return; }
      c.style.setProperty('--mx', (x * 100).toFixed(1) + '%');
      c.style.setProperty('--my', (y * 100).toFixed(1) + '%');
      c.style.setProperty('--tx', ((x - .5) * 2).toFixed(3));
      c.style.setProperty('--ty', ((y - .5) * 2).toFixed(3));
      c.style.setProperty('--gl', 1);
      var b = ev.target && ev.target.closest ? ev.target.closest('[data-cookie-banner] button:not([role="switch"])') : null;
      if (b) { var br = b.getBoundingClientRect(); b.style.setProperty('--bx', (ev.clientX - br.left).toFixed(0) + 'px'); b.style.setProperty('--by', (ev.clientY - br.top).toFixed(0) + 'px'); }
    });
  }, { passive: true });
  document.documentElement.addEventListener('mouseleave', function () { reset(card()); });
})();

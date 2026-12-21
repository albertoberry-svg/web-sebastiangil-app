// sebastiangil.com · prototipo v2 «Hora azul» (19-12-2026)
// Sin compilación: rutas por #hash, datos en data.js (copia de la API pública de Base44).
// GSAP + ScrollTrigger para el scroll, Lenis para el desplazamiento suave, Paper Shaders para el cielo.
const { props, ind, cfg, marcas } = window.SG;
const main = document.getElementById('main');
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
if (reduced) document.documentElement.classList.add('rm');
const WA = 'https://wa.me/34629234269';
const LIVE = 'https://sebastiangil.app';
const preview = document.getElementById('preview');
const pimg = preview.querySelector('img');

/* ---------- motor de scroll ---------- */
const FX = !!(window.gsap && window.ScrollTrigger) && !reduced;
if (FX) gsap.registerPlugin(ScrollTrigger);
let lenis = null;
if (window.Lenis && !reduced) {
  lenis = new Lenis({ autoRaf: !FX, lerp: .11 });
  if (FX) { lenis.on('scroll', ScrollTrigger.update); gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0); }
}
const scrollToEl = el => lenis ? lenis.scrollTo(el, { offset: -90, duration: 1.4 }) : el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
const toTop = () => { lenis ? lenis.scrollTo(0, { immediate: true, force: true }) : 0; window.scrollTo(0, 0); };

/* ---------- fotos retocadas con IA (Gemini), siempre etiquetadas ---------- */
const IA = {
  '691c9faa7b505574ec226642': 'mallorca-finca-b-ia',
  '691cb724880d3d1f4a75732f': 'mallorca-finca-c-ia',
  '691c7faca7cc73217d11afcb': 'madrid-valdehiguera16-ia',
  '691c88d5cfe6592ab983f223': 'madrid-cacabelos4-ia',
  '691c198c64160abf5b033f25': 'madrid-deportividad10-ia',
  '691cd603f2fbb26da7bd1006': 'segovia-velasco22-ia',
  // portadas retocadas el 19-12 (todas las viviendas)
  '691c8705b74c6a3403732fc6': 'madrid-cacabelos2b-ia',
  '691c862de460fe61c0b8278e': 'madrid-villagarcia26-ia',
  '691cd45029f4c147515d5cd5': 'segovia-velasco20-ia',
  '691c7b21069c49e6519e1657': 'madrid-deportividad8-ia',
  '69483746c66d27994c83848d': 'madrid-deportividad4-ia',
  '6948382230c0fd7139e8235e': 'madrid-deportividad6-ia',
  '6948386b9583dcb877407ce1': 'madrid-valdehiguera20-ia',
  '694594659303223574822665': 'madrid-comercial-ia',
};
/* Agentes del panel (AgenteInmobiliario) y el que lleva cada casa (agente_id) */
const AGENTES = {"69551f277c22bbfc6e5b183e": {"n": "Sergio", "t": "+34 606 36 27 20", "e": "info@studenthouses.es", "f": "https://base44.app/api/apps/691b5ea6d5aceb17e6810187/files/public/691b5ea6d5aceb17e6810187/6ac6632d1_73aef161-b547-4691-b6ef-ba1c22bc549b.jpg", "v": "https://base44.app/api/apps/691b5ea6d5aceb17e6810187/files/public/691b5ea6d5aceb17e6810187/b5cdf146f_Animacion_de_Persona_Cruzando_Brazos.mp4", "pos": "50% 50%"}, "6955193fa5a6a6042c7418af": {"n": "Ana Anabitarte", "t": "+34629196865", "e": "anaanabitarte@gmail.com", "f": "https://base44.app/api/apps/691b5ea6d5aceb17e6810187/files/public/691b5ea6d5aceb17e6810187/07341197b_c65a5fb22_WhatsAppImage2025-12-01at191326.jpeg", "v": "https://base44.app/api/apps/691b5ea6d5aceb17e6810187/files/public/691b5ea6d5aceb17e6810187/8181a3aca_Animacion_de_senora_cruzando_brazos.mp4", "pos": "50% 50%"}, "69551897431b575fb258d8b8": {"n": "Alberto Sebastian Gil", "t": "+34629234269", "e": "alberto@sebastiangil.com", "f": "https://base44.app/api/apps/691b5ea6d5aceb17e6810187/files/public/691b5ea6d5aceb17e6810187/c5d761d8d_Gemini_Generated_Image_b4ghiib4ghiib4gh.png", "v": "https://base44.app/api/apps/691b5ea6d5aceb17e6810187/files/public/691b5ea6d5aceb17e6810187/f0ad27a2e_Video_Generado_Angulo_y_Luz.mp4", "pos": "88% 13%"}};
const AGENTE_DE = {"691cd603f2fbb26da7bd1006": "69551f277c22bbfc6e5b183e", "691c8705b74c6a3403732fc6": "69551897431b575fb258d8b8", "691c7faca7cc73217d11afcb": "6955193fa5a6a6042c7418af", "691c88d5cfe6592ab983f223": "69551897431b575fb258d8b8", "691c862de460fe61c0b8278e": "69551897431b575fb258d8b8", "694594659303223574822665": "69551897431b575fb258d8b8", "691cd45029f4c147515d5cd5": "69551f277c22bbfc6e5b183e", "691c7b21069c49e6519e1657": "69551897431b575fb258d8b8", "691c9faa7b505574ec226642": "69551897431b575fb258d8b8", "691cb724880d3d1f4a75732f": "69551897431b575fb258d8b8", "691c198c64160abf5b033f25": "6955193fa5a6a6042c7418af", "69483746c66d27994c83848d": "69551897431b575fb258d8b8", "6948382230c0fd7139e8235e": "69551897431b575fb258d8b8", "6948386b9583dcb877407ce1": "69551897431b575fb258d8b8"};
const agenteDe = p => AGENTES[AGENTE_DE[p.id]] || AGENTES['69551897431b575fb258d8b8'];
/* Visores 3D publicados (copias locales en visor/, sin el contador de visitas) */
const V3D = {
  '691c9faa7b505574ec226642': { k: 'b', p: 'B', plantas: 'visor/biniorella-plantas-b.html' },
  '691cb724880d3d1f4a75732f': { k: 'c', p: 'C', plantas: 'visor/biniorella-plantas-c.html' },
};
/* Decoración virtual con IA (Gemini) de cada foto de las fichas de las dos Biniorellas.
   img/deco/b01.jpg es la versión decorada de images[0] de la finca B, y así sucesivamente. */
const DECO = { '691c9faa7b505574ec226642': ['b', 28], '691cb724880d3d1f4a75732f': ['c', 31] };
const decoOf = (p, j) => { const d = DECO[p.id]; return d && j >= 0 && j < Math.min(d[1], (p.images || []).length) ? `img/deco/${d[0]}${String(j + 1).padStart(2, '0')}.jpg` : ''; };
const R3D = 'https://cdn.jsdelivr.net/gh/albertoberry-svg/landpage-3drenders@3c64b8843f8257cdb6d12f0c7b9ba5692b56a583/landing-v2/landing';
const isIA = p => !!IA[p.id];
const iaTag = (cls = '') => `<span class="ia-tag ${cls}"><i data-lucide="sparkles"></i>Imagen retocada con IA</span>`;

/* Comparador antes/después: línea vertical que se arrastra. Izquierda, foto real; derecha, decoración con IA */
const cmpHTML = (a, b, alt = '') => `<div class="cmp">
  <img class="cmp__a" src="${esc(a)}" alt="${esc(alt)}: foto real" draggable="false">
  <img class="cmp__b" src="${esc(b)}" alt="${esc(alt)}: decoración virtual hecha con IA" draggable="false">
  <span class="cmp__t cmp__t--a">Foto real</span><span class="cmp__t cmp__t--b"><i data-lucide="sparkles"></i>Decoración virtual con IA</span>
  <span class="cmp__h" role="slider" tabindex="0" aria-label="Línea para comparar la foto real con la decoración virtual" aria-valuemin="0" aria-valuemax="100" aria-valuenow="50"><span class="cmp__k"><i data-lucide="chevrons-left-right"></i></span></span>
</div>`;
function cmpBind(root) {
  root.querySelectorAll('.cmp:not([data-on])').forEach(c => {
    c.dataset.on = '1';
    const h = c.querySelector('.cmp__h');
    const set = v => { v = Math.max(0, Math.min(100, v)); c.style.setProperty('--x', v + '%'); h.setAttribute('aria-valuenow', Math.round(v)); };
    const at = e => { const r = c.getBoundingClientRect(); set((e.clientX - r.left) / r.width * 100); };
    c.addEventListener('pointerdown', e => { if (e.button) return; c.classList.remove('is-hint'); c.classList.add('is-drag'); c.setPointerCapture(e.pointerId); at(e); });
    c.addEventListener('pointermove', e => { if (c.hasPointerCapture(e.pointerId)) at(e); });
    const up = () => c.classList.remove('is-drag');
    c.addEventListener('pointerup', up); c.addEventListener('pointercancel', up);
    h.addEventListener('keydown', e => { const d = { ArrowLeft: -5, ArrowRight: 5, Home: -100, End: 100 }[e.key]; if (d === undefined) return; e.preventDefault(); e.stopPropagation(); c.classList.remove('is-hint'); set(+h.getAttribute('aria-valuenow') + d); });
  });
}
const cmpHint = c => { c.classList.remove('is-hint'); void c.offsetWidth; c.classList.add('is-hint'); };

/* ---------- utilidades ---------- */
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const zona = p => p.province === 'Islas Baleares' ? 'Mallorca' : p.city === 'Segovia' ? 'Segovia' : 'Madrid';
const lugar = p => p.province === 'Islas Baleares' ? 'Camp de Mar, Mallorca' : p.city;
const estado = p => ({ disponible: 'Disponible', alquilada: 'Alquilada', vendida: 'Vendida' }[p.status] || p.status);
const libre = p => p.status === 'disponible';
const operacion = p => p.type === 'venta' ? 'En venta' : 'En alquiler';
const n = v => v ? Math.round(v).toLocaleString('es-ES') : '–';
const precio = p => p.precio_a_consultar || !p.price ? 'Precio a consultar' : p.price.toLocaleString('es-ES') + ' €' + (p.type === 'alquiler' ? '/mes' : '');
const img = (p, i = 0) => (p.images || [])[i] || '';
const cover = (p, big = false) => IA[p.id] ? `img/${IA[p.id]}${big ? '' : '-s'}.jpg` : img(p);
const byId = id => props.find(p => p.id === id);
const latlng = p => (p.coordinates || '').split(',').map(Number);
const sorted = list => [...list].sort((a, b) => (libre(b) - libre(a)) || (a.type === 'venta' ? -1 : 1) - (b.type === 'venta' ? -1 : 1) || a.orden - b.orden);
const plural = (k, s, p) => k === 1 ? s : p;
const icons = () => window.lucide && lucide.createIcons({ attrs: { 'stroke-width': 1.6 } });
const words = t => t.split(' ').map(w => `<span class="w">${w}</span>`).join(' ');

/* ---------- router con View Transitions ---------- */
const routes = {
  '': home, 'venta': () => listing('venta'), 'alquiler': () => listing('alquiler'),
  'propiedad': detail, 'herramientas': tools, 'nosotros': about, 'contacto': contact, 'inquilinos': tenants,
  'legal': () => legalPage('legal'), 'privacidad': () => legalPage('privacidad'), 'cookies': () => legalPage('cookies'),
};
let lastDetail = null, cleanup = [], ctx = null;
function parse() { const [, r = '', id = ''] = location.hash.split('/'); return { r, id }; }
function render() {
  cleanup.forEach(f => f()); cleanup = [];
  ctx && ctx.revert(); ctx = null;
  preview.classList.remove('is-on');
  document.title = 'sebastiangil.com · Promotora familiar en Madrid, Mallorca y Segovia';
  const { r, id } = parse();
  const fx = (routes[r] || home)(id);
  document.querySelectorAll('[data-nav]').forEach(a => a.dataset.nav === r ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  document.getElementById('drawer').hidden = true;
  icons(); hookRows(); hookGlow(); mountShaders();
  typeof onScroll === 'function' && onScroll();
  if (FX) {
    ctx = gsap.context(() => { commonFx(); typeof fx === 'function' && fx(); });
    requestAnimationFrame(() => ScrollTrigger.refresh());
  } else document.documentElement.classList.add('no-fx');
}
function go() {
  if (document.startViewTransition && !reduced) {
    const t = document.startViewTransition(() => { render(); toTop(); });
    t.finished.finally(() => document.querySelectorAll('[style*="view-transition-name"]').forEach(e => e.style.viewTransitionName = ''));
  } else { render(); toTop(); }
}
addEventListener('hashchange', go);
document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="#/propiedad/"]');
  if (!a) return;
  const p = byId(a.getAttribute('href').split('/')[2]);
  if (p && !libre(p)) { e.preventDefault(); offDialog(p); return; }
  const ph = a.querySelector('img');
  if (ph) ph.style.viewTransitionName = 'foto';
  lastDetail = a.getAttribute('href').split('/')[2];
});

/* ---------- piezas comunes ---------- */
const statusTag = p => `<span class="status status--${p.status}">${estado(p)}</span>`;
const specs = p => [p.surface && `${n(p.surface)} m²`, p.bedrooms && `${p.bedrooms} ${plural(p.bedrooms, 'dormitorio', 'dormitorios')}`, p.bathrooms && `${p.bathrooms} ${plural(p.bathrooms, 'baño', 'baños')}`].filter(Boolean).join(', ');

function rowHTML(p) {
  return `<li><a class="row ${libre(p) ? '' : 'row--off'}" href="#/propiedad/${p.id}" data-preview="${esc(cover(p))}">
    <img class="row__thumb" src="${esc(cover(p))}" alt="" loading="lazy">
    <div><p class="row__t">${esc(p.title)}</p><span class="row__k">${operacion(p)}</span></div>
    <span class="row__city">${esc(lugar(p))}</span>
    <span class="row__n">${n(p.surface)} m²</span>
    <span class="row__n">${p.bedrooms || '–'}</span>
    <span class="row__n">${p.bathrooms || '–'}</span>
    <span class="row__status">${statusTag(p)}</span>
    <span class="row__mob">${esc(lugar(p))}. ${specs(p)}</span>
  </a></li>`;
}
function cardHTML(p) {
  return `<a class="gcard ${libre(p) ? '' : 'gcard--off'}" href="#/propiedad/${p.id}">
    <div class="gcard__img"><img src="${esc(cover(p))}" alt="" loading="lazy">${isIA(p) ? iaTag() : ''}</div>
    <h3 class="gcard__h">${esc(p.title)}</h3>
    <p class="gcard__m">${esc(lugar(p))}. ${specs(p)}</p>
    ${statusTag(p)}
  </a>`;
}
function roll(el, value) {
  const s = String(value);
  if (el.children.length !== s.length) el.innerHTML = [...s].map(() => `<span class="roll__col">${[...'0123456789'].map(d => `<span>${d}</span>`).join('')}</span>`).join('');
  [...s].forEach((d, i) => { el.children[i].style.transform = `translateY(-${Number(d) * 1.25}em)`; });
}

/* ---------- buscador en lenguaje natural ----------
   En el prototipo entiende palabras clave. En Base44 se conecta al modelo de IA (InvokeLLM) con el mismo resultado: unos filtros. */
function parseQuery(q) {
  const s = q.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  const st = { type: 'todas', zona: 'todas', solo: false, extra: {} };
  if (/compr|en venta|\bventa|adquirir|invertir/.test(s)) st.type = 'venta';
  if (/alquil|renta|estudiant|universi/.test(s)) st.type = 'alquiler';
  if (/mallorca|camp de mar|andratx|balear|\bmar\b|playa|isla/.test(s)) st.zona = 'Mallorca';
  else if (/segovia|estudiant|ie university|universi/.test(s)) st.zona = 'Segovia';
  else if (/madrid|carcavas|valdebebas|sanchinarro/.test(s)) st.zona = 'Madrid';
  if (/piscina/.test(s)) st.extra.pool = true;
  if (/jardin/.test(s)) st.extra.garden = true;
  if (/garaje|parking|aparcamiento/.test(s)) st.extra.garage = true;
  if (/terraza/.test(s)) st.extra.terrace = true;
  const m = s.match(/(\d+|dos|tres|cuatro|cinco|seis)\s*(dormitorio|habitacion|hab|cuarto)/);
  if (m) st.extra.beds = isNaN(m[1]) ? { dos: 2, tres: 3, cuatro: 4, cinco: 5, seis: 6 }[m[1]] : +m[1];
  if (/disponible|libre|\bya\b|ahora/.test(s)) st.solo = true;
  return st;
}
function describe(st) {
  const parts = [st.type === 'venta' ? 'casas en venta' : st.type === 'alquiler' ? 'casas en alquiler' : 'casas'];
  if (st.zona !== 'todas') parts.push(`en ${st.zona}`);
  const x = [st.extra.pool && 'piscina', st.extra.garden && 'jardín', st.extra.garage && 'garaje', st.extra.terrace && 'terraza'].filter(Boolean);
  if (x.length) parts.push('con ' + x.join(' y '));
  if (st.extra.beds) parts.push(`de ${st.extra.beds} dormitorios o más`);
  if (st.solo) parts.push('libres ahora');
  const t = parts.join(' ');
  return t[0].toUpperCase() + t.slice(1) + '.';
}

/* ---------- catálogo con filtros ---------- */
function catalog(root, { type = 'todas', withMap = true } = {}) {
  const state = { type, zona: 'todas', solo: false, vista: 'lista', extra: {} };
  root.innerHTML = `
    <div class="understood" hidden><span class="orb" aria-hidden="true"></span><p></p><button class="chip" data-clear>Quitar la búsqueda</button></div>
    <div class="filters">
      ${type === 'todas' ? `<div class="seg" role="group" aria-label="Operación"><span class="seg__pill"></span>
        <button data-type="todas" aria-pressed="true">Todas</button><button data-type="venta" aria-pressed="false">En venta</button><button data-type="alquiler" aria-pressed="false">En alquiler</button></div>` : ''}
      <div class="chips" role="group" aria-label="Zona">
        ${['todas', 'Madrid', 'Mallorca', 'Segovia'].map(z => `<button class="chip" data-zona="${z}" aria-pressed="${z === 'todas'}">${z === 'todas' ? 'Todas las zonas' : z}</button>`).join('')}
        <button class="chip" data-solo aria-pressed="false">Solo disponibles</button>
      </div>
      <p class="count"><span class="roll" aria-hidden="true"></span><span class="count__txt"></span></p>
      <div class="view-toggle" role="group" aria-label="Vista">
        <button data-vista="lista" aria-pressed="true" aria-label="Ver como lista"><i data-lucide="rows-3"></i></button>
        <button data-vista="fotos" aria-pressed="false" aria-label="Ver como fotos"><i data-lucide="layout-grid"></i></button>
      </div>
    </div>
    <div class="cat__body"></div>
    ${withMap ? `<div class="mapbox"><div class="map"></div>
      <div class="map-side"><h3>Dónde están</h3>
        <ul class="map-key"><li><span class="nmk nmk--on nmk--key" aria-hidden="true"><span></span></span>Disponible</li><li><span class="nmk nmk--key" aria-hidden="true"><span></span></span>Alquilada o vendida</li></ul>
        <div class="chips">${['Madrid', 'Segovia', 'Mallorca'].map(z => `<button class="chip" data-fly="${z}">Ir a ${z}</button>`).join('')}</div>
      </div></div>` : ''}`;
  const body = root.querySelector('.cat__body'), rollEl = root.querySelector('.roll'), txt = root.querySelector('.count__txt');
  const pill = root.querySelector('.seg__pill'), und = root.querySelector('.understood');
  const ok = p => (state.type === 'todas' || p.type === state.type) && (state.zona === 'todas' || zona(p) === state.zona) && (!state.solo || libre(p))
    && (!state.extra.pool || p.pool) && (!state.extra.garden || p.garden) && (!state.extra.garage || p.garage) && (!state.extra.terrace || p.terrace)
    && (!state.extra.beds || (p.bedrooms || 0) >= state.extra.beds);
  let map;
  const sync = () => {
    root.querySelectorAll('[data-type]').forEach(x => x.setAttribute('aria-pressed', x.dataset.type === state.type));
    root.querySelectorAll('[data-zona]').forEach(x => x.setAttribute('aria-pressed', x.dataset.zona === state.zona));
    root.querySelector('[data-solo]').setAttribute('aria-pressed', state.solo);
  };
  const draw = () => {
    const l = sorted(props.filter(ok));
    roll(rollEl, l.length); txt.textContent = plural(l.length, 'propiedad', 'propiedades');
    if (!l.length) body.innerHTML = `<p class="empty">Ahora mismo no tenemos ninguna casa así${state.type === 'alquiler' ? ': las de alquiler están todas ocupadas' : ''}. <button class="chip" data-reset>Ver todas</button> <a class="chip" href="${WA}?text=${encodeURIComponent('Hola, busco ' + describe(state).toLowerCase())}">Pedir que me aviséis</a></p>`;
    else if (state.vista === 'lista') body.innerHTML = `<div class="ledger__head" aria-hidden="true"><span></span><span>Propiedad</span><span>Zona</span><span>Superficie</span><span>Dorm.</span><span>Baños</span><span>Estado</span></div><ul class="ledger">${l.map(rowHTML).join('')}</ul>`;
    else body.innerHTML = `<div class="grid">${l.map(cardHTML).join('')}</div>`;
    if (lastDetail) { const back = body.querySelector(`a[href="#/propiedad/${lastDetail}"] img`); if (back) back.style.viewTransitionName = 'foto'; lastDetail = null; }
    if (pill) { const on = root.querySelector('.seg [aria-pressed="true"]'); if (on) { pill.style.left = on.offsetLeft + 'px'; pill.style.width = on.offsetWidth + 'px'; } }
    map && map.update(l);
    icons(); hookRows();
    FX && ScrollTrigger.refresh();
  };
  root.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.type) state.type = b.dataset.type;
    else if (b.dataset.zona) state.zona = b.dataset.zona;
    else if ('solo' in b.dataset) state.solo = !state.solo;
    else if (b.dataset.vista) { state.vista = b.dataset.vista; root.querySelectorAll('[data-vista]').forEach(x => x.setAttribute('aria-pressed', x === b)); }
    else if ('reset' in b.dataset || 'clear' in b.dataset) { Object.assign(state, { type, zona: 'todas', solo: false, extra: {} }); und.hidden = true; }
    else if (b.dataset.fly) { map && map.fly(b.dataset.fly); return; }
    else return;
    sync(); draw();
  });
  if (withMap) map = makeMap(root.querySelector('.map'));
  draw(); requestAnimationFrame(draw);
  return {
    search(q) {
      const st = parseQuery(q);
      Object.assign(state, { type: type === 'todas' ? st.type : type, zona: st.zona, solo: st.solo, extra: st.extra });
      und.hidden = false; und.querySelector('p').innerHTML = `<strong>Entendido:</strong> ${esc(describe(state))}`;
      sync(); draw();
    },
  };
}

/* Mapa Leaflet en modo noche */
function makeMap(el, only, { orbit = false } = {}) {
  if (!window.maplibregl) return makeLeaflet(el, only);
  el.classList.add('map--neon');
  const m = new maplibregl.Map({ container: el, style: 'https://tiles.openfreemap.org/styles/liberty', center: [-3.7, 40.4], zoom: 5, pitch: 0, bearing: 0,
    attributionControl: { compact: true }, cooperativeGestures: true, maxPitch: 0, dragRotate: false, pitchWithRotate: false, touchPitch: false });
  m.touchZoomRotate.disableRotation();
  m.addControl(new maplibregl.NavigationControl({ showCompass: false }), 'top-right');
  m.on('style.load', () => neon(m));
  let markers = [], last = only || props, raf = 0, spin = false;
  const stop = () => { spin = false; cancelAnimationFrame(raf); };
  ['mousedown', 'touchstart', 'wheel'].forEach(ev => el.addEventListener(ev, stop, { passive: true }));
  const update = list => {
    last = list; markers.forEach(x => x.remove()); markers = [];
    const pts = [];
    list.forEach(p => {
      const ll = latlng(p); if (ll.length !== 2 || isNaN(ll[0])) return;
      pts.push([ll[1], ll[0]]);
      const dot = document.createElement('button');
      dot.className = 'nmk' + (libre(p) ? ' nmk--on' : ''); dot.setAttribute('aria-label', p.title); dot.innerHTML = '<span></span>';
      const pop = new maplibregl.Popup({ offset: 20, className: 'npop', closeButton: false })
        .setHTML(`<strong>${esc(p.title)}</strong><br>${estado(p)}${libre(p) ? `<br><a href="#/propiedad/${p.id}">Ver la ficha</a>` : ''}`);
      markers.push(new maplibregl.Marker({ element: dot }).setLngLat([ll[1], ll[0]]).setPopup(pop).addTo(m));
    });
    if (pts.length === 1) m.jumpTo({ center: pts[0], zoom: 12.2 });
    else if (pts.length) { const bb = pts.reduce((b, p) => b.extend(p), new maplibregl.LngLatBounds(pts[0], pts[0])); m.fitBounds(bb, { padding: 70, maxZoom: 12.5, duration: 0 }); }
  };
  const centers = { Madrid: [[-3.6318, 40.4803], 13.4], Segovia: [[-4.124, 40.9527], 14.2], Mallorca: [[2.4197, 39.5466], 12.6] }; // zoom alejado 2 niveles (19-12, Alberto)
  m.on('load', () => {
    update(last);
    if (spin) { const turn = () => { if (!spin) return; m.setBearing(m.getBearing() + .04); raf = requestAnimationFrame(turn); }; turn(); }
  });
  cleanup.push(() => { stop(); m.remove(); });
  return { update: l => (m.loaded() ? update(l) : (last = l)), fly: z => { stop(); m.flyTo({ center: centers[z][0], zoom: centers[z][1], duration: reduced ? 0 : 2600, essential: true }); } };
}
/* Paleta de neón al atardecer (aclarada el 19-12 a petición de Alberto): violeta de atardecer, agua turquesa, avenidas rosas, edificios que se encienden con la altura */
function neon(m) {
  for (const l of m.getStyle().layers) {
    const id = l.id, t = l.type, set = (k, v) => { try { m.setPaintProperty(id, k, v); } catch (e) {} };
    if (t === 'background') set('background-color', '#4a3683');
    else if (t === 'fill') {
      if (/water|ocean|sea/.test(id)) set('fill-color', '#2aa7c9');
      else if (/building/.test(id)) set('fill-color', '#6a4fb0');
      else if (/park|wood|forest|grass|scrub|landcover|wetland/.test(id)) { set('fill-color', '#4f6fb8'); set('fill-opacity', .5); }
      else set('fill-color', '#56408f');
    } else if (t === 'line') {
      if (/casing/.test(id)) set('line-color', '#33225f');
      else if (/water|river|stream|canal/.test(id)) set('line-color', '#5fe0f5');
      else if (/motorway|trunk|primary/.test(id)) { set('line-color', '#ff3d9a'); set('line-blur', .6); }
      else if (/secondary|tertiary/.test(id)) set('line-color', '#ff8f5e');
      else if (/rail/.test(id)) set('line-color', '#8a6cd0');
      else if (/boundary|admin/.test(id)) set('line-color', '#b7a0ff');
      else set('line-color', '#9a7ad8');
    } else if (t === 'fill-extrusion') {
      set('fill-extrusion-color', ['interpolate', ['linear'], ['coalesce', ['get', 'render_height'], 8], 0, '#7650c0', 25, '#d24aa6', 70, '#ffa676']);
      set('fill-extrusion-opacity', .88);
    } else if (t === 'symbol') {
      if (/poi|transit|aeroway/.test(id)) { try { m.setLayoutProperty(id, 'visibility', 'none'); } catch (e) {} }
      set('text-color', '#fbe9ff'); set('text-halo-color', '#3b2771'); set('text-halo-width', 1.4); set('icon-opacity', .7);
    }
  }
}
function makeLeaflet(el, only) {
  if (!window.L) { el.innerHTML = '<p class="empty">El mapa no ha cargado.</p>'; return null; }
  const m = L.map(el, { scrollWheelZoom: false });
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { attribution: '© OpenStreetMap', maxZoom: 19 }).addTo(m);
  const layer = L.layerGroup().addTo(m);
  const update = list => {
    layer.clearLayers(); const pts = [];
    list.forEach(p => { const ll = latlng(p); if (ll.length !== 2 || isNaN(ll[0])) return; pts.push(ll);
      L.circleMarker(ll, { radius: libre(p) ? 11 : 8, weight: 4, color: '#0B1F33', fillColor: libre(p) ? '#FFD84A' : '#FFFFFF', fillOpacity: 1 }).bindPopup(esc(p.title)).addTo(layer); });
    if (pts.length === 1) m.setView(pts[0], 13); else if (pts.length) m.fitBounds(pts, { padding: [40, 40], maxZoom: 13 }); else m.setView([40.2, -3.7], 5);
  };
  update(only || props); cleanup.push(() => m.remove());
  return { update, fly: () => {} };
}

/* Vista previa flotante en las filas */
function hookRows() {
  document.querySelectorAll('.row[data-preview]').forEach(r => {
    if (r.dataset.hooked) return; r.dataset.hooked = 1;
    r.addEventListener('pointerenter', () => { pimg.src = r.dataset.preview; preview.classList.add('is-on'); });
    r.addEventListener('pointerleave', () => preview.classList.remove('is-on'));
    r.addEventListener('pointermove', e => { preview.style.left = (e.clientX + 200) + 'px'; preview.style.top = e.clientY + 'px'; });
  });
}
/* Luz que sigue al cursor en las fincas */
function hookGlow() {
  document.querySelectorAll('.fcard').forEach(c => c.addEventListener('pointermove', e => {
    const r = c.getBoundingClientRect(); c.style.setProperty('--mx', (e.clientX - r.left) + 'px'); c.style.setProperty('--my', (e.clientY - r.top) + 'px');
  }));
}

/* ---------- INICIO: las fincas Biniorella mandan ---------- */
const FB = '691c9faa7b505574ec226642', FCid = '691cb724880d3d1f4a75732f';
/* Guías de Biniorella: en la web real están en la raíz (/guias.html); en el prototipo local, en ../guias/ */
const GUIAS = /^(localhost|127\.0\.0\.1)$/.test(location.hostname) ? '../guias/' : '/';
/* Cada guía existe en español, inglés (-en) y alemán (-de): el enlace sigue el idioma elegido en la cabecera (FR va a la inglesa) */
const ANCLAS = { compra: { '': '#como-vendemos-biniorella-comprando-la-sociedad', '-en': '#how-we-sell-biniorella-by-selling-the-company', '-de': '#so-verkaufen-wir-biniorella-uber-den-verkauf-der' } };
const guiaURL = (slug, anc) => {
  const l = (document.querySelector('.lang select') || {}).value || 'ES';
  const suf = { EN: '-en', FR: '-en', DE: '-de' }[l] || '';
  return GUIAS + slug + suf + '.html' + (anc ? ANCLAS[anc][suf] : '');
};
/* Alberto (20-12-2026): los enlaces a las guías se abren en pestaña nueva */
const fijaGuia = a => { a.href = guiaURL(a.dataset.guia, a.dataset.anc); a.target = '_blank'; a.rel = 'noopener'; };
['pointerdown', 'focusin'].forEach(ev => document.addEventListener(ev, e => {
  const a = e.target.closest && e.target.closest('a[data-guia]'); if (a) fijaGuia(a);
}, true));
document.querySelectorAll('a[data-guia]').forEach(fijaGuia);
// fotos reales de las fincas para el recorrido (índice dentro de cada ficha)
const RECORRIDO = [[FCid, 'c25'], [FB, 'b6'], [FCid, 'c29'], [FCid, 'c7'], [FB, 'b23'], [FCid, 'c1'], [FB, 'b10'], [FCid, 'c27']];
function home() {
  const fB = byId(FB), fC = byId(FCid);
  const venta = [fB, fC].filter(libre);
  const hechas = sorted(props.filter(p => !libre(p)));
  main.innerHTML = `
  <section class="hero" aria-label="Portada">
    <div class="hero__stick">
      <div class="hero__sky" data-shader="sky"></div>
      <div class="grain" aria-hidden="true"></div>
      <div class="hero__copy">
        <h1 class="display hero__h"><span class="ln"><span>Dos fincas frente</span></span><span class="ln"><span>al Mediterráneo.</span></span></h1>
        <p class="hero__p">Finca B y Finca C, en Biniorella (Camp de Mar, Mallorca). Nueva construcción con piscina desbordante, más de 800 m² y más de 200.000 m² de terreno cada una. Las vende directamente la propiedad.</p>
        <div class="btns hero__btns"><a class="btn btn--grad" href="#fincas" data-scroll>Ver las fincas</a><button class="btn btn--glass" data-v3d="${FCid}"><i data-lucide="box"></i>Visita virtual en 3D</button></div>
        <p class="hero__hint" aria-hidden="true"><span class="hero__mouse"></span>Desliza para entrar</p>
      </div>
      <div class="hero__photo"><img src="${cover(fC, true)}" alt="Finca C de Biniorella a la hora azul, con la piscina y los porches iluminados" fetchpriority="high"></div>
      <div class="hero__cap">
        <div><h2><a class="hero__cap-link" href="#/propiedad/${fC.id}">Finca C, Biniorella</a></h2><p>Camp de Mar, Mallorca. ${specs(fC)}. ${statusTag(fC)}</p></div>
        ${iaTag('ia-tag--inline')}
      </div>
    </div>
  </section>

  <section class="sec wrap" id="fincas" aria-labelledby="h-fincas">
    <div class="sec__head"><div><h2 class="h2" id="h-fincas">Biniorella, en Camp de Mar</h2>
      <p class="lead">Dos fincas de estilo mallorquín entre la Serra de Tramuntana y el mar, en el municipio de Andratx. Diseñadas y construidas por nosotros, cada una en su propia parcela de más de 20 hectáreas.</p></div></div>
    <dl class="figs">
      <div><dt>m² construidos</dt><dd><span data-count="800" data-dec="0">800</span>+</dd></div>
      <div><dt>dormitorios</dt><dd><span data-count="5" data-dec="0">5</span></dd></div>
      <div><dt>baños</dt><dd><span data-count="7" data-dec="0">7</span></dd></div>
      <div><dt>m² de finca</dt><dd><span data-count="200000" data-dec="0">200.000</span>+</dd></div>
      <div><dt>min<span class="m-off">utos</span> desde el aeropuerto</dt><dd><span data-count="27" data-dec="0">27</span></dd></div>
      <div><dt>km al aeropuerto<span class="m-off"> de Palma</span></dt><dd><span data-count="37" data-dec="0">37</span></dd></div>
      <div><dt><span class="m-off">metros de Biniorella II </span><span class="m-on">m </span>a la playa</dt><dd><span data-count="620" data-dec="0">620</span></dd></div>
      <div><dt><span class="m-off">Serra de Tramuntana, </span>Patrimonio Mundial<span class="m-off">, desde Andratx</span></dt><dd>UNESCO</dd></div>
    </dl>
    <div class="fincas">${venta.map(p => `<a class="fcard" href="#/propiedad/${p.id}">
      <img src="${esc(cover(p, true))}" alt="${esc(p.title)}" loading="lazy" data-par>
      ${isIA(p) ? iaTag() : ''}
      <div class="fcard__in">${statusTag(p)}<h3 class="fcard__h">${esc(p.title.split(',')[0])}</h3>
        <p class="fcard__m">${specs(p)}. Certificado energético ${esc(p.energy_rating)}. ${precio(p)}.</p>
        <span class="fcard__go">Ver la finca</span></div>
    </a>`).join('')}</div>
    <a class="guias-link" data-guia="guias" href="${guiaURL('guias')}"><i data-lucide="book-open"></i><span><strong>Guías para comprar en Mallorca</strong>Una calculadora de impuestos, las ventajas de comprar la sociedad, la zona, los colegios y las preguntas frecuentes de las fincas.</span><i data-lucide="arrow-up-right"></i></a>
  </section>

  <section class="tour" aria-labelledby="h-tour">
    <div class="tour__track">
      <div class="pl-intro"><h2 class="h2" id="h-tour">Recorre las fincas</h2><p class="lead">Las fincas tal y como se vivirían: amuebladas y al atardecer. Son las fotos reales retocadas con IA; el reportaje original completo está en cada ficha.</p>
        <div class="btns" style="margin-top:1.6rem"><button class="btn btn--glass" data-v3d="${FB}"><i data-lucide="box"></i>Finca B en 3D</button><button class="btn btn--glass" data-v3d="${FCid}"><i data-lucide="box"></i>Finca C en 3D</button></div></div>
      ${RECORRIDO.map(([id, k]) => { const p = byId(id); return `<a class="tshot" href="#/propiedad/${id}"><img src="img/tour-finca-${k}-ia.jpg" alt="" loading="lazy"><span>${esc(p.title.split(',')[0])}</span>${iaTag()}</a>`; }).join('')}
    </div>
  </section>

  ${dayHTML()}

  <section class="sec wrap" aria-labelledby="h-feats">
    <h2 class="sr" id="h-feats">Qué tienen las fincas</h2>
    <ul class="feats">
      <li><i data-lucide="waves"></i><strong>Piscina desbordante</strong><p>Con vistas a la Serra de Tramuntana y al mar.</p></li>
      <li><i data-lucide="trees"></i><strong>Más de 200.000 m² de finca</strong><p>Acceso independiente y vistas sin obstáculos.</p></li>
      <li><i data-lucide="map-pin"></i><strong>Camp de Mar, Andratx</strong><p>A pocos minutos a pie de la cala, cerca de los campos de golf y de Port d'Andratx.</p></li>
      <li><i data-lucide="file-check"></i><strong>Papeles en regla</strong><p>Planos, certificado energético, cédula de habitabilidad y licencia de primera ocupación, descargables en cada ficha.</p></li>
    </ul>
    <div class="dossier">
      <div><h2 class="h2">Pide información o una visita</h2><p class="lead">Te atiende Alberto Sebastián, de la propiedad. Sin intermediarios.</p>
        <div class="btns" style="margin-top:1.6rem"><a class="btn btn--wa" href="${WA}?text=${encodeURIComponent('Hola, me interesan las fincas Biniorella.')}"><i data-lucide="message-circle"></i>WhatsApp</a><a class="btn btn--glass" href="tel:+34629234269"><i data-lucide="phone"></i>629 234 269</a></div></div>
      <form class="form" data-fake>
        <div class="two"><div><label for="dN">Nombre</label><input class="field" id="dN" required autocomplete="name"></div><div><label for="dE">Correo electrónico</label><input class="field" id="dE" type="email" required autocomplete="email"></div></div>
        <div class="two"><div><label for="dT">Teléfono</label><input class="field" id="dT" type="tel" autocomplete="tel"></div><div><label for="dF">Finca</label><select class="field" id="dF"><option>Las dos</option><option>Finca B</option><option>Finca C</option></select></div></div>
        <label for="dM">Mensaje</label><textarea class="field" id="dM">Me gustaría recibir información sobre las fincas Biniorella.</textarea>
        <label class="check"><input type="checkbox" required>Acepto la política de privacidad y que uséis mis datos solo para responderme.</label>
        <button class="btn btn--grad">Pedir información</button>
      </form>
    </div>
  </section>

  <section class="sec wrap" style="padding-top:0" aria-label="Quiénes somos">
    <p class="manif">${words('Somos una promotora familiar desde 1998. Compramos el suelo, lo diseñamos con nuestra arquitecta, lo construimos y después lo seguimos cuidando.')}</p>
  </section>

  ${studioHTML()}

  <section class="sec wrap" aria-labelledby="h-hechas">
    <div class="sec__head"><div><h2 class="h2" id="h-hechas">Lo que ya hemos construido</h2>
      <p class="lead">Casas en Madrid y Segovia que hemos promovido o reformado. Hoy están todas vendidas o alquiladas.</p></div>
      <a class="btn btn--glass" href="#/alquiler">Ver los alquileres</a></div>
    <div class="grid grid--4">${hechas.map(cardHTML).join('')}</div>
  </section>

  ${avisoAlquiler('home')}

  ${ownerHTML()}

  <section class="sec wrap" style="padding-top:0"><div class="group">
    <div><h2 class="h2">Un grupo familiar</h2><p class="lead">Empezamos en 1998 con una promoción en Palma de Mallorca. Hoy controlamos todo el ciclo, del suelo a la llave.</p>
      <p style="margin-top:1.6rem"><a class="btn btn--glass" href="#/nosotros">Conocer el grupo</a></p></div>
    ${groupList(marcas)}
  </div></section>`;
  main.querySelectorAll('[data-scroll]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); scrollToEl(document.querySelector(a.getAttribute('href'))); }));
  return homeFx;
}

/* ---------- SOCIEDADES DEL GRUPO: foco que sigue al ratón y logo que se levanta ---------- */
const ACT_COLOR = d => /lujo/i.test(d) ? 'oro' : /venta/i.test(d) ? 'oro' : /comercial/i.test(d) ? 'malva' : /industrial/i.test(d) ? 'cobre' : /promo/i.test(d) ? 'verde' : /arquitec/i.test(d) ? 'verde' : 'cielo';
function groupList(marcas) {
  return `<ul class="group__list" data-group>${marcas.map(m => `<li tabindex="0"><span class="group__logo"><img src="${esc(m.logo)}" alt="" loading="lazy"></span><strong>${/ARQUITECTOS/.test(m.nombre) ? `<a class="group__link" href="${ARQ}" target="_blank" rel="noopener noreferrer" aria-label="${esc(m.nombre.replace(/\s+/g, ' '))} (se abre en una pestaña nueva)">${esc(m.nombre.replace(/\s+/g, ' '))}</a>` : esc(m.nombre.replace(/\s+/g, ' '))}</strong><span class="group__act group__act--${ACT_COLOR(m.descripcion)}">${esc(m.descripcion)}</span></li>`).join('')}</ul>`;
}
function groupFx() {
  document.querySelectorAll('[data-group]').forEach(ul => {
    if (ul.dataset.on) return; ul.dataset.on = 1;
    ul.addEventListener('pointermove', e => { const r = ul.getBoundingClientRect(); ul.style.setProperty('--mx', `${e.clientX - r.left}px`); ul.style.setProperty('--my', `${e.clientY - r.top}px`); });
    ul.addEventListener('pointerenter', () => ul.classList.add('is-lit'));
    ul.addEventListener('pointerleave', () => ul.classList.remove('is-lit'));
    // en el móvil, un toque enciende la fila
    ul.querySelectorAll('li').forEach(li => li.addEventListener('click', () => ul.querySelectorAll('li').forEach(x => x.classList.toggle('on', x === li && !li.classList.contains('on')))));
    if (!reduced) gsap.from(ul.querySelectorAll('.group__logo img'), { scale: .3, rotate: -30, opacity: 0, duration: .7, ease: 'back.out(2)', stagger: .07, clearProps: 'all', scrollTrigger: { trigger: ul, start: 'top 80%', once: true } });
  });
}

/* ---------- PÁGINAS LEGALES (textos de la web publicada, con el estilo nuevo) ---------- */
const LEGAL_TABS = [['legal', 'Aviso legal'], ['privacidad', 'Privacidad'], ['cookies', 'Cookies']];
// Frases que dejan de ser ciertas con la web nueva: se marcan para que Alberto las actualice en el panel
const LEGAL_REVISAR = {};
function legalPage(kind) {
  const L = LEGAL[kind];
  document.title = `${L.title} · sebastiangil.com`;
  const item = t => { const m = t.match(/^([^:]{2,48}):\s(.+)$/); return m ? `<li><strong>${esc(m[1])}</strong><span>${esc(m[2])}</span></li>` : `<li><span>${esc(t)}</span></li>`; };
  const para = t => { const k = Object.keys(LEGAL_REVISAR).find(x => t.startsWith(x)); return `<p>${esc(t)}</p>${k ? `<p class="lg-fix"><i data-lucide="pencil-line"></i><span><strong>Para actualizar:</strong> ${LEGAL_REVISAR[k]}</span></p>` : ''}`; };
  const table = tb => `<div class="lg-table" role="table" aria-label="Inventario de cookies">
      <div class="lg-tr lg-th" role="row">${tb.headers.map(h => `<span role="columnheader">${esc(h)}</span>`).join('')}</div>
      ${tb.rows.map(r => `<div class="lg-tr" role="row">${r.map((c, i) => `<span role="cell" data-h="${esc(tb.headers[i])}"${i === 3 ? ` class="lg-type lg-type--${c.split(' ')[0].toLowerCase().normalize('NFD').replace(/[^a-z]/g, '')}"` : ''}>${esc(c)}</span>`).join('')}</div>`).join('')}
    </div>`;
  const ckBtn = kind === 'cookies' ? `<button class="btn btn--grad" data-ckopen><i data-lucide="cookie"></i>Configurar cookies</button>` : '';
  main.innerHTML = `<section class="pintro pintro--plain wrap lg-head">
      <nav class="lg-tabs" aria-label="Información legal">${LEGAL_TABS.map(([k, t]) => `<a href="#/${k}"${k === kind ? ' aria-current="page"' : ''}>${t}</a>`).join('')}</nav>
      <h1 class="page-h">${esc(L.title)}</h1>
      <p>${esc(L.intro)}</p>
      <div class="lg-meta"><span class="lg-chip"><i data-lucide="calendar-check"></i>Actualizado el ${esc(L.updated)}</span>${ckBtn}</div>
    </section>
    <section class="wrap lg">
      <aside class="lg-toc" aria-label="En esta página"><p>En esta página</p><ol>${L.sections.map(x => `<li><a href="#lg-${x.id}" data-toc="${x.id}">${esc(x.title.replace(/^\d+\.\s*/, ''))}</a></li>`).join('')}</ol></aside>
      <article class="lg-body">
        ${L.sections.map(x => `<section class="lg-sec" id="lg-${x.id}" aria-labelledby="lgh-${x.id}">
          <h2 id="lgh-${x.id}"><span class="lg-n">${(x.title.match(/^(\d+)\./) || [])[1] || ''}</span>${esc(x.title.replace(/^\d+\.\s*/, ''))}</h2>
          ${Object.keys(x).map(k => k === 'body' || k === 'after' ? x[k].map(para).join('')
            : k === 'items' ? `<ul class="lg-items${x.id === 'titular' || x.id === 'responsable' ? ' lg-items--card' : ''}">${x.items.map(item).join('')}</ul>`
            : k === 'table' ? table(x.table) : '').join('')}
        </section>`).join('')}
        ${kind === 'cookies' ? `<div class="lg-end"><p>Puedes cambiar tu decisión cuando quieras.</p>${ckBtn}</div>` : ''}
        <p class="lg-also">También te puede interesar: ${LEGAL_TABS.filter(([k]) => k !== kind).map(([k, t]) => `<a href="#/${k}">${t}</a>`).join(' · ')}</p>
      </article>
    </section>`;
  // índice que sigue la lectura
  const links = [...main.querySelectorAll('[data-toc]')];
  links.forEach(a => a.addEventListener('click', e => { e.preventDefault(); const t = document.getElementById(a.getAttribute('href').slice(1)); window.scrollTo({ top: t.getBoundingClientRect().top + scrollY - 96, behavior: reduced ? 'auto' : 'smooth' }); }));
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) links.forEach(a => a.toggleAttribute('aria-current', a.dataset.toc === e.target.id.slice(3))); }), { rootMargin: '-30% 0px -60% 0px' });
  main.querySelectorAll('.lg-sec').forEach(x => io.observe(x)); cleanup.push(() => io.disconnect());
  main.querySelectorAll('[data-ckopen]').forEach(b => b.addEventListener('click', openCookies));
}
const ckDlg = document.getElementById('cookieCfg');
function openCookies() {
  const saved = JSON.parse(localStorage.getItem('cookieConsentV2') || '{}');
  ckDlg.querySelectorAll('[data-ck]').forEach(i => { i.checked = !!saved[i.dataset.ck]; });
  ckDlg.showModal();
}
const ckSave = all => {
  const v = {}; ckDlg.querySelectorAll('[data-ck]').forEach(i => { if (all !== undefined) i.checked = all; v[i.dataset.ck] = i.checked; });
  localStorage.setItem('cookieConsentV2', JSON.stringify({ ...v, tecnicas: true, fecha: new Date().toISOString() }));
  ckDlg.close();
};
ckDlg.querySelector('.off__close').onclick = () => ckDlg.close();
ckDlg.querySelector('[data-cksave]').onclick = () => ckSave();
ckDlg.querySelectorAll('[data-ckall]').forEach(b => b.onclick = () => ckSave(b.dataset.ckall === '1'));

/* ---------- PROPIETARIOS: «¿Tienes una casa para vender o alquilar?»
   Como hacen Lucas Fox, Engel & Völkers o Housfy, el banner es ya el primer paso: tres toques y te llamamos. ---------- */
const OW_STEPS = [
  { k: 'quiere', q: '¿Qué quieres hacer con ella?', opts: [
    ['alquilar', 'Alquilarla', 'key-round', 'Buscamos inquilino, hacemos el contrato y atendemos las incidencias.'],
    ['vender', 'Venderla', 'tag', 'La presentamos como las nuestras y te acompañamos hasta la firma.']] },
  { k: 'zona', q: '¿Dónde está?', opts: [['Madrid', 'Madrid', 'map-pin'], ['Mallorca', 'Mallorca', 'map-pin'], ['Segovia', 'Segovia', 'map-pin'], ['otra zona', 'En otra zona', 'map']] },
  { k: 'tipo', q: '¿Qué es?', opts: [['piso', 'Un piso', 'building-2'], ['casa', 'Una casa', 'house'], ['local', 'Un local', 'store'], ['terreno', 'Un terreno', 'trees']] },
];
const OW_TXT = { alquilar: 'alquilar', vender: 'vender' };
function owSummary(a) { return `Quieres ${OW_TXT[a.quiere]} ${a.tipo === 'casa' ? 'una casa' : a.tipo === 'piso' ? 'un piso' : a.tipo === 'local' ? 'un local' : 'un terreno'} ${a.zona === 'otra zona' ? 'en otra zona' : 'en ' + a.zona}.`; }
function ownerHTML() {
  const team = Object.values(AGENTES);
  return `<section class="sec wrap" aria-labelledby="h-owner"><div class="owner">
    <div class="owner__glow" data-shader="mesh" aria-hidden="true"></div>
    <div class="owner__in">
      <h2 class="owner__h" id="h-owner">¿Tienes una casa para vender o alquilar?</h2>
      <p class="owner__p">Cuéntanoslo en tres toques y te llamamos nosotros para verla contigo.</p>
      <div class="owner__team">
        <div class="owner__faces">${team.map(t => `<img src="${t.f}" alt="" loading="lazy">`).join('')}</div>
        <p>Te atiende una persona del equipo: ${team.map(t => t.n.split(' ')[0]).join(', ').replace(/, ([^,]*)$/, ' o $1')}.</p>
      </div>
      <p class="owner__note">Desde 1998 en Madrid, Mallorca y Segovia, alquilando y vendiendo nuestras propias casas.</p>
    </div>
    <div class="ow" aria-live="polite">
      <div class="ow__top"><span class="ow__count">Paso <b>1</b> de 3</span><button class="ow__back" hidden><i data-lucide="arrow-left"></i>Atrás</button></div>
      <div class="ow__bar"><span></span></div>
      <div class="ow__stage"></div>
    </div>
  </div></section>`;
}
function ownerFx() {
  const box = document.querySelector('.owner'); if (!box) return;
  const stage = box.querySelector('.ow__stage'), bar = box.querySelector('.ow__bar span'), count = box.querySelector('.ow__count'), back = box.querySelector('.ow__back');
  const ans = {}; let step = 0;
  const stepHTML = i => {
    const S = OW_STEPS[i];
    return `<fieldset class="ow__step"><legend class="ow__q">${S.q}</legend>
      <div class="ow__opts${S.opts[0][3] ? ' ow__opts--big' : ''}">${S.opts.map(([v, t, ic, sub]) => `<button type="button" class="ow__opt" data-v="${v}" aria-pressed="${ans[S.k] === v}"><i data-lucide="${ic}"></i><span><strong>${t}</strong>${sub ? `<small>${sub}</small>` : ''}</span></button>`).join('')}</div></fieldset>`;
  };
  const endHTML = () => `<form class="ow__step ow__form" novalidate>
      <p class="ow__q">${owSummary(ans)}</p>
      <p class="ow__sub">Déjanos un teléfono y te llamamos para hablar de ella.</p>
      <label class="ow__f"><span>Tu nombre</span><input name="n" autocomplete="name" required></label>
      <label class="ow__f"><span>Teléfono</span><input name="t" type="tel" autocomplete="tel" inputmode="tel" required></label>
      <div class="btns"><button class="btn btn--grad" type="submit"><i data-lucide="phone"></i>Que me llaméis</button><a class="btn btn--wa" target="_blank" rel="noopener" href="${WA}?text=${encodeURIComponent(`Hola, ${owSummary(ans).replace('Quieres', 'quiero').replace(/\.$/, '')}. ¿Me podéis ayudar?`)}"><i data-lucide="message-circle"></i>Mejor por WhatsApp</a></div>
      <p class="ow__legal">Usamos tus datos solo para contestarte. <a href="#/privacidad">Privacidad</a></p>
    </form>`;
  const doneHTML = n => `<div class="ow__step ow__done"><span class="ow__ok"><i data-lucide="check"></i></span><p class="ow__q">Gracias, ${esc(n)}.</p><p class="ow__sub">${owSummary(ans)} Te llamamos pronto para verla contigo.</p><p class="ow__legal">Prototipo: no se ha enviado nada.</p></div>`;
  const render = (dir = 1) => {
    const html = step < 3 ? stepHTML(step) : step === 3 ? endHTML() : doneHTML(ans.n);
    const show = () => {
      stage.innerHTML = html; icons();
      count.innerHTML = step < 3 ? `Paso <b>${step + 1}</b> de 3` : step === 3 ? 'Último paso' : 'Recibido';
      back.hidden = step === 0 || step === 4;
      bar.style.width = `${Math.min(step + 1, 4) * 25}%`;
      wire();
      if (!reduced) gsap.fromTo(stage.firstElementChild, { opacity: 0, x: 28 * dir }, { opacity: 1, x: 0, duration: .45, ease: 'power3.out' });
    };
    if (reduced || !stage.firstElementChild) return show();
    gsap.to(stage.firstElementChild, { opacity: 0, x: -20 * dir, duration: .18, ease: 'power1.in', onComplete: show });
  };
  const wire = () => {
    stage.querySelectorAll('.ow__opt').forEach(b => b.addEventListener('click', () => {
      ans[OW_STEPS[step].k] = b.dataset.v;
      stage.querySelectorAll('.ow__opt').forEach(x => x.setAttribute('aria-pressed', x === b));
      setTimeout(() => { step++; render(1); stage.querySelector('button, input')?.focus({ preventScroll: true }); }, reduced ? 0 : 180);
    }));
    const f = stage.querySelector('.ow__form'); if (!f) return;
    f.addEventListener('submit', e => {
      e.preventDefault();
      const n = f.n.value.trim(), t = f.t.value.replace(/\s/g, '');
      f.querySelectorAll('.ow__f').forEach(l => l.classList.remove('bad'));
      if (!n) f.n.closest('.ow__f').classList.add('bad');
      if (!/^\+?\d{9,15}$/.test(t)) f.t.closest('.ow__f').classList.add('bad');
      if (f.querySelector('.bad')) { f.querySelector('.bad input').focus(); return; }
      // En la web real: crear una Consulta con asunto «Propietario: ${resumen}», nombre y teléfono
      ans.n = n; step = 4; render(1);
    });
  };
  back.addEventListener('click', () => { step = Math.max(0, step - 1); render(-1); });
  render();
}

/* ---------- DE LA MAÑANA A LA NOCHE: la Finca C cambia de luz con el scroll (idea tomada de eibys.com) ---------- */
const DAY = [
  ['Amanecer', 'Las mañanas empiezan en la terraza.', 'El sol entra despacio por los porches y la piscina todavía está en calma.'],
  ['Mediodía', 'A mediodía, la piscina.', 'Sombra bajo los arcos y agua turquesa a dos pasos del salón.'],
  ['Atardecer', 'Cuando cae la tarde, se encienden los porches.', 'La piedra se vuelve dorada y la casa empieza a brillar.'],
  ['Noche', 'Y de noche, la finca entera se ilumina.', 'Ventanas, porches y piscina encendidos bajo las estrellas.'],
];
function dayHTML() {
  return `<section class="day" aria-labelledby="h-day">
    <div class="day__stick">
      ${DAY.map((d, i) => `<img class="day__img" src="img/dia-${i}.jpg" srcset="img/dia-${i}-s.jpg 1200w, img/dia-${i}.jpg 2200w" sizes="100vw" alt="${i === 0 ? 'Finca C, Biniorella, vista desde la piscina' : ''}" ${i ? 'loading="lazy"' : ''} style="opacity:${i ? 0 : 1}">`).join('')}
      <div class="day__shade" aria-hidden="true"></div>
      ${iaTag()}
      <div class="day__head wrap"><p class="day__k">Finca C, Biniorella · Camp de Mar</p><h2 class="day__t" id="h-day">De la mañana a la noche.</h2></div>
      ${DAY.map(([k, h, p], i) => `<div class="day__cap wrap${i ? '' : ' on'}"><h3>${h}</h3><p>${p}</p>${i === 3 ? `<div class="btns"><a class="btn btn--grad" href="#/propiedad/${FCid}">Ver la Finca C</a><button class="btn btn--glass" data-v3d="${FCid}"><i data-lucide="box"></i>Recorrerla en 3D</button></div>` : ''}</div>`).join('')}
      <div class="day__line wrap" aria-hidden="true"><div class="day__track"><span class="day__sun"></span></div>
        <ol>${DAY.map(([k], i) => `<li${i ? '' : ' class="on"'}>${k}</li>`).join('')}</ol></div>
    </div>
  </section>`;
}
function dayFx() {
  const sec = document.querySelector('.day'); if (!sec) return;
  const imgs = [...sec.querySelectorAll('.day__img')], caps = [...sec.querySelectorAll('.day__cap')], marks = [...sec.querySelectorAll('.day__line li')];
  const sun = sec.querySelector('.day__sun');
  let last = -1;
  const set = p => {
    const f = p * 3;
    imgs.forEach((im, k) => { if (k) im.style.opacity = Math.min(1, Math.max(0, (f - (k - 1) - .25) / .5)); });
    const i = Math.min(3, Math.round(f));
    if (i !== last) { last = i; caps.forEach((c, k) => c.classList.toggle('on', k === i)); marks.forEach((c, k) => c.classList.toggle('on', k === i)); }
    sun.style.left = (p * 100) + '%';
    sun.style.setProperty('--glow', f < 2.5 ? '#FFC27A' : '#9EC9FF');
    sec.style.setProperty('--z', 1.06 - p * .06);
  };
  if (reduced) { set(0); return; }
  /* El progreso se calcula con la posición REAL de la sección en cada scroll (la sección es «sticky»), no con las
     posiciones que ScrollTrigger guarda al crearse: si la página cambia de alto después (imágenes que cargan,
     la galería horizontal que fija la pantalla...), esas posiciones quedan viejas y el bloque se quedaba fijo en la noche. */
  let tick = 0;
  const upd = () => { tick = 0; const span = sec.offsetHeight - innerHeight; if (span > 0) set(Math.min(1, Math.max(0, -sec.getBoundingClientRect().top / span))); };
  const ask = () => { if (!tick) tick = requestAnimationFrame(upd); };
  addEventListener('scroll', ask, { passive: true }); addEventListener('resize', ask);
  upd();
}

/* ---------- EL ESTUDIO: vuelo de dron ligado al scroll (vídeos de sebastiangilarquitectos.com, casa 4) ---------- */
const ARQ = 'https://www.sebastiangilarquitectos.com';
const STUDIO_DUR = 10.0417, STUDIO_TOT = STUDIO_DUR * 4;
const STUDIO_CAPS = [
  [0, 2.2, 'Sebastián Gil Arquitectos', 'Arquitectura que se habita.', 'Casas a medida para autopromotores, reformas y rehabilitación. Más de veinte años acompañando cada proyecto, del primer boceto a la licencia y la entrega de llaves.'],
  [2.4, 6.8, 'El edificio', 'Un edificio que se abre a la ciudad.', 'Volamos sobre la avenida de palmeras hacia una de sus terrazas.'],
  [8.2, 13.2, 'Terraza', 'La terraza, una estancia más.', 'Terrazas profundas que dan sombra, privacidad y vistas al mar.'],
  [15, 19.8, 'Salón', 'Cada vista, proyectada.', 'Cruzamos la cristalera: el salón continúa la terraza y se abre al horizonte.'],
  [23.6, 28.6, 'Cocina', 'Recorridos pensados al detalle.', 'Una galería de arte conduce a la cocina: materiales nobles y luz integrada.'],
  [33.4, 38.2, 'Dormitorio', 'La calma también se diseña.', 'Iluminación indirecta, materiales cálidos y el mar al despertar.'],
];
function studioHTML() {
  return `<section class="studio" id="estudio" aria-labelledby="h-studio">
    <div class="studio__stick">
      <img class="studio__poster" src="estudio/poster.jpg" alt="">
      ${[1, 2, 3, 4].map(i => `<video class="studio__clip" muted playsinline preload="none" disablepictureinpicture tabindex="-1" aria-hidden="true"></video>`).join('')}
      <div class="studio__shade" aria-hidden="true"></div>
      <div class="studio__top wrap"><img src="${esc((marcas.find(m => /ARQUITECTOS/.test(m.nombre)) || {}).logo || '')}" alt=""><span>Sebastián Gil Arquitectos, el estudio de la familia</span><span class="studio__tag">Proyecto conceptual</span></div>
      ${STUDIO_CAPS.map(([a, b, k, h, p], i) => `<div class="studio__cap wrap${i === 0 ? ' studio__cap--intro' : ''}" data-at="${a},${b}">
        <p class="studio__k">${k}</p>${i === 0 ? `<h2 class="studio__h" id="h-studio">${h}</h2>` : `<h3 class="studio__h">${h}</h3>`}<p class="studio__p">${p}</p>
        ${i === 0 ? '<p class="studio__hint"><i data-lucide="mouse"></i>Desliza para sobrevolar la casa</p>' : ''}</div>`).join('')}
      <div class="studio__cap studio__end wrap" data-at="38.4,99">
        <p class="studio__k">Tu proyecto</p><h3 class="studio__h">Toda casa empieza con una conversación.</h3>
        <p class="studio__p">Diseñamos, tramitamos y dirigimos: obra nueva, reforma y rehabilitación, licencias e interiorismo. Una sola interlocutora, Eva Sebastián Gil, desde la primera visita a la parcela hasta la entrega de llaves.</p>
        <ul class="studio__svc"><li>Obra nueva y Passivhaus</li><li>Reforma y rehabilitación</li><li>Licencias y dirección de obra</li><li>Viabilidad e interiorismo</li></ul>
        <div class="btns"><a class="btn btn--grad" href="${ARQ}/#contacto">Cuéntanos tu proyecto</a><a class="btn btn--glass" href="${ARQ}">Ver el estudio</a></div>
      </div>
      <div class="studio__bar" aria-hidden="true"><span></span></div>
    </div>
  </section>`;
}
function studioFx() {
  const sec = document.querySelector('.studio'); if (!sec) return;
  const vids = [...sec.querySelectorAll('video')], caps = [...sec.querySelectorAll('[data-at]')];
  const bar = sec.querySelector('.studio__bar span');
  const sd = Math.min(innerWidth, innerHeight) <= 700 && innerWidth < 1000;
  const urls = []; let alive = true, started = false, active = false, target = 0, cur = 0, raf = 0;
  // descarga completa a memoria, clip a clip: así buscar fotogramas con el scroll no espera a la red
  const load = i => i < 4 && alive && fetch(`estudio/v${i + 1}_${sd ? '854' : '1600'}.mp4`).then(r => r.blob()).then(b => {
    if (!alive) return; const u = URL.createObjectURL(b); urls.push(u); vids[i].src = u; vids[i].load(); load(i + 1);
  }).catch(() => {});
  // posición real de la sección en cada fotograma (la sección es sticky): no depende de posiciones guardadas que se quedan viejas al cambiar la altura de la página
  const measure = () => {
    const r = sec.getBoundingClientRect(), span = sec.offsetHeight - innerHeight;
    active = r.top < innerHeight && r.bottom > 0;
    if (active && !started) { started = true; load(0); }
    target = span > 0 ? Math.min(1, Math.max(0, -r.top / span)) * STUDIO_TOT : 0;
  };
  const tick = () => {
    raf = requestAnimationFrame(tick);
    measure();
    if (!active) return;
    cur += (target - cur) * .14;
    const i = Math.min(3, Math.floor(cur / STUDIO_DUR)), t = Math.min(STUDIO_DUR - .05, Math.max(0, cur - i * STUDIO_DUR));
    vids.forEach((v, k) => { v.style.opacity = k === i && v.readyState >= 2 ? 1 : 0; });
    const v = vids[i]; if (v.readyState >= 1 && Math.abs(v.currentTime - t) > .03) { try { v.currentTime = t; } catch (e) {} }
    caps.forEach(c => { const [a, b] = c.dataset.at.split(',').map(Number); c.classList.toggle('on', cur >= a && cur < b); });
    sec.style.setProperty('--dim', cur > 37.8 ? Math.min(.55, (cur - 37.8) / 2.4 * .55) : 0);
    bar.style.transform = `scaleX(${cur / STUDIO_TOT})`;
  };
  tick();
  cleanup.push(() => { alive = false; cancelAnimationFrame(raf); vids.forEach(v => v.removeAttribute('src')); urls.forEach(u => URL.revokeObjectURL(u)); });
}

function mktHTML(i) {
  const d = i.valor_actual - i.valor_anterior, up = d >= 0;
  const dec = i.valor_actual % 1 ? (String(i.valor_actual).split('.')[1] || '').length : 0;
  const nombre = i.nombre.replace('ALQ', 'Alquiler').replace('VTA', 'Venta').replace('C. Madrid', 'Comunidad de Madrid');
  const pct = Math.min(100, Math.abs(d / (i.valor_anterior || 1)) * 100 * 8 + 12);
  return `<li><p class="mkt__n">${esc(nombre)}</p>
    <p class="mkt__v"><span data-count="${i.valor_actual}" data-dec="${dec}">${i.valor_actual.toLocaleString('es-ES', { minimumFractionDigits: dec, maximumFractionDigits: dec })}</span><small>${esc(i.unidad)}</small></p>
    <p class="mkt__d ${up ? 'up' : 'down'}">${up ? 'Sube' : 'Baja'} ${Math.abs(d).toLocaleString('es-ES', { maximumFractionDigits: 3 })} desde la última lectura</p>
    <div class="mkt__bar"><span style="width:${pct.toFixed(0)}%"></span></div></li>`;
}

/* Animaciones de la portada */
function homeFx() {
  const mob = innerWidth < 761;
  // entrada: un único momento al cargar
  gsap.from('.hero__h .ln > span', { yPercent: 110, duration: 1.2, ease: 'expo.out', stagger: .1, delay: .1 });
  gsap.from('.hero__p, .hero__btns', { opacity: 0, y: 20, duration: 1, ease: 'power3.out', stagger: .1, delay: .45 });
  gsap.from('.hero__photo', { opacity: 0, duration: 1.4, ease: 'power2.out', delay: .3 });
  // la ventana se abre hasta ocupar la pantalla
  const tl = gsap.timeline({ scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom bottom', scrub: .7 } });
  tl.fromTo('.hero__photo', { clipPath: mob ? 'inset(66% 4% 3% 4% round 22px)' : 'inset(30% 4% 9% 50% round 28px)' }, { clipPath: 'inset(0% 0% 0% 0% round 0px)', ease: 'power2.inOut', duration: 1 }, 0)
    .fromTo('.hero__photo img', { scale: 1.22 }, { scale: 1, ease: 'none', duration: 1 }, 0)
    .to('.hero__copy', { yPercent: -14, opacity: 0, ease: 'power1.in', duration: .45 }, 0)
    .to('.hero__hint', { opacity: 0, duration: .15 }, 0)
    .fromTo('.hero__cap', { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: .25 }, .75);
  // parallax suave en las fincas
  gsap.utils.toArray('.fcard [data-par]').forEach(im => gsap.fromTo(im, { yPercent: -4 }, { yPercent: 4, ease: 'none', scrollTrigger: { trigger: im.parentElement, scrub: true } }));
  // recorrido de fotos en horizontal (solo pantallas anchas)
  const mm = gsap.matchMedia();
  mm.add('(min-width: 900px)', () => {
    const track = document.querySelector('.tour__track');
    const dist = () => track.scrollWidth - innerWidth;
    gsap.to(track, { x: () => -dist(), ease: 'none', scrollTrigger: { trigger: '.tour', start: 'top top', end: () => '+=' + dist(), pin: true, scrub: .6, invalidateOnRefresh: true, anticipatePin: 1 } });
  });
  cleanup.push(() => mm.revert());
  dayFx();
  studioFx();
  ownerFx(); groupFx();
  // manifiesto que se enciende palabra a palabra
  gsap.to('.manif .w', { opacity: 1, ease: 'none', stagger: .06, scrollTrigger: { trigger: '.manif', start: 'top 80%', end: 'bottom 50%', scrub: true } });
}
/* Animaciones de todas las páginas */
function commonFx() {
  document.querySelectorAll('[data-count]').forEach(el => {
    const v = +el.dataset.count, d = +el.dataset.dec, o = { v: 0 };
    gsap.to(o, { v, duration: 1.6, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%', once: true },
      onUpdate: () => { el.textContent = o.v.toLocaleString('es-ES', { minimumFractionDigits: d, maximumFractionDigits: d }); } });
  });
  gsap.utils.toArray('.mkt__bar span').forEach(b => gsap.from(b, { scaleX: 0, duration: 1.4, ease: 'power3.out', scrollTrigger: { trigger: b, start: 'top 92%', once: true } }));
  gsap.utils.toArray('.pintro__bg img').forEach(im => gsap.to(im, { yPercent: 10, ease: 'none', scrollTrigger: { trigger: im.closest('.pintro'), start: 'top top', end: 'bottom top', scrub: true } }));
  gsap.utils.toArray('.dhero > img').forEach(im => gsap.to(im, { yPercent: 12, scale: 1.05, ease: 'none', scrollTrigger: { trigger: im.parentElement, start: 'top top', end: 'bottom top', scrub: true } }));
}

/* ---------- AVISO: TODAS LAS CASAS DE ALQUILER ESTÁN ALQUILADAS ----------
   Sale solo si no queda ninguna casa de alquiler libre. En cuanto una quede disponible, desaparece solo.
   En la web real, además, manda el interruptor del panel: Settings.mostrar_aviso_alquiler_completo. */
const AVISO_ALQUILER = true; // = Settings.mostrar_aviso_alquiler_completo
const alquilerCompleto = () => !props.some(p => p.type === 'alquiler' && libre(p));
function avisoAlquiler(where) {
  if (!AVISO_ALQUILER || !alquilerCompleto()) return '';
  const id = where === 'home' ? 'aE' : 'aE2';
  return `<section class="${where === 'home' ? 'wrap' : 'sec wrap'}"${where === 'home' ? '' : ' style="padding-top:2rem"'} aria-labelledby="${id}h"><div class="aviso" role="note">
    <span class="aviso__ic" aria-hidden="true"><i data-lucide="key-round"></i></span>
    <div class="aviso__tx">
      <p class="aviso__k"><span class="aviso__dot" aria-hidden="true"></span>Alquileres completos</p>
      <h2 id="${id}h">Ahora mismo tenemos todas las casas alquiladas.</h2>
      <p>No nos queda ninguna libre en Madrid ni en Segovia. Déjanos tu correo y te escribimos en cuanto quede una disponible. Solo para eso.</p>
    </div>
    <form class="aviso__f" data-fake><div class="form-inline">
      <label class="sr" for="${id}">Correo electrónico</label><input class="field" id="${id}" type="email" required placeholder="tu@correo.com" autocomplete="email">
      <label class="sr" for="${id}z">Zona</label><select class="field" id="${id}z" style="flex:0 1 11rem"><option>Madrid o Segovia</option><option>Madrid</option><option>Segovia</option></select>
      <button class="btn btn--grad">Avisadme</button></div></form>
  </div></section>`;
}

/* ---------- VENTA / ALQUILER ---------- */
function listing(type) {
  const venta = type === 'venta';
  const libres = props.filter(p => p.type === type && libre(p)).length;
  const bg = venta ? byId('691c9faa7b505574ec226642') : byId('691c88d5cfe6592ab983f223');
  main.innerHTML = `<section class="pintro">
    <div class="pintro__bg"><img src="${cover(bg, true)}" alt=""></div>${iaTag()}
    <div class="wrap"><h1 class="page-h">${venta ? 'Fincas y casas en venta' : 'Casas y pisos en alquiler'}</h1>
    <p>${venta ? `${libres} ${plural(libres, 'propiedad disponible', 'propiedades disponibles')} en Mallorca y las que ya hemos vendido en Madrid, para que veas cómo construimos.` : (libres ? `${libres} ${plural(libres, 'casa libre', 'casas libres')} ahora mismo en Madrid y Segovia, y las que ya tienen inquilino, para que veas cómo son.` : 'Ahora mismo tenemos todas las casas alquiladas. Puedes ver cómo son y apuntarte para que te avisemos cuando quede una libre.')}</p></div>
  </section>
  <section class="wrap" style="padding-block:3rem 2rem" id="cat"></section>
  ${venta ? '' : avisoAlquiler('list')}`;
  catalog(document.getElementById('cat'), { type });
}

/* ---------- FICHA ---------- */
function detail(id) {
  const p = byId(id);
  if (p && !libre(p)) { listing(p.type); setTimeout(() => offDialog(p), 300); return; }
  if (!p) { main.innerHTML = `<section class="pintro pintro--plain wrap"><h1 class="page-h">No encontramos esta propiedad</h1><p>Puede que la hayamos retirado. <a href="#/">Volver al inicio</a></p></section>`; return; }
  const imgs = isIA(p) ? [cover(p, true), ...(p.images || [])] : (p.images || []);
  const extras = [['pool', 'waves', 'Piscina'], ['garden', 'trees', 'Jardín'], ['garage', 'car', 'Garaje'], ['terrace', 'sun', 'Terraza'], ['elevator', 'arrow-up-down', 'Ascensor']].filter(([k]) => p[k]);
  const paras = t => (t || '').split(/\n+/).filter(Boolean).map(x => `<p>${esc(x)}</p>`).join('');
  const yt = (p.youtube_urls || []).map(u => (u.match(/(?:youtu\.be\/|v=)([\w-]{11})/) || [])[1]).filter(Boolean);
  const v3 = V3D[p.id], ag = agenteDe(p);
  const similares = sorted(props.filter(x => x.id !== p.id && libre(x))).slice(0, 3);
  const msg = encodeURIComponent(`Hola, me interesa ${p.title}.`);
  main.innerHTML = `
  <section class="dhero">
    <img src="${esc(imgs[0])}" alt="${esc(p.title)}" style="view-transition-name:foto">${isIA(p) ? iaTag() : ''}
    <div class="dhero__in wrap">
      <nav class="crumbs" aria-label="Migas"><a href="#/">Inicio</a> / <a href="#/${p.type}">${operacion(p)}</a></nav>
      <h1 class="dhero__h">${esc(p.title)}</h1>
      <p style="margin:0;display:flex;gap:1.2rem;flex-wrap:wrap;align-items:center">${statusTag(p)}<span class="muted">${esc(lugar(p))}${p.province && p.province !== p.city ? ', ' + esc(p.province) : ''}</span></p>
    </div>
  </section>
  <div class="strip" aria-label="Fotos" data-lenis-prevent-horizontal>
    ${imgs.map((u, i) => `<button data-lb="${i}" aria-label="Ver foto ${i + 1} de ${imgs.length}"><img src="${esc(u)}" alt="" loading="lazy"></button>`).join('')}
  </div>
  ${decoOf(p, 0) ? `<section class="deco wrap" aria-labelledby="decoH">
    <div class="deco__head"><h2 class="sub-h" id="decoH">Así podría quedar decorada</h2><p class="muted">Mueve la línea a izquierda o derecha para comparar cada foto real con una decoración virtual hecha con IA. Es una propuesta orientativa.</p></div>
    <div class="deco__stage">${cmpHTML(p.images[0], decoOf(p, 0), p.title)}</div>
    <div class="deco__nav"><button class="icon-btn" data-dk="-1" aria-label="Foto anterior"><i data-lucide="chevron-left"></i></button><span class="deco__n" aria-live="polite">Foto 1 de ${Math.min(DECO[p.id][1], p.images.length)}</span><button class="icon-btn" data-dk="1" aria-label="Foto siguiente"><i data-lucide="chevron-right"></i></button><button class="chip" data-dlb><i data-lucide="maximize-2"></i>Ver a pantalla completa</button></div>
  </section>` : ''}
  <div class="wrap">
    <div class="detail">
      <article>
        <dl class="facts">
          <div><dt>Superficie</dt><dd>${n(p.surface)} m²</dd></div>
          <div><dt>Dormitorios</dt><dd>${p.bedrooms || '–'}</dd></div>
          <div><dt>Baños</dt><dd>${p.bathrooms || '–'}</dd></div>
          ${p.year_built && p.type !== 'venta' ? `<div><dt>Construida en</dt><dd>${p.year_built}</dd></div>` : ''}
          ${p.energy_rating ? `<div><dt>Certificado energético</dt><dd>${esc(p.energy_rating)}</dd></div>` : ''}
        </dl>
        ${extras.length ? `<ul class="extras">${extras.map(([, ic, t]) => `<li><i data-lucide="${ic}"></i>${t}</li>`).join('')}</ul>` : ''}
        ${p.description_en ? `<div class="lang-switch" role="group" aria-label="Idioma de la descripción"><button class="chip" data-lang="es" aria-pressed="true">Español</button><button class="chip" data-lang="en" aria-pressed="false">English</button></div>` : ''}
        <div class="prose prose--clamp" id="desc">${paras(p.description)}</div>
        <button class="chip" id="more">Leer la descripción completa</button>
        ${yt.length ? `<h2 class="sub-h">Vídeos</h2><div class="videos">${yt.map(v => `<button class="yt" data-yt="${v}" aria-label="Reproducir vídeo"><img src="https://i.ytimg.com/vi/${v}/hqdefault.jpg" alt="" loading="lazy"><span><i data-lucide="circle-play"></i></span></button>`).join('')}</div>` : ''}
        ${v3 ? `<h2 class="sub-h">Recorre la casa en 3D</h2>
        <button class="v3d" data-v3d="${p.id}" aria-label="Abrir el visor 3D de ${esc(p.title)}"><img src="${R3D}/${v3.k}-3d.webp" alt="" loading="lazy"><span class="v3d__in"><i data-lucide="box"></i><strong>Abrir el visor 3D</strong><small>Plantas amuebladas a escala, exterior y jardines. Pulsa los iconos de cámara para ver cada estancia y compararla con la foto real.</small></span></button>` : ''}
        ${(p.documents || []).length ? `<h2 class="sub-h">Documentos</h2><div id="docs"></div>` : ''}
        ${p.plano_situacion_url || v3 ? `<h2 class="sub-h">Plano de situación</h2><div class="plano">
          ${v3 ? `<div class="v3dp"><iframe src="visor/biniorella-3d.html?p=${v3.p}&embed=1" title="La parcela de la ${esc(p.title.split(',')[0])} en 3D" loading="lazy"></iframe></div>
          <p class="plano__note">Las parcelas en 3D sobre el relieve real. Pulsa en el modelo o <a href="visor/biniorella-3d.html?p=${v3.p}" target="_blank" rel="noopener">ábrelo en una pestaña nueva</a> para girarlo y medir.</p>` : ''}
          ${p.plano_situacion_url ? `<img src="${esc(p.plano_situacion_url)}" alt="Plano de situación" loading="lazy">` : ''}</div>` : ''}
        <h2 class="sub-h">Ubicación</h2><div class="map map--s" id="dmap"></div>
        ${p.tiene_advertencia && p.texto_advertencia ? `<div class="warn" role="note"><p class="warn__t"><i data-lucide="shield-alert" aria-hidden="true"></i>Prohibido publicitar este inmueble sin autorización</p><p class="warn__x">${esc(p.texto_advertencia)}</p></div>` : ''}
      </article>
      <aside class="aside" aria-label="Contacto sobre esta propiedad">
        <p class="aside__price">${libre(p) ? precio(p) : estado(p)}</p>
        ${libre(p) ? '' : `<div class="off-note">${p.type === 'alquiler' ? 'Apúntate y te avisamos cuando quede libre.' : 'La dejamos publicada para que veas cómo construimos.'}</div>`}
        <div class="agentc">
          <div class="agentc__ring"><video src="${esc(ag.v)}" poster="${esc(ag.f)}" muted playsinline autoplay preload="auto" style="object-position:${esc(ag.pos)}" aria-hidden="true"></video></div>
          <div><span class="muted">Te atiende</span><strong>${esc(ag.n)}</strong><a href="tel:${esc(ag.t.replace(/\s/g, ''))}">${esc(ag.t)}</a><a href="mailto:${esc(ag.e)}">${esc(ag.e)}</a></div>
        </div>
        <div class="stack">
          <a class="btn btn--wa btn--block" href="https://wa.me/${ag.t.replace(/\D/g, '')}?text=${msg}"><i data-lucide="message-circle"></i>Escribir por WhatsApp</a>
          <a class="btn btn--glass btn--block" href="tel:${esc(ag.t.replace(/\s/g, ''))}"><i data-lucide="phone"></i>Llamar a ${esc(ag.n.split(' ')[0])}</a>
        </div>
        ${[FB, FCid].includes(p.id) ? `<p class="aside__guias"><i data-lucide="book-open"></i><span><a data-guia="guia-comprar-finca-mallorca" data-anc="compra" href="${guiaURL('guia-comprar-finca-mallorca', 'compra')}">Cómo se compra y qué impuestos se pagan</a> · <a data-guia="biniorella-preguntas" href="${guiaURL('biniorella-preguntas')}">Preguntas frecuentes</a></span></p>` : ''}
        <form class="form" data-fake>
          <label for="fN">Nombre</label><input class="field" id="fN" required autocomplete="name">
          <label for="fE">Correo electrónico</label><input class="field" id="fE" type="email" required autocomplete="email">
          <label for="fM">Mensaje</label><textarea class="field" id="fM">${libre(p) ? `Me gustaría recibir información sobre ${esc(p.title)}.` : `Avisadme cuando haya una casa parecida a ${esc(p.title)}.`}</textarea>
          <label class="check"><input type="checkbox" required>Acepto la política de privacidad y que uséis mis datos solo para responderme.</label>
          <button class="btn btn--grad">${libre(p) ? 'Pedir información' : 'Avisarme'}</button>
        </form>
      </aside>
    </div>
    ${similares.length ? `<section class="sec" style="padding-top:3rem"><div class="sec__head"><h2 class="h2">También te puede interesar</h2></div><div class="grid">${similares.map(cardHTML).join('')}</div></section>` : ''}
  </div>`;
  const desc = document.getElementById('desc'), more = document.getElementById('more');
  more.addEventListener('click', () => { desc.classList.toggle('prose--clamp'); more.textContent = desc.classList.contains('prose--clamp') ? 'Leer la descripción completa' : 'Leer menos'; FX && ScrollTrigger.refresh(); });
  main.querySelectorAll('[data-lang]').forEach(b => b.addEventListener('click', () => {
    main.querySelectorAll('[data-lang]').forEach(x => x.setAttribute('aria-pressed', x === b));
    desc.innerHTML = paras(b.dataset.lang === 'en' ? p.description_en : p.description);
  }));
  main.querySelectorAll('[data-yt]').forEach((b, i) => b.addEventListener('click', () => cinema(yt, i, p.title)));
  const off = isIA(p) ? 1 : 0, decoLb = i => decoOf(p, i - off);
  main.querySelectorAll('[data-lb]').forEach(b => b.addEventListener('click', () => lightbox(imgs, +b.dataset.lb, p.title, isIA(p), decoLb)));
  const dsec = main.querySelector('.deco');
  if (dsec) {
    const tot = Math.min(DECO[p.id][1], p.images.length), c = dsec.querySelector('.cmp'), [ia, ib] = c.querySelectorAll('img');
    let dj = 0;
    cmpBind(dsec);
    const go = k => { dj = (dj + k + tot) % tot; ia.src = p.images[dj]; ib.src = decoOf(p, dj); dsec.querySelector('.deco__n').textContent = `Foto ${dj + 1} de ${tot}`; };
    dsec.querySelectorAll('[data-dk]').forEach(b => b.addEventListener('click', () => go(+b.dataset.dk)));
    dsec.querySelector('[data-dlb]').addEventListener('click', () => lightbox(imgs, dj + off, p.title, isIA(p), decoLb));
    if ('IntersectionObserver' in window) { const io = new IntersectionObserver(es => { if (es[0].isIntersecting) { cmpHint(c); io.disconnect(); } }, { threshold: .6 }); io.observe(c); }
  }
  makeMap(document.getElementById('dmap'), [p], { orbit: true });
  if ((p.documents || []).length) docsBlock(document.getElementById('docs'), p);
  const agv = main.querySelector('.agentc video'), ring = main.querySelector('.agentc__ring');
  if (agv) {
    const play = () => { agv.currentTime = 0; agv.play().catch(() => {}); };
    // la primera vez se anima al aparecer; luego, cada vez que pasas el ratón (o lo tocas en el móvil) crece y vuelve a empezar
    if ('IntersectionObserver' in window) { agv.pause(); const io = new IntersectionObserver(es => { if (es[0].isIntersecting) { play(); io.disconnect(); } }, { threshold: .6 }); io.observe(agv); cleanup.push(() => io.disconnect()); }
    ring.addEventListener('mouseenter', play);
    ring.addEventListener('click', () => { ring.classList.add('is-big'); play(); });
    agv.addEventListener('ended', () => ring.classList.remove('is-big'));
  }
  document.title = `${p.title} · sebastiangil.com`;
}


/* ---------- Aviso de casa alquilada, vendida o reservada (como en la web publicada) ---------- */
const off = document.getElementById('offDialog');
function offDialog(p) {
  const alq = p.type === 'alquiler';
  const t = { alquilada: 'Casa alquilada', vendida: 'Casa vendida', reservada: 'Casa reservada' }[p.status] || estado(p);
  off.querySelector('.off__body').innerHTML = `
    <img class="off__img" src="${esc(cover(p))}" alt="">
    <div class="off__in">
      <span class="status status--${p.status}">${estado(p)}</span>
      <h2>${t}</h2>
      <p><strong>${esc(p.title)}</strong>, ${esc(lugar(p))}. ${alq ? 'Ahora mismo está ocupada. Déjanos tu correo y te avisamos en cuanto quede libre esta casa o una parecida.' : 'Ya no está disponible. La dejamos publicada para que veas cómo construimos.'}</p>
      ${alq ? `<form class="form" data-fake data-aviso>
        <label for="oE">Correo electrónico</label><input class="field" id="oE" type="email" required autocomplete="email" placeholder="tu@correo.com">
        <label class="check"><input type="checkbox" required>Acepto que uséis mi correo solo para avisarme.</label>
        <button class="btn btn--grad">Avisarme cuando quede libre</button></form>`
      : `<div class="btns"><a class="btn btn--grad" href="#/propiedad/${FCid}">Ver las fincas en venta</a></div>`}
      <p class="off__share"><a href="${WA}?text=${encodeURIComponent('Hola, me interesa ' + p.title + '.')}"><i data-lucide="message-circle"></i>Preguntar por WhatsApp</a></p>
    </div>`;
  icons(); off.showModal();
}
off.querySelector('.off__close').onclick = () => off.close();
off.addEventListener('click', e => { if (e.target === off || e.target.closest('a[href^="#/"]')) off.close(); });


/* ---------- Documentación técnica: solo para usuarios registrados (cada descarga queda anotada) ---------- */
const DOC_AVISO = [
  'La descarga de la documentación técnica del inmueble (planos, cédulas, licencias u otros documentos) está reservada exclusivamente a usuarios previamente registrados.',
  'La información facilitada tiene carácter meramente informativo y solo podrá utilizarse en el marco de un interés legítimo relacionado con el estudio o posible adquisición del inmueble.',
  'Queda expresamente prohibida su reproducción, distribución, cesión a terceros, alteración o utilización con fines ilícitos o no autorizados.',
  'El uso indebido de la documentación podrá dar lugar a la exigencia de responsabilidades legales, incluidas acciones civiles y, en su caso, penales.',
  'La descarga de cualquier archivo implica la aceptación expresa del presente aviso.',
];
const registrado = () => sessionStorage.getItem('sg-reg') === '1';
function docsBlock(el, p) {
  const docName = d => { const n = d.name.split(' / ')[0].replace(/^Descargar\s+/i, ''); return esc(n.charAt(0).toUpperCase() + n.slice(1)); };
  if (registrado()) {
    el.innerHTML = `<div class="docs-gate docs-gate--ok"><p class="docs-gate__h"><i data-lucide="badge-check"></i>Sesión iniciada. Cada descarga queda registrada.</p>
      <ul class="docs-list">${p.documents.map(d => `<li><a href="${esc(d.url)}" data-dl><i data-lucide="file-down"></i>${docName(d)}</a></li>`).join('')}</ul></div>`;
  } else {
    el.innerHTML = `<div class="docs-gate"><p class="docs-gate__h"><i data-lucide="lock"></i>Documentos disponibles tras registro:</p>
      <ul class="docs-list docs-list--off">${p.documents.map(d => `<li><i data-lucide="file-lock-2"></i>${docName(d)}</li>`).join('')}</ul>
      <details class="docs-legal"><summary>Aviso legal sobre la documentación</summary>${DOC_AVISO.map(x => `<p>${x}</p>`).join('')}</details>
      <button class="btn btn--grad" data-reg>Iniciar sesión o registrarse para descargar</button></div>`;
    el.querySelector('[data-reg]').addEventListener('click', () => regDialog(() => docsBlock(el, p)));
  }
  icons();
}
function regDialog(done) {
  off.querySelector('.off__body').innerHTML = `<div class="off__in">
      <h2>Regístrate para descargar</h2>
      <p>Así sabemos quién consulta la documentación de cada finca. En la web real entras con Google o con tu correo, como en el resto de la web.</p>
      <form class="form" id="regForm">
        <div class="two"><div><label for="rN">Nombre y apellidos</label><input class="field" id="rN" required autocomplete="name"></div><div><label for="rT">Teléfono</label><input class="field" id="rT" type="tel" required autocomplete="tel"></div></div>
        <label for="rE">Correo electrónico</label><input class="field" id="rE" type="email" required autocomplete="email">
        <label class="check"><input type="checkbox" required>He leído y acepto el aviso legal sobre la documentación y la política de privacidad.</label>
        <button class="btn btn--grad">Crear cuenta y descargar</button>
        <p class="muted" style="font-size:.85rem;margin:0">Prototipo: no se envía nada.</p>
      </form></div>`;
  off.querySelector('#regForm').addEventListener('submit', e => { e.preventDefault(); sessionStorage.setItem('sg-reg', '1'); off.close(); done(); });
  icons(); off.showModal();
}

/* ---------- Visores 3D: se abren en una pestaña nueva, a pantalla completa ---------- */
document.addEventListener('click', e => {
  const a = e.target.closest('[data-v3d]'); if (!a) return;
  window.open(V3D[a.dataset.v3d].plantas, '_blank', 'noopener');
});

/* ---------- Modo cine para los vídeos: grande, fondo oscurecido y paso de uno a otro ---------- */
const cine = document.getElementById('cinema');
let cineState = { list: [], i: 0, t: '' };
function cineShow() {
  const { list, i, t } = cineState;
  cine.querySelector('.cine__frame').innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${list[i]}?autoplay=1&rel=0&modestbranding=1&playsinline=1" title="${esc(t)}: vídeo ${i + 1} de ${list.length}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`;
  cine.querySelector('.cine__t').textContent = list.length > 1 ? `${t} · vídeo ${i + 1} de ${list.length}` : t;
  cine.querySelectorAll('.cine__thumbs button').forEach((b, k) => b.setAttribute('aria-current', k === i));
  cine.classList.toggle('cine--one', list.length < 2);
}
function cinema(list, i, t) {
  cineState = { list, i, t };
  cine.querySelector('.cine__thumbs').innerHTML = list.length > 1 ? list.map((v, k) => `<button data-k="${k}" aria-label="Vídeo ${k + 1}"><img src="https://i.ytimg.com/vi/${v}/mqdefault.jpg" alt=""></button>`).join('') : '';
  cine.querySelectorAll('.cine__thumbs button').forEach(b => b.onclick = () => { cineState.i = +b.dataset.k; cineShow(); });
  cineShow(); cine.showModal();
}
const cineGo = d => { if (cineState.list.length < 2) return; cineState.i = (cineState.i + d + cineState.list.length) % cineState.list.length; cineShow(); };
cine.querySelector('.cine__prev').onclick = () => cineGo(-1);
cine.querySelector('.cine__next').onclick = () => cineGo(1);
cine.querySelector('.cine__close').onclick = () => cine.close();
cine.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') cineGo(-1); if (e.key === 'ArrowRight') cineGo(1); });
cine.addEventListener('click', e => { if (e.target === cine) cine.close(); });
cine.addEventListener('close', () => { cine.querySelector('.cine__frame').innerHTML = ''; });

/* Visor de fotos con teclado */
const lb = document.getElementById('lightbox');
let lbState = { list: [], i: 0, t: '', ia: false, deco: null };
function lbShow() {
  const fig = lb.querySelector('figure'), im = fig.querySelector(':scope > img'), u = lbState.list[lbState.i], d = lbState.deco ? lbState.deco(lbState.i) : '';
  fig.querySelector('.cmp')?.remove();
  im.src = u; im.style.display = d ? 'none' : '';
  if (d) { im.insertAdjacentHTML('afterend', cmpHTML(u, d, lbState.t)); cmpBind(fig); icons(); cmpHint(fig.querySelector('.cmp')); }
  lb.querySelector('figcaption').textContent = `${lbState.t}. Foto ${lbState.i + 1} de ${lbState.list.length}.${lbState.ia && lbState.i === 0 ? ' Imagen retocada con IA.' : ''}${d ? ' Mueve la línea para ver la decoración virtual con IA.' : ''}`;
}
function lightbox(list, i, t, ia, deco = null) { lbState = { list, i, t, ia, deco }; lbShow(); lb.showModal(); }
lb.querySelector('.lb-prev').onclick = () => { lbState.i = (lbState.i - 1 + lbState.list.length) % lbState.list.length; lbShow(); };
lb.querySelector('.lb-next').onclick = () => { lbState.i = (lbState.i + 1) % lbState.list.length; lbShow(); };
lb.querySelector('.lb-close').onclick = () => lb.close();
lb.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') lb.querySelector('.lb-prev').click(); if (e.key === 'ArrowRight') lb.querySelector('.lb-next').click(); });
lb.addEventListener('click', e => { if (e.target === lb) lb.close(); });
/* Deslizar con el dedo para pasar de foto */
let lbX = null;
lb.addEventListener('touchstart', e => { lbX = e.target.closest('.cmp') ? null : e.touches[0].clientX; }, { passive: true });
lb.addEventListener('touchend', e => { if (lbX === null) return; const dx = e.changedTouches[0].clientX - lbX; lbX = null; if (Math.abs(dx) > 45) lb.querySelector(dx < 0 ? '.lb-next' : '.lb-prev').click(); }, { passive: true });

/* ---------- HERRAMIENTAS ---------- */
function tools() {
  const t = [
    ['Análisis de rentabilidad', 'Pones el precio, el alquiler y los gastos, y te dice lo que de verdad te queda. Calcula el ITP de cada comunidad, la fiscalidad como persona física o como sociedad, y proyecta diez años con VAN, TIR y probabilidad de que no compense.', true],
    ['¿Está caro o barato?', 'Compara el precio de venta de una vivienda con lo que podría rentar en alquiler y te dice si es buena oportunidad.', false],
    ['Estudio de viabilidad', 'Analiza una promoción completa, desde la compra del suelo hasta la venta de las viviendas.', true],
    ['Renting o compra', 'Lo que cuesta de verdad un coche comprado o en renting, a tu nombre o al de tu empresa, con todos los impuestos.', true],
    ['Dashboard inmobiliario', 'Precios por ciudad, evolución del alquiler, rentabilidades y noticias del sector, actualizado cada quince días.', false, 'https://dashboard.sebastiangil.app/'],
    ['Mapa de precios', 'El portal estadístico del Notariado, con precios reales de compraventa.', false],
    ['zonapH', 'Para propietarios de piscina: apuntas las mediciones del agua y te dice qué producto añadir y cuánto.', true],
  ];
  main.innerHTML = `<section class="pintro pintro--plain wrap"><h1 class="page-h">Herramientas</h1><p>Las calculadoras que usamos nosotros para decidir. Algunas piden registrarse para guardar tus cálculos.</p></section>
  <section class="wrap" style="padding-bottom:6rem"><ul class="tools">${t.map(([h, d, reg, url]) => `<li><h3>${h}</h3><p>${d}${reg ? '<small>Necesita registro gratuito.</small>' : ''}</p><a class="btn btn--glass" href="${url || LIVE + '/Herramientas'}">Abrir</a></li>`).join('')}</ul></section>
  <section class="wrap mkt-wrap"><div class="mkt-head"><h2 class="h2">El mercado, hoy</h2></div><ul class="mkt">${ind.map(mktHTML).join('')}</ul></section>`;
}

/* ---------- NOSOTROS (texto de «Nuestra Misión», MisionContent del panel) ---------- */
function about() {
  main.innerHTML = `<section class="pintro">
    <div class="pintro__bg"><img src="${cover(byId('691c7faca7cc73217d11afcb'), true)}" alt=""></div>${iaTag()}
    <div class="wrap"><h1 class="page-h">Calidad con origen familiar, de la tierra a tu hogar.</h1>
    <p>Sebastián &amp; Gil Trading no es solo una empresa: somos una promotora familiar que empezó en 1998 con su primera promoción en Palma de Mallorca. Desde entonces nuestra misión es la misma: crear hogares excepcionales que duren, con la máxima calidad y transparencia.</p></div></section>

  <section class="sec wrap">
    <div class="story">
      <div><h2 class="h2">Quiénes somos</h2></div>
      <div class="prose">
        <p>Con más de dos décadas en el sector, hemos pasado de ser un promotor local a tener una presencia consolidada. Hemos llevado nuestro compromiso con la calidad a Palma de Mallorca, Madrid y Segovia, y también fuera de España: en Panamá desarrollamos proyectos de vivienda social con un impacto directo en la comunidad.</p>
        <p>Construimos chalets de lujo y vivienda social con el mismo cuidado. Y seguimos siendo una familia: nuestra arquitecta, Eva Sebastián Gil, diseña cada casa desde su estudio, <a href="${ARQ}">Sebastián Gil Arquitectos</a>.</p>
      </div>
    </div>
    <dl class="figs" style="margin-top:clamp(2.5rem,5vw,4rem)">
      <div><dt>primera promoción, en Palma</dt><dd>1998</dd></div>
      <div><dt>años de experiencia</dt><dd>+25</dd></div>
      <div><dt>zonas: Mallorca, Madrid, Segovia</dt><dd>3</dd></div>
      <div><dt>vivienda social en Panamá</dt><dd>Panamá</dd></div>
    </dl>
  </section>

  <section class="sec wrap" style="padding-top:0">
    <p class="manif">${words('Nuestra fortaleza es controlar todo el proceso. No subcontratamos los pasos críticos: los hacemos nosotros, del suelo a la llave.')}</p>
    <ol class="steps steps--full">
      <li><strong>Compra del suelo</strong><p>Seleccionamos con cuidado las ubicaciones con más potencial y valor a largo plazo, para que tu casa se asiente sobre cimientos firmes y en un entorno privilegiado.</p></li>
      <li><strong>Diseño</strong><p>Trabajamos codo a codo con nuestra arquitecta, pilar de la familia, en diseños que además de bonitos aprovechan al máximo la funcionalidad, la luz natural y la eficiencia energética. Cada casa está pensada para vivirla.</p></li>
      <li><strong>Construcción</strong><p>Supervisamos la obra de principio a fin, con materiales de primera calidad y estándares de construcción rigurosos. Ese control estricto es lo que nos permite dar una garantía de calidad sin comparación.</p></li>
      <li><strong>Entrega y gestión</strong><p>En venta o en alquiler, entregamos tu casa con el mismo cuidado. Nuestro compromiso sigue después de la obra, con una relación directa y de confianza contigo.</p></li>
    </ol>
  </section>

  <section class="sec wrap" style="padding-top:0">
    <div class="sec__head"><div><h2 class="h2">Experiencia global, trato personal</h2>
      <p class="lead">Controlar todo el ciclo, trabajar en varias regiones y hacer desde chalets de lujo hasta vivienda social nos permite ofrecerte tres cosas.</p></div></div>
    <ul class="feats feats--3">
      <li><i data-lucide="scan-search"></i><strong>Trazabilidad y calidad</strong><p>Sabemos de dónde viene cada material y quién ha hecho cada parte de la obra. Así aseguramos la calidad final.</p></li>
      <li><i data-lucide="zap"></i><strong>Eficiencia</strong><p>Como empresa familiar, reducimos intermediarios y burocracia: procesos más ágiles y una relación calidad-precio excelente.</p></li>
      <li><i data-lucide="heart-handshake"></i><strong>Compromiso social</strong><p>La vivienda social en Panamá demuestra que la calidad y la eficiencia sirven a proyectos de cualquier escala, siempre para mejorar la vida de las personas.</p></li>
    </ul>
    <p class="closing">Construimos más que casas: construimos el futuro de tu familia, con la solidez de una trayectoria que empezó en 1998.</p>
  </section>

  ${studioHTML()}

  <section class="sec wrap"><div class="group"><div><h2 class="h2">Las sociedades del grupo</h2><p class="lead">Cada actividad en su sociedad: venta, alquiler residencial, comercial e industrial, promoción y arquitectura.</p></div>
    ${groupList(marcas)}</div></section>`;
  return () => { gsap.to('.manif .w', { opacity: 1, ease: 'none', stagger: .06, scrollTrigger: { trigger: '.manif', start: 'top 80%', end: 'bottom 50%', scrub: true } }); studioFx(); groupFx(); };
}

/* ---------- CONTACTO ---------- */
function contact() {
  main.innerHTML = `<section class="pintro pintro--plain wrap"><h1 class="page-h">Hablemos</h1><p>Respondemos de lunes a viernes, de 9:00 a 14:00. Por WhatsApp suele ser lo más rápido.</p></section>
  <section class="wrap"><div class="contact">
    <div><dl>
      <dt>Teléfono y WhatsApp</dt><dd><a href="tel:+34629234269">+34 629 234 269</a></dd>
      <dt>Correo</dt><dd><a href="mailto:${esc(cfg.email)}">${esc(cfg.email)}</a></dd>
      <dt>Oficina</dt><dd>${esc(cfg.address)}</dd>
      <dt>Horario</dt><dd>Lunes a viernes, de 9:00 a 14:00</dd></dl>
      <p style="margin-top:1.8rem"><a class="btn btn--wa" href="${WA}"><i data-lucide="message-circle"></i>Escribir por WhatsApp</a></p></div>
    <form class="form aside" style="position:static" data-fake>
      <div class="two"><div><label for="cN">Nombre</label><input class="field" id="cN" required autocomplete="name"></div><div><label for="cE">Correo electrónico</label><input class="field" id="cE" type="email" required autocomplete="email"></div></div>
      <div class="two"><div><label for="cT">Teléfono</label><input class="field" id="cT" type="tel" autocomplete="tel"></div><div><label for="cA">Sobre qué</label><select class="field" id="cA"><option>Quiero comprar</option><option>Busco alquiler</option><option>Tengo una casa para vender o alquilar</option><option>Otra cosa</option></select></div></div>
      <label for="cM">Mensaje</label><textarea class="field" id="cM" required></textarea>
      <label class="check"><input type="checkbox" required>Acepto la política de privacidad y que uséis mis datos solo para responderme.</label>
      <button class="btn btn--grad">Enviar mensaje</button>
    </form></div></section>`;
  const asunto = sessionStorage.getItem('sg-asunto');
  if (asunto) { document.getElementById('cA').value = asunto; sessionStorage.removeItem('sg-asunto'); }
}

/* ---------- INQUILINOS ---------- */
function tenants() {
  main.innerHTML = `<section class="pintro pintro--plain wrap"><h1 class="page-h">Si ya vives en una de nuestras casas</h1>
    <p>Todo lo del alquiler va por Rentila: contrato, recibos, avisos de averías y mensajes. Así queda todo por escrito y podemos responder antes.</p></section>
  <section class="wrap" style="padding-bottom:6rem">
    <ol class="steps" style="grid-template-columns:repeat(auto-fit,minmax(15rem,1fr));margin-top:0">
      <li><strong>Entra en Rentila</strong><p>Con el usuario y la contraseña que te enviamos al firmar.</p></li>
      <li><strong>Consulta tus papeles</strong><p>En tu espacio de inquilino tienes el contrato, los recibos y tu historial de pagos.</p></li>
      <li><strong>Avisa de una avería</strong><p>Abre una incidencia desde la app. Nos llega al momento y puedes seguir cómo va.</p></li>
    </ol>
    <p class="btns" style="margin-top:2.4rem"><a class="btn btn--grad" href="https://www.rentila.com">Entrar en Rentila</a><a class="btn btn--glass" href="${WA}">Tengo una urgencia</a></p></section>`;
}

/* ---------- Pie ---------- */
const fmt = (n, d = 3) => n.toLocaleString('es-ES', { maximumFractionDigits: d, useGrouping: 'always' });
document.getElementById('ticker').innerHTML = ind.map(i => {
  const d = +(i.valor_actual - i.valor_anterior).toFixed(3), up = d >= 0;
  const label = i.nombre.replace('ALQ', 'Alquiler').replace('VTA', 'Venta').replace('C. Madrid', 'Madrid');
  const delta = `${up ? '+' : '−'}${fmt(Math.abs(d))} ${i.unidad === '%' ? 'puntos' : i.unidad}`;
  return `<li><span class="tk__l">${esc(label)}</span><b class="tk__v">${fmt(i.valor_actual)}<small>${esc(i.unidad)}</small></b><span class="tk__d ${up ? 'up' : 'down'}"><span aria-label="${up ? 'sube' : 'baja'}">${up ? '▲' : '▼'}</span><span class="tk__dn"> ${delta}</span></span><span class="tk__f">${esc(i.fecha_actual)}</span></li>`;
}).join('');
const foot = document.getElementById('foot'), mark = foot.querySelector('.foot__mark');
foot.addEventListener('pointermove', e => { const r = mark.getBoundingClientRect(); mark.style.setProperty('--mx', (e.clientX - r.left) + 'px'); mark.style.setProperty('--my', (e.clientY - r.top) + 'px'); });

/* ---------- Formularios de prueba ---------- */
document.addEventListener('submit', e => {
  const f = e.target.closest('[data-fake]'); if (!f) return;
  e.preventDefault();
  const btn = f.querySelector('button:last-of-type') || f.querySelector('button');
  const done = /Avis/.test(btn.textContent) ? 'Apuntado. Te escribiremos cuando quede una casa libre.' : 'Mensaje listo. En la web real se envía y te respondemos por correo.';
  f.querySelector('.ok')?.remove();
  f.insertAdjacentHTML('beforeend', `<p class="ok" role="status">${done}</p>`);
});

/* ---------- Cabecera ---------- */
const top = document.getElementById('top');
// la cabecera va en claro u oscuro según lo que tenga debajo (en la versión Día)
const darkTop = () => !!(main.firstElementChild && main.firstElementChild.matches('.hero, .dhero, .pintro:not(.pintro--plain)'));
const onScroll = () => { top.classList.toggle('is-scrolled', scrollY > 8); top.classList.toggle('on-dark', darkTop()); };
addEventListener('scroll', onScroll, { passive: true });
const mb = document.querySelector('.menu-btn');
mb.addEventListener('click', () => { const d = document.getElementById('drawer'); d.hidden = !d.hidden; mb.setAttribute('aria-expanded', !d.hidden); });

/* ---------- Asistente (maqueta con los datos de la web) ---------- */
const askBtn = document.getElementById('askBtn'), asst = document.getElementById('assistant'), log = document.getElementById('askLog');
const toggleAsk = open => { asst.hidden = !open; askBtn.setAttribute('aria-expanded', open); if (open) document.getElementById('askInput').focus(); };
askBtn.onclick = () => toggleAsk(asst.hidden);
document.getElementById('askClose').onclick = () => toggleAsk(false);
addEventListener('keydown', e => { if (e.key === 'Escape' && !asst.hidden) toggleAsk(false); });
const link = p => `<a href="#/propiedad/${p.id}">${esc(p.title)}</a>`;
function answer(q) {
  q = q.toLowerCase();
  if (/piscina/.test(q)) { const l = props.filter(p => p.pool); return l.length ? `Tienen piscina: ${l.map(link).join(', ')}.` : 'Ahora mismo ninguna casa publicada tiene piscina.'; }
  if (/alquil|alquiler|renta/.test(q)) { const l = props.filter(p => p.type === 'alquiler' && libre(p)); return l.length ? `Libres en alquiler: ${l.map(link).join(', ')}.` : 'Ahora mismo todas las casas de alquiler están ocupadas. En la página de <a href="#/alquiler">alquiler</a> puedes apuntarte para que te avisemos.'; }
  if (/venta|comprar|precio/.test(q)) { const l = props.filter(p => p.type === 'venta' && libre(p)); return `En venta: ${l.map(link).join(' y ')}. El precio se da a consultar; escríbenos por <a href="${WA}">WhatsApp</a>.`; }
  if (/horario|hora|abr/.test(q)) return 'Atendemos de lunes a viernes, de 9:00 a 14:00.';
  for (const z of ['madrid', 'segovia', 'mallorca']) if (q.includes(z)) { const l = props.filter(p => zona(p).toLowerCase() === z); return `En ${z[0].toUpperCase() + z.slice(1)}: ${l.map(p => `${link(p)} (${estado(p).toLowerCase()})`).join(', ')}.`; }
  return `No tengo ese dato. Te lo contesta Alberto por <a href="${WA}">WhatsApp</a>.`;
}
function ask(q) {
  if (!q.trim()) return;
  log.insertAdjacentHTML('beforeend', `<p class="bubble bubble--me">${esc(q)}</p>`);
  const orb = asst.querySelector('.orb'); orb.classList.add('is-thinking');
  const b = document.createElement('p'); b.className = 'bubble bubble--bot'; b.textContent = '…'; log.append(b); log.scrollTop = log.scrollHeight;
  const html = answer(q);
  setTimeout(() => {
    const tmp = document.createElement('div'); tmp.innerHTML = html; const plain = tmp.textContent; let i = 0;
    const tick = () => { i += 3; b.textContent = plain.slice(0, i); log.scrollTop = log.scrollHeight; if (i < plain.length && !reduced) requestAnimationFrame(tick); else { b.innerHTML = html; orb.classList.remove('is-thinking'); } };
    tick();
  }, reduced ? 0 : 450);
}
document.getElementById('askForm').addEventListener('submit', e => { e.preventDefault(); const i = document.getElementById('askInput'); ask(i.value); i.value = ''; });
log.addEventListener('click', e => { const c = e.target.closest('[data-q]'); if (c) ask(c.dataset.q); });

/* ---------- Paper Shaders: el cielo de la hora azul ---------- */
let shaderLib;
async function mountShaders() {
  const els = document.querySelectorAll('[data-shader]:not([data-mounted])');
  if (!els.length) return;
  try {
    shaderLib ||= await import('https://esm.sh/@paper-design/shaders@0.0.84');
    const { ShaderMount, meshGradientFragmentShader, getShaderColorFromString, ShaderFitOptions } = shaderLib;
    els.forEach(el => {
      if (!el.isConnected) return;
      el.dataset.mounted = 1;
      const sky = el.dataset.shader === 'sky';
      const colors = (sky ? ['#04253F', '#057CC0', '#3B82F6', '#8B5CF6', '#D946EF', '#04253F'] : ['#0B4F7C', '#057CC0', '#3B82F6', '#8B5CF6', '#D946EF']).map(getShaderColorFromString);
      const m = new ShaderMount(el, meshGradientFragmentShader, {
        u_colors: colors, u_colorsCount: colors.length, u_distortion: sky ? .7 : .9, u_swirl: sky ? .35 : .2, u_grainMixer: 0, u_grainOverlay: sky ? 0 : .05,
        u_fit: ShaderFitOptions.cover, u_scale: sky ? 1.4 : 1, u_rotation: 0, u_originX: .5, u_originY: .5, u_offsetX: 0, u_offsetY: sky ? .25 : 0, u_worldWidth: 0, u_worldHeight: 0,
      }, undefined, reduced ? 0 : (sky ? .12 : .2));
      cleanup.push(() => m.dispose && m.dispose());
    });
  } catch (err) { console.warn('Shader no disponible, se queda el degradado CSS', err); }
}

// Idioma: la web publicada detecta el del navegador (ES, EN, FR, DE). En el prototipo solo se refleja en el selector.
const langSel = document.querySelector('.lang select');
const navLang = (navigator.language || 'es').slice(0, 2).toUpperCase();
if ([...langSel.options].some(o => o.text === navLang)) langSel.value = navLang;
render();
onScroll();

/* ---------- colores de día o de noche: por defecto según la hora (ver index.html); el visitante lo cambia en la cabecera ---------- */
(() => {
  const sws = document.querySelectorAll('.tema-sw'), meta = document.querySelector('meta[name="theme-color"]');
  const set = (t, save) => {
    const dia = t === 'dia';
    document.documentElement.classList.toggle('tema-dia', dia);
    sws.forEach(sw => sw.setAttribute('aria-checked', dia));
    meta && meta.setAttribute('content', dia ? '#F6F1E8' : '#04253F');
    if (save) try { sessionStorage.setItem('sg-tema', t); } catch (e) {} // la elección dura la visita; la siguiente vuelve a ir con la hora
  };
  set(document.documentElement.classList.contains('tema-dia') ? 'dia' : 'noche');
  sws.forEach(sw => sw.addEventListener('click', () => {
    document.documentElement.classList.add('tema-cambio');
    set(document.documentElement.classList.contains('tema-dia') ? 'noche' : 'dia', true);
    setTimeout(() => document.documentElement.classList.remove('tema-cambio'), 450);
  }));
})();
/* ---------- AVISO DE LA FINCA BINIORELLA
   Como en la web publicada (panel → Configuración → «Popup de la Finca Biniorella» y su retardo, hoy 10 s),
   pero sale solo cuando el visitante lleva ese tiempo sin tocar nada, una vez por visita,
   y nunca dentro de las fichas de las fincas ni con otra ventana abierta. ---------- */
const BINI = { activo: true, segundos: 10 }; // en la web real: Settings.mostrar_banner_biniorella y Settings.biniorella_popup_delay_seconds
(() => {
  const dlg = document.getElementById('bini'); if (!dlg || !BINI.activo) return;
  // Cuenta el tiempo sin tocar la web con un reloj que mira cada segundo (en el móvil los temporizadores se congelan
  // y la barra del navegador lanza «scroll» al esconderse). Solo cuentan como uso los gestos de verdad.
  let last = Date.now(), lastY = scrollY;
  const blocked = () => sessionStorage.getItem('sg-bini') || document.querySelector('dialog[open]') || [FB, FCid].some(id => location.hash.includes(id)) || document.activeElement?.matches('input, textarea') || !document.getElementById('drawer').hidden;
  const arm = () => { last = Date.now(); };
  setInterval(() => { if (!document.hidden && Date.now() - last >= BINI.segundos * 1000 && !sessionStorage.getItem('sg-bini')) show(); }, 1000);
  const show = () => {
    if (blocked()) return;
    sessionStorage.setItem('sg-bini', '1');
    dlg.showModal(); icons();
    if (!reduced) {
      gsap.fromTo(dlg.querySelector('.bini__box'), { opacity: 0, y: 40, scale: .96 }, { opacity: 1, y: 0, scale: 1, duration: .6, ease: 'power3.out' });
      gsap.fromTo(dlg.querySelector('.bini__ph img'), { scale: 1.12 }, { scale: 1, duration: 2.4, ease: 'power2.out' });
      gsap.from(dlg.querySelectorAll('.bini__tx > *'), { opacity: 0, y: 14, stagger: .08, duration: .5, delay: .25, ease: 'power2.out' });
    }
  };
  const close = () => dlg.close();
  dlg.querySelector('.bini__x').onclick = close;
  dlg.addEventListener('click', e => { if (e.target === dlg) close(); });
  dlg.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setTimeout(close, 50)));
  ['pointerdown', 'keydown', 'wheel', 'touchstart'].forEach(ev => addEventListener(ev, arm, { passive: true }));
  addEventListener('pointermove', e => { if (e.pointerType === 'mouse') arm(); }, { passive: true });
  addEventListener('scroll', () => { if (Math.abs(scrollY - lastY) > 80) { lastY = scrollY; arm(); } }, { passive: true }); // ignora los saltos de la barra del móvil
  addEventListener('hashchange', arm);
  addEventListener('visibilitychange', () => { if (!document.hidden) arm(); });
})();

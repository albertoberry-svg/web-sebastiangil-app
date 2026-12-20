# Portada: la raíz `/` pasa a ser la web nueva

Decisión de Alberto (20-12-2026): la portada de sebastiangil.app deja de redirigir a la landing de Biniorella y pasa a ser la web nueva. La landing no se borra: sigue publicada en `/biniorella.html` (y `-en`, `-de`) y se llega a ella desde el popup de la web y desde sus enlaces.

## Qué hay que hacer
1. **Quita la redirección de `/` a `/biniorella.html`.** La raíz `/` debe responder 200 y mostrar la misma portada que hoy está en `/Home`, también para los buscadores (Googlebot, Bingbot, GPTBot, ClaudeBot, PerplexityBot). Sin 301 ni 302, y sin redirección por JavaScript.
2. **`/Home` redirige a `/`** (301), para que no haya dos portadas.
3. **Cambia `/Home` por `/` en todo lo que apunta a la portada:** el logo y «Inicio» de la web, la etiqueta canonical, las alternativas hreflang (es, en, de, fr, x-default, con `/?lang=en`, `/?lang=de` y `/?lang=fr`), `og:url`, los datos estructurados (WebSite, Organization, RealEstateAgent, FAQPage) y el sitemap. En el sitemap, la portada es `https://sebastiangil.app/` con sus cuatro idiomas y desaparece `/Home`. Importante: la raíz tiene que estar en el sitemap, porque si no los buscadores reciben la versión genérica.
4. **El título y la descripción de la portada no cambian** («sebastiangil.com · Promotora familiar en Madrid, Mallorca y Segovia»).
5. **Popup de la finca Biniorella: no lo toques.** Sigue saliendo tras el retardo del panel (hoy 10 s) sin actividad, una vez por visita, nunca en las fichas de las fincas ni con otra ventana abierta. Sus dos enlaces («Descubrir la finca» y la foto) abren `https://sebastiangil.app/biniorella.html` en pestaña nueva. Compruébalo: tiene que salir también en `/`.
6. **No toques** `/biniorella`, `/biniorella.html`, `/biniorella-en.html`, `/biniorella-de.html`, las guías, las fichas ni los formularios.
7. **`/llms.txt`:** sustitúyelo por `seo/llms.txt` del repositorio (solo cambia el enlace de «Inicio», que ahora es la raíz).

## Después
No publiques. Dime qué has cambiado y prueba en la vista previa: `/` devuelve 200 con la web nueva, `/Home` lleva a `/`, `/biniorella.html` sigue como está y el popup sale en `/`.

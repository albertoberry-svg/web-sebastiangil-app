# Instrucciones para Base44: web nueva de sebastiangil.app (19-12-2026)

Repositorio público: `albertoberry-svg/web-sebastiangil-app`, rama `main`.
Base fija de los archivos pesados (fotos y vídeos), servida por jsDelivr:
`https://cdn.jsdelivr.net/gh/albertoberry-svg/web-sebastiangil-app@65035e2fbd2b7223ce0c732a4c14c5db23ff5460/prototipo/`
(por ejemplo `.../prototipo/img/mallorca-finca-c-ia.jpg` o `.../prototipo/estudio/v1_1600.mp4`). No las subas a Base44: enlázalas así.

## 0. Lo que NO se toca (obligatorio)
- El panel de control (`/AdminDashboard` y todas las páginas `Admin*`), sus tablas y sus permisos (salvo lo del apartado 4).
- (Cambiado el 20-12-2026: la raíz `/` ya no redirige a la landing, ver `seo/INSTRUCCIONES-PORTADA.md`.) Las direcciones `/biniorella` y `/biniorella.html`.
- Los visores ya publicados: `/biniorella-3d.html`, `/biniorella-plantas-b.html`, `/biniorella-plantas-c.html`.
- Las URL de las fichas: `/PropertyDetail?id=…` (sobre todo `691c9faa7b505574ec226642`, Biniorella I, y `691cb724880d3d1f4a75732f`, Biniorella II). Si por algo tuvieran que cambiar, la antigua redirige a la nueva.
- Los formularios: siguen creando registros en `Consulta` y en `SolicitudAlquiler`, con el aviso por correo de hoy.
- El aviso de cookies con Modo de consentimiento v2, Google Ads `AW-1038334780` (y sus conversiones) y Microsoft Clarity, que solo se cargan con consentimiento.
- El contador de visitas (`https://asg-view-core.base44.app/api/contador.js`, `data-sitio="sebastiangil.app"`).
- El asistente IA: sigue respondiendo desde el servidor con las propiedades y con las «Fuentes IA» activas.
- La detección de idioma: la web detecta el idioma del navegador y traduce TODA la web (ES, EN, FR, DE), con el desplegable en la cabecera.
- No ocultes páginas ni pongas `noindex` en ninguna página pública.

## 1. Diseño: rehacer las páginas públicas con el prototipo
El prototipo está en `prototipo/` (`index.html`, `styles.css`, `dia.css`, `app.js`, `legal.js`). Es una maqueta: `data.js` es una copia fija de los datos y NO se usa en la web real. Rehaz con ese diseño (mismos textos, colores, tipos, animaciones y comportamiento) estas páginas, leyendo SIEMPRE de las tablas de Base44:

| Prototipo (`#/…`) | Página de Base44 | Datos |
|---|---|---|
| `#/` | `/Home` | Property, Settings, Marca, IndicadorMercado |
| `#/venta` | `/Venta` | Property (venta) |
| `#/alquiler` | `/Alquiler` | Property (alquiler), Settings |
| `#/propiedad/<id>` | `/PropertyDetail?id=<id>` | Property, AgenteInmobiliario |
| `#/herramientas` | `/Herramientas` | Herramienta |
| `#/nosotros` | `/Mision` (y `/About` igual o redirigida) | MisionContent |
| `#/contacto` | `/Contacto` | Settings, Consulta |
| `#/inquilinos` | `/Rentila` | RentilaContent |
| `#/legal`, `#/privacidad`, `#/cookies` | `/aviso-legal`, `/privacidad`, `/cookies` (y `/condiciones` con el mismo estilo) | textos de hoy |

Puntos clave (detalle en `prototipo/LEEME.md` y en el código):
- **Logo e «Inicio» llevan a `/Home`**, (cambiado el 20-12-2026: ahora la portada es `/` y `/Home` redirige a ella; ver `seo/INSTRUCCIONES-PORTADA.md`).
- **Tipo**: Geist (Google Fonts) en toda la web. Iconos Lucide (`lucide-react`).
- **Dos versiones de color con interruptor sol/luna** en la cabecera (solo iconos; en el móvil, dentro del menú). Noche = `styles.css`; Día = `dia.css`. Por defecto según la hora del navegador del visitante: Día entre la salida y la puesta del sol (tabla `SOL` de `index.html`, horas de Madrid por mes), Noche el resto. Si el visitante lo cambia, se respeta durante la visita (sessionStorage). `?tema=dia` / `?tema=noche` lo fuerza.
- **Animaciones**: GSAP + ScrollTrigger (paquete `gsap`), degradado vivo con `@paper-design/shaders-react`, transición de foto de la lista a la ficha (View Transitions API). Respeta «reducir movimiento».
- **Mapa**: MapLibre GL (`maplibre-gl`) con teselas de OpenFreeMap (sin clave), paleta neón del prototipo, vista desde arriba sin inclinar ni girar. Si no carga, Leaflet. Puntos: amarillo con onda = disponible; blanco = alquilada o vendida. El mapa y los «similares» solo enlazan casas libres.
- **Portadas retocadas con IA**: el mapa `IA` de `app.js` asigna a cada propiedad su portada en `prototipo/img/` (2400 px y `-s` 1200 px). Siempre con la etiqueta «Imagen retocada con IA». Si una propiedad nueva no tiene portada en ese mapa, se usa su primera foto de Base44.
- **Portada (`/Home`)**: centrada en las fincas Biniorella (hero, cifras, tarjetas de Biniorella I y II, recorrido de 8 fotos `img/tour-finca-*-ia.jpg`, «De la mañana a la noche» con `img/dia-0..3.jpg`, el estudio con el vuelo de dron de `prototipo/estudio/` ligado al scroll, formulario de información o visita → `Consulta`), y debajo lo ya construido, el aviso de alquiler, el banner de propietarios y el grupo (tabla Marca).
- **Casas alquiladas, vendidas o reservadas**: no abren la ficha; sale el aviso del prototipo («Casa alquilada» / «Casa vendida», WhatsApp, y en alquiler el formulario «Avisarme cuando quede libre» → `SolicitudAlquiler`). También si se entra por enlace directo, respetando «URL accesible» del panel.
- **Fichas**: foto a pantalla completa, tira de fotos, datos, descripción en el idioma elegido (campos de 4 idiomas), vídeos en «modo cine», mapa, caja de contacto fija, agente con su vídeo circular (AgenteInmobiliario y `agente_id`), compartir. **Sin años de construcción en las fincas en venta.** En Biniorella I y II: «Recorre la casa en 3D» abre `/biniorella-plantas-b.html` o `/biniorella-plantas-c.html` en pestaña nueva; en «Plano de situación», la parcela en 3D en directo (`/biniorella-3d.html?p=B|C&embed=1`) por `srcDoc`, como hace hoy la web, y al pulsarla se abre a pantalla completa en otra pestaña.
- **Banner de propietarios** «¿Tienes una casa para vender o alquilar?»: tres preguntas, nombre y teléfono, crea una `Consulta` con asunto «Propietario: …»; también WhatsApp con el mensaje ya escrito.
- **Aviso de alquileres completos**: solo si no queda ninguna casa de alquiler libre Y el interruptor `Settings.mostrar_aviso_alquiler_completo` está encendido. Textos del prototipo.
- **Popup de Biniorella**: el de hoy con el estilo nuevo; sale tras el retardo del panel SIN actividad, una vez por visita, nunca en las fichas de las fincas ni con otra ventana abierta.
- **Interruptores del panel**: la web obedece todos (Destacadas, Venta, Alquiler, Calculadora, tema del asistente, popup y su retardo, etiqueta de alquiler completo, cursor, widget «EN VIVO», ticker de mercado, páginas visibles de Misión y Rentila, redes del pie).
- **Accesos a las guías** (sección 3): debajo de las tarjetas de las fincas en `/Home`, en el pie y en las fichas de Biniorella I y II, en el idioma de la cabecera (EN y FR → `-en`, DE → `-de`), como en `app.js` (`guiaURL`).
- **Favicon** de la web nueva: el azul actual `https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/691b5ea6d5aceb17e6810187/16653aeb8_ICONOFLATREDONDOTRANS.png`.
- Probado en el prototipo en ordenador (1024), tablet (768) y móvil (375) sin desbordes: mantenlo.

## 2. Landing de Biniorella
Sustituye `biniorella.html`, `biniorella-en.html` y `biniorella-de.html` por los de `landing/`, copiándolos tal cual. El único cambio es una línea nueva en el pie con dos enlaces (a `/Home` y a la guía en su idioma) y sus traducciones. No cambies nada más de la landing.

## 3. Guías (páginas estáticas en la raíz)
Copia tal cual, sin modificar, los 24 HTML y `guias.css` de `guias/` en la raíz del sitio, igual que `biniorella.html` (por ejemplo `/guias.html`, `/guia-comprar-finca-mallorca-en.html`, `/mercado-mallorca-de.html`, `/guias.css`). Las notas de mercado leen sus cifras de jsDelivr: no las cambies.

## 4. Seguridad de documentos y Fuentes IA (obligatorio)
1. **Documentos de las propiedades.** Hoy `Property.documents` guarda el enlace público de cada archivo y la API lo devuelve a cualquiera. Cámbialo así:
   - Sube de nuevo cada documento como **archivo privado** (`UploadPrivateFile`). En `Property.documents` deja solo el nombre y la referencia privada, nunca un enlace público.
   - Crea una función de servidor `obtenerDocumento(property_id, indice)` que compruebe que el usuario ha iniciado sesión, registre la descarga en `DocumentDownload` (lo que hoy hace `registrarDescarga`) y devuelva un enlace firmado que caduque en 5 minutos (`CreateFileSignedUrl`).
   - En la ficha, el botón de cada documento llama a esa función. Sin sesión se ve la lista de nombres y el aviso legal para registrarse, como hoy.
   - En el panel, al subir un documento a una propiedad, se usa `UploadPrivateFile`.
   - Si Base44 permite borrar los archivos públicos antiguos de esos documentos, bórralos. Si no, dímelo.
2. **Fuentes IA.** La tabla `Fuente` solo la leen y escriben los administradores. Sus PDF pasan también a archivos privados. El asistente las sigue usando desde el servidor: comprueba que sigue respondiendo con ellas.
3. **SpamBloqueado.** Solo administradores.
4. **No cambies** los permisos de `Property` (salvo el punto 1), `Settings`, `AgenteInmobiliario`, `Marca`, `MisionContent`, `RentilaContent`, `IndicadorMercado` ni `Herramienta`, ni los de `Consulta`, `SolicitudAlquiler`, `DocumentDownload`, `AnalyticsEvent` y `User`.

## 5. SEO y GEO (obligatorio)
- **Contenido legible sin JavaScript** para buscadores y asistentes de IA: si Base44 tiene prerenderizado o SSR para bots, actívalo en `/Home`, `/Venta`, `/Alquiler`, `/PropertyDetail`, `/Mision`, `/Contacto`. Cada ficha debe servir en el HTML inicial su título, descripción, datos, fotos (con `alt`) y estado.
- **Un solo `<h1>` por página**, con el texto del prototipo. Título y meta descripción propios por página:
  - `/Home`: «sebastiangil.com · Promotora familiar en Madrid, Mallorca y Segovia».
  - Fichas: «<título de la propiedad> · sebastiangil.com», y la descripción, las primeras frases de la propiedad en el idioma elegido.
  - `/Venta`: «Fincas y casas en venta · sebastiangil.com»; `/Alquiler`: «Casas y pisos en alquiler en Madrid y Segovia · sebastiangil.com».
- **Canonical** en cada página pública (las fichas, con su `?id=`), y Open Graph/Twitter con la foto de portada.
- **Datos estructurados (JSON-LD)**:
  - `/Home` y `/Contacto`: `RealEstateAgent` + `Organization` con nombre «sebastiangil.com», teléfono, correo, dirección y horario de Settings, logo y `sameAs` con las redes del panel.
  - Fichas: `RealEstateListing` con nombre, descripción, fotos, dirección a nivel de ciudad, superficie, dormitorios y baños; `offers` solo si el precio es público (si es «a consultar», sin precio); y `BreadcrumbList`.
  - `/Venta` y `/Alquiler`: `ItemList` de las fichas.
- **Textos alternativos** en todas las imágenes; las retocadas con IA lo dicen en el `alt`.
- **sitemap.xml**: añade `https://sebastiangil.app/Home` y las 24 guías (lista en `seo/sitemap-urls-nuevas.txt`), sin quitar nada de lo que tiene hoy. Las páginas `Admin*` siguen fuera (robots.txt igual).
- **llms.txt**: sustituye el automático por el contenido de `seo/llms.txt`, tal cual.
- Mantén `hreflang` y `lang` correctos en las páginas estáticas (ya los llevan) y `<html lang>` según el idioma elegido en la app.

## 6. Textos legales
Aplica en Aviso legal, Privacidad y Cookies los cambios de `legal/cambios-legales.md`, en los 4 idiomas, y pon como fecha de actualización la de hoy. Fuera de esos cambios, los textos legales no se tocan.

## 7. Al terminar
Publica y confírmame que funcionan: `/Home`, `/Venta`, `/Alquiler`, `/PropertyDetail?id=691cb724880d3d1f4a75732f`, `/PropertyDetail?id=691c9faa7b505574ec226642`, `/guias.html`, `/mercado-mallorca.html`, la raíz `/` (ahora muestra la web nueva, sin redirección), los formularios y el panel. Dime también qué no hayas podido hacer.

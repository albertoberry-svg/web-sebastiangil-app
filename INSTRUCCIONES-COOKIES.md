# Aviso de cookies «Liquid glass» (20-12-2026)

**Qué es:** un cambio SOLO de aspecto del aviso de cookies que ya existe (`[data-cookie-banner]`). No se toca la lógica
del consentimiento (Consent Mode v2, Google Ads AW-1038334780, Clarity), ni los textos, ni el orden de los botones.

**Qué hacer en Base44 (sin crear páginas ni componentes nuevos):**
1. Añadir el contenido de `prototipo/cookies-banner.css` al final de la hoja de estilos global de la app (la que ya carga en todas las páginas, p. ej. `index.css`).
2. Cargar UNA vez, al inicio de la app, el script `prototipo/cookies-fx.js` (por ejemplo con un `useEffect` en el Layout que lo añada con `<script>`, o en `index.html` con `defer`). Es JavaScript normal, ~30 líneas, que solo escribe variables CSS sobre el aviso. Si no se puede cargar un script, se publica solo el CSS y se avisa.
3. No editar el componente del aviso ni sus botones: el CSS actúa sobre sus atributos y clases actuales.
4. No cambiar ningún texto del aviso ni de la vista «Configurar».

**Cómo se ve (diseño elegido por Alberto el 20-12-2026: «Centrado» + «Liquid glass» con lente y entrada animada):**
- Tarjeta centrada de cristal translúcido (brillos, bordes luminosos) con el sol (día) o la luna (noche) grandes como emblema.
- La página de detrás NO se oscurece ni se desenfoca; solo el interior de la tarjeta lleva un desenfoque suave para que el texto se lea. El aviso sigue bloqueando los clics hasta elegir.
- Sigue el modo de la web: noche (cristal azulado, luna ámbar) y día (cristal blanco cálido, sol dorado), con la misma clase `.tema-dia` de `<html>`.
- Refracción real del fondo en el borde del cristal, SOLO en Chrome/Edge (se activa con un `@supports` que excluye Safari y Firefox; ahí queda el cristal sin lente). Se hace con un filtro SVG incrustado en el propio CSS, sin tocar el código de la página.
- Entrada animada una sola vez (rebote suave, brillo que recorre la tarjeta, luna/sol que giran); se desactiva con «reducir movimiento».
- Movimiento con el ratón (solo ordenador): la tarjeta se inclina un poco hacia el cursor con un brillo que lo sigue, y los botones se llenan de color desde el punto por donde entra el cursor. Esto NECESITA un script pequeño (`prototipo/cookies-fx.js`, ~30 líneas): solo escribe variables CSS (`--mx`, `--my`, `--tx`, `--ty`, `--gl`, `--bx`, `--by`) y no toca el componente ni el consentimiento. Se carga una vez, al inicio de la app. Sin el script, quedan las animaciones de hover que no dependen del cursor. Se desactiva con «reducir movimiento» y en pantallas táctiles.
- La galleta 🍪 se sustituye por la luna/sol dibujados con CSS.
- «Aceptar todas» y «Rechazar» tienen el MISMO tamaño y peso visual; «Configurar» queda como enlace. Botones uno bajo otro.
- La vista «Configurar» tiene el mismo diseño; en móvil se desplaza dentro de la tarjeta.
- Probado sobre la web real en noche, día, móvil de 390 px, las dos vistas y los 4 idiomas (ES, EN, DE, FR).

**Comprobar tras publicar (borrando `cookieConsentV2` del almacenamiento local):** aviso en noche y en día, vista Configurar, móvil de 390 px, que Aceptar / Rechazar / Guardar siguen guardando la elección y que Clarity y Ads se cargan solo tras aceptar.

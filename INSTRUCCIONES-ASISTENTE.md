# Cuadro del asistente · «Liquid glass» (cambio SOLO de aspecto)

Mismo material que el aviso de cookies ya publicado: cristal translúcido, refracción real del fondo (solo Chrome/Edge; Safari y Firefox ven el cristal normal), entrada con rebote y brillo que recorre el cristal, burbujas de cristal, sugerencias que se llenan de color desde donde entra el ratón, campo de escribir hundido y botón «Pregunta» de la esquina a juego. De noche es cristal azul; de día, cristal claro con texto oscuro.

## Qué hacer en Base44
1. Añade al FINAL de la hoja de estilos global (`src/index.css`, donde ya está el aviso de cookies) el contenido de `prototipo/asistente-glass.css`. No borres lo del aviso de cookies.
2. Sustituye el contenido de `src/lib/cookiesFx.js` por el de `prototipo/cookies-fx.js` (misma carga que ya existe en `src/main.jsx`; no añadas otra). La versión nueva sigue el ratón también sobre el asistente y mantiene exactamente lo del aviso de cookies.
3. No toques el componente del asistente, sus textos, el servidor, las «Fuentes IA» ni el aviso de cookies.

## Después de publicar, comprobar
- Se abre y se cierra con «Pregunta» y con la X; la tecla Esc sigue cerrándolo.
- Enviar una pregunta de prueba: aparece la respuesta y las sugerencias siguen funcionando.
- De día y de noche, en escritorio y en móvil: se lee todo, nada se sale del cuadro.

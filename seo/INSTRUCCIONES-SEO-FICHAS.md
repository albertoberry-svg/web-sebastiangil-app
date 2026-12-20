# SEO de las fichas (PropertyDetail)

Esto cambia solo lo que reciben los buscadores y las IA en las fichas `/PropertyDetail?id=…`. Lo que ve una persona en pantalla no cambia.

## 1. Descripción de la ficha (meta description, og:description y twitter:description)

- **Biniorella I** (`691c9faa7b505574ec226642`) y **Biniorella II** (`691cb724880d3d1f4a75732f`): usa el texto de `seo/fichas-seo.json` para cada idioma (`es`, `en`, `de`, `fr`), según el `?lang=` de la página. Sin `?lang=`, usa `es`.
- **Resto de fichas**: no cortes la descripción larga. Genera una frase a partir de los datos de la propiedad:
  - Venta: «<título>, en venta en <city>: <surface> m², <bedrooms> dormitorios, <bathrooms> baños.»
  - Alquiler: «<título>, en alquiler en <city>: <surface> m², <bedrooms> dormitorios, <bathrooms> baños.»
  - Usa el mismo patrón en inglés, alemán y francés. Si falta un dato, quita ese trozo. No pongas el precio ni el año de construcción.
- Pon el mismo texto en `<meta name="description">`, `og:description` y `twitter:description`. Ahora las fichas no tienen `og:description`, y por eso WhatsApp enseña la vista previa sin texto.
- El texto debe ir en una sola línea, sin saltos de línea y sin cortar palabras.

## 2. Datos estructurados (`RealEstateListing`)

En el JSON-LD `RealEstateListing` de cada ficha:

- `description`: el mismo texto del punto 1.
- Añade `about` como `SingleFamilyResidence` (o `Apartment` si es un piso) con estos campos:
  - `floorSize`: `{"@type":"QuantitativeValue","value":<surface>,"unitCode":"MTK"}`.
  - `numberOfBedrooms`: `<bedrooms>`.
  - `numberOfBathroomsTotal`: `<bathrooms>`.
  - `numberOfRooms`: `<bedrooms>`.
  - `amenityFeature`: una lista de `LocationFeatureSpecification` (`name` y `"value": true`), con las que sean `true`: Piscina, Jardín, Garaje, Terraza y Ascensor.
  - `address`: `{"@type":"PostalAddress","addressLocality":<city>,"addressRegion":<province>,"addressCountry":"ES"}`. En Biniorella I y II, `addressLocality` debe ser «Camp de Mar, Andratx».
- **No pongas** la calle, las coordenadas (`geo`), el precio (`offers`), si es «a consultar», ni `yearBuilt`.
- Mantén lo que ya hay: `name`, `url`, `image`, `inLanguage` y el `BreadcrumbList`.

## 3. llms.txt

Sustituye `/llms.txt` por `seo/llms.txt`. Solo cambia esto: las líneas de las dos fichas llevan ahora sus datos, y hay una nota sobre la decoración virtual con IA.

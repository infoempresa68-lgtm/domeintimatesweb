# DOME INTIMATES — tienda web (versión corregida)

Sitio estático (HTML + CSS + JS), sin servidor. Se publica en Vercel, Netlify o cualquier hosting con HTTPS.

## Qué contiene
- `index.html` — tienda completa (catálogo, filtros, SALE, favoritos, carrito, cupón, checkout).
- `config.js` — **único archivo que tenés que completar** (ver abajo).
- `assets/css/styles.css` — estilos (antes se descargaban de un CDN; ahora van incluidos).
- `assets/js/lucide-dome.min.js` — íconos propios (solo los usados).
- `assets/` — fotos de productos, portada y atelier.

## Configuración (config.js)
| Dato | Qué pasa si queda vacío |
|---|---|
| `WHATSAPP_NUMBER` (solo dígitos, con código de país) | El pedido se envía por email si hay `EMAIL`; si no, se ofrece "Copiar mi pedido". |
| `EMAIL` | Igual que arriba. |
| `BANK` (alias, CBU, titular, banco, CUIT) | Se muestra "Los datos para transferir te los enviamos al confirmar tu pedido". No se muestran datos falsos. |
| `SITE_URL` (con https, sin "/" final) | No se generan canonical ni og:image. Completalo con el dominio definitivo. |

Revisá también, dentro de `index.html`, los precios, el stock, los costos de envío (Moto CABA $6.500, Correo $8.900 / $11.200 — son los valores que ya tenía el código) y el mínimo de envío gratis ($200.000).

## Publicar
1. Subí la carpeta completa a Vercel (o arrastrala a Netlify).
2. Completá `config.js` antes de recibir pedidos.

## IMPORTANTE: qué NO existe todavía
Esta versión **no tiene servidor ni base de datos**. Por eso:
- Los pedidos no quedan guardados en ningún lado: se arman en el navegador y se envían por WhatsApp/email.
- No hay panel administrativo, ni carga de comprobantes, ni estados de pedido, ni stock sincronizado.
- El número de pedido es único por probabilidad (fecha + código al azar), pero no se registra centralmente.
Para tenerlo hay que construir un backend (por ejemplo funciones de Vercel + base PostgreSQL externa + almacenamiento de archivos para comprobantes). SQLite o carpetas locales no sirven en Vercel porque no son persistentes.

## Qué se corrigió en esta versión
- Id duplicado `checkoutShipping`: al calcular el envío se borraban las opciones del selector.
- Filas duplicadas y mal anidadas en el resumen del carrito (ids repetidos).
- Marcadores internos visibles al público ("A CONFIRMAR", número de WhatsApp falso, aviso "Falta configurar el WhatsApp").
- Número de pedido que dependía de un contador local (se repetía entre dispositivos).
- El carrito y el cupón DOME10 ahora se conservan al recargar (el carrito se revalida contra el catálogo).
- Se quitaron dependencias externas inseguras: Tailwind por CDN y Lucide `@latest`.
- Ícono de Instagram (ya no existe en Lucide) reemplazado por SVG propio.
- Agregados: meta descripción, favicon, datos estructurados de producto, botones para copiar alias/CBU, franja animada de frases y aparición suave al hacer scroll (respetan `prefers-reduced-motion`).

## Imágenes (última actualización)
- Los cuadros de categorías y el lookbook ahora llevan foto (tomadas de tus propias imágenes de producto).
- Nueva galería **DOME Moments** (recortes de la foto editorial de portada + fotos de producto), con zoom suave al pasar el mouse.
- Las 6 fotos de "Dentro del Atelier" tenían pegadas franjas verdes y fragmentos de texto: se recortaron.
- Fotos extra por producto: subí las imágenes a `assets/` y listalas en `config.js` → `EXTRA_IMAGES: { 1: ["assets/mi-foto-a.jpg"] }`. Se ven al pasar el mouse sobre la tarjeta y como miniaturas en la vista rápida.
- El carrito se abre solo cada vez que se agrega un producto (desde la tarjeta o desde la vista rápida).

## Pendiente / a revisar
- Fotos: los productos miden ~310×310 px y las del atelier ~180×132 px. Se verán borrosas en pantallas grandes; conviene reemplazarlas por versiones de al menos 1200 px de lado, con el mismo nombre.
- Instagram del pie de página apunta a `#` hasta que tengas la URL.
- Políticas comerciales (cambios, devoluciones, arrepentimiento) y datos fiscales: no están definidos en el sitio.

/* ============================================================
   config.js — Datos editables de DOME INTIMATES.
   Si un dato queda vacío, el sitio NO muestra valores falsos:
   - sin WhatsApp ni email → el pedido se puede copiar para enviarlo por otro medio
   - sin alias/CBU → se avisa que los datos de transferencia se envían al confirmar el pedido
   ============================================================ */
window.DOME_CONFIG = {
  SITE_URL: "",              // Dominio definitivo con https, sin "/" final. Ej: "https://www.tudominio.com"
  WHATSAPP_NUMBER: "5491130280412",       // Solo dígitos con código de país. Ej: 5491122334455
  EMAIL: "",
  // Fotos extra por producto (se ven al pasar el mouse y en la vista rápida). Subí las fotos a /assets y listalas así:
  // EXTRA_IMAGES: { 1: ["assets/producto-01-detalle.jpg", "assets/producto-01-espalda.jpg"], 11: ["assets/producto-11-b.jpg"] },
  EXTRA_IMAGES: {},
  BANK: { alias: "", cbu: "", titular: "", banco: "", cuit: "" }
};

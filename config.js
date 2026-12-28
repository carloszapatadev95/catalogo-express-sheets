/**
 * ============================================================
 * CONFIGURACIÓN DEL CLIENTE
 * ============================================================
 * Edita SOLO este archivo cuando prepares la tienda para un
 * nuevo cliente. No hace falta tocar index.html.
 *
 * Para publicar el catálogo en Google Sheets:
 *   Archivo > Compartir > Publicar en la web > elegir la hoja >
 *   formato CSV > Publicar > copiar el enlace y pegarlo en
 *   SHEET_CSV_URL.
 */
window.CONFIG = {
  // 1) Nombre del negocio (aparece en la cabecera y en el mensaje de pedido).
  nombre: 'Bodega La Esquina',

  // 2) WhatsApp en formato internacional, SIN "+" ni espacios.
  //    Ejemplo Venezuela: 58 + número => 584121234567
  whatsapp: '584245791021',

  // 3) Tasa BCV de respaldo (Bs por 1 USD).
  //    Déjala en 0 para usar SIEMPRE la tasa BCV real:
  //    1) API pública en vivo  2) columna "tasa" del CSV.
  //    Solo pon un número si quieres fijar una tasa manualmente.
  tasaPorDefecto: 0,

  // 4) Color principal del catálogo (header, botones, chips y precios).
  //    Usa 'azul', 'verde' o un hex como '#7c3aed'. Si el cliente no pide
  //    nada, déjalo en 'azul' para no mezclar colores en la interfaz.
  tema: 'azul',

  // 5) Datos para Pago Móvil (se copian al pulsar "Copiar Pago Móvil").
  pagoMovil: {
    banco: 'BNC (0191)',   // Ej.: Banesco (0134), Mercantil (0105)
    telefono: '0424-5791021',  // Teléfono asociado a la cuenta
    ci: 'V-15.041.888'         // CI/RIF del titular
  },

  // 6) Enlace CSV publicado desde Google Sheets.
  //    Si está vacío, con placeholder o falla, la app usa
  //    automáticamente "./ejemplo-catalogo.csv" para la demo.
  SHEET_CSV_URL: 'https://docs.google.com/spreadsheets/d/e/2PACX-1vRsMwmTRRt2fmsiTrHq2ZuNk5LNFIBxw9Lhps9U1Fok15qxeNSenjcPEtsHoXw3wF88w0ExLFb-erxX/pub?gid=73233884&single=true&output=csv',

  // 7) Límite de productos publicados desde el Google Sheet.
  //    Pon el número de tu plan (ej. 20). La app cuenta los productos del
  //    CSV y nunca publica más de este número. Usa 0 para sin límite.
  limiteProductos: 25,

  // 8) Contacto adicional (opcional, aparece en el PDF y el footer).
  //    Déjalos vacíos si el cliente no los tiene.
  instagram: '',       // ej. '@bodegalaesquina'
  direccion: '',       // ej. 'Av. Principal, La Esquina'
  metodosPago: ''      // ej. 'Efectivo · Zelle · Pago Móvil' (string o array)
};

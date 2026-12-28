# Catálogo Express (WhatsApp + Pago Móvil)

Micro-aplicación web **estática** (un solo archivo `index.html`) para pequeños comercios en Venezuela que venden por WhatsApp y cobran por Pago Móvil.

- ✅ Sin backend ni base de datos
- ✅ Sin dependencias de build (solo HTML + Tailwind CDN + JS puro)
- ✅ Mobile-first (pensada para celulares) con diseño responsive: ancho completo en escritorio (`max-w-7xl` en `lg`).
- ✅ Los productos se leen desde una hoja de Google Sheets publicada como CSV

## Archivos del proyecto

- `index.html` — La aplicación (esto es lo que se despliega).
- `ejemplo-catalogo.csv` — Catálogo de ejemplo con las columnas soportadas.
- `config.js` — Archivo de configuración del cliente (se carga antes de `index.html`).
- `README.md` — Esta guía.

## 1) Columnas soportadas en el CSV

| Columna | Obligatorio | Uso |
|---|---|---|
| `nombre` | Sí | Nombre del producto (máximo ~40 caracteres). Aparece en la tarjeta y en el mensaje de WhatsApp. |
| `precio` | Sí | Precio en USD (número). Se aceptan `1.20`, `1,20` o `$1.20`. |
| `categoria` | No (usa "General" si falta) | Filtrado visual. Se muestra como etiqueta en la tarjeta (`Café`, `Alimentos`, `Bebidas`, `Limpieza`). |
| `imagen` | No | URL de imagen del producto. Si falla o está vacía, se muestra un placeholder SVG. |
| `activo` | No (por defecto muestra) | Usa `NO` para ocultar un producto. Cualquier otro valor (o vacío) lo muestra. |
| `tasa` | No (usa fallback) | Tasa BCV (Bs por 1 USD) para este producto. Se muestra en USD y Bs. |
| `presentacion` | No | Medida/empaque (`500g`, `1kg`, `1L`, `Paquete x6`). Aparece como pill en la tarjeta y en el mensaje de pedido. |
| `marca` | No | Marca del producto. Se muestra como texto discreto en la tarjeta y en el mensaje de pedido. |
| `sku` / `codigo` | No | Código del producto. Habilita el agregado directo por enlace (`?add=SKU`). |
| `envio` | No | `SI` muestra el badge "Envío gratuito" en la tarjeta (web y PDF). |
| `garantia` | No | Días de garantía (`30` → sello "Garantía 30 días" en ámbar). |
| `specs` | No | Especificaciones en viñetas, separadas por `\|`. Si falta, se usan compatibilidad/marca/presentación. |
| `agotado` | No | `SI` muestra la etiqueta "AGOTADO" y deshabilita el botón "Agregar". |

> **Ejemplo de fila:** `Café molido,4.75,Café,https://..,SI,940.00,500g`

> **Nota:** `marca`, `presentacion`, `sku`, `envio`, `garantia`, `specs` y `agotado` son soportadas pero opcionales. Si no vienen en el CSV, la app funciona igual.

## 2) Publicar el catálogo en Google Sheets

1. En Google Sheets: **Archivo → Compartir → Publicar en la web**.
2. En "Enlace", elige la **hoja** correcta y el formato **Valores separados por comas (.csv)**.
3. Pulsa **Publicar** y copia el enlace.
4. Pega el enlace en `config.js` > `SHEET_CSV_URL`.

Ejemplo de enlace publicado:
```
https://docs.google.com/spreadsheets/d/e/2PACX-1v.../pub?gid=0&single=true&output=csv
```

> Importante: la hoja debe estar publicada (no basta con "cualquiera con el enlace puede ver"). La app agrega un parámetro `t=...` para evitar caché.

## 3) Configuración del cliente

### El bloque CONFIG está en `config.js`

```js
window.CONFIG = {
  nombre: 'Bodega La Esquina',
  whatsapp: '584121234567',           // SIN + ni espacios
  tasaPorDefecto: 36.50,              // 0 = usar tasa BCV real; >0 = tasa manual
  pagoMovil: {
    banco: 'Banesco (0134)',
    telefono: '0412-1234567',
    ci: 'V-12.345.678'
  },
  SHEET_CSV_URL: 'https://docs.google.com/spreadsheets/d/e/.../pub?output=csv',
  limiteProductos: 20                // tope de productos publicados; 0 = sin límite
};
```

### Límite de productos publicados

`limiteProductos` es el número máximo de productos que se publican desde el Google Sheet. Pon ahí el número que corresponda a tu plan; usa `0` para no limitar.

- `contarProductos(items)` cuenta los productos válidos leídos del CSV.
- `puedePublicar(cantidad, limite)` comprueba si esa cantidad supera el límite.
- `limitarProductos(items, limite)` devuelve como máximo `limite` productos, sin modificar la lista original.
- Se aplica en `loadData()`, después de `sanitizeProducts()` y antes de renderizar. Si la hoja tiene más productos, se publican solo los primeros y aparece un aviso ámbar con el total del sheet y el límite.
- ⚠️ La app es estática y solo **lee** el CSV: puede contar y recortar lo que muestra, pero **no puede impedir** que editen el Google Sheet ni que se agreguen filas allí. Para bloquear la hoja haría falta un Google Apps Script (`onEdit`/`onChange`) o un backend que controle las escrituras.

### Tasa BCV (prioridad)

1. **Manual** (`tasaPorDefecto > 0`) → se usa directamente.
2. **Auto** → API pública (`ve.dolarapi.com` o `pydolarve.org`, timeout 3 s).
3. **Cache local** (`localStorage`) → guardada cuando la tasa proviene de Auto o Sheet.
4. **Sheet** → columna `tasa` del CSV (toma la primera válida).
5. **Sin tasa** → indica "Sin tasa BCV".

> En la cabecera se muestra: `BCV: Bs XX,XX (Fuente: Auto/Sheet/Última guardada/Manual)`.

### Para un nuevo cliente

1. Edita `config.js` con sus datos (nombre, WhatsApp, Pago Móvil, enlace CSV y `limiteProductos`).
2. Sube su propio CSV a Google Sheets y publícalo.
3. Opcional: cambia el favicon/título.

## 4) Probar en local

```bash
python3 -m http.server 8000  # Opción A (Python)
# ó
npx serve .                    # Opción B (Node)
```

Luego abre: `http://localhost:8000`

## 5) Desplegar gratis

### GitHub Pages
1. Crea o usa un repo en GitHub.
2. Sube `index.html`, `config.js` y los archivos necesarios.
3. En **Settings → Pages → Source**, elige `main` / `/ (root)`.
4. URL: `https://tu-usuario.github.io/tu-repo/`

### Cloudflare Pages
1. Sube el proyecto a GitHub.
2. En Cloudflare Dashboard: **Workers & Pages → Create → Pages**.
3. Sin build command, directorio de salida `/`.
4. URL: `https://tu-proyecto.pages.dev`

## 6) Características clave

- **Límite de publicación**: `limiteProductos` en `config.js` controla cuántos productos del sheet se publican.
- **Buscador** por nombre, marca o presentación (ej. escribe `1kg`, `500g`, `Café`).
- **Categorías** filtrables (`Todos`, `Café`, `Alimentos`, `Bebidas`, `Limpieza`).
- **Tarjetas estilo retail**: imagen grande, precio protagonista en USD con sello `BCV`, equivalente en Bs, especificaciones en viñetas y badges opcionales (Envío gratuito, Garantía, AGOTADO).
- **Carrito** persistente: ítems, subtotales USD/Bs, barra compacta contraída y botón flotante para enviar por WhatsApp.
- **Copiar Pago Móvil**: muestra Banco, Teléfono y CI/RIF con aviso.
- **Envío por WhatsApp**: mensaje limpio con producto, cantidad, subtotales, tasa usada y aviso de adjuntar capture.
- **`?add=SKU`**: agrega un producto al carrito por enlace (busca por SKU, id o nombre) y limpia la URL.
- **PDF de 2 páginas**: botón "Descargar catálogo" genera un catálogo A4 imprimible con tarjetas horizontales, imagen grande, precio USD BCV, enlaces de WhatsApp y de carrito por producto, CTA global y datos de Pago Móvil.
- **Color configurable**: `tema` en `config.js` (`'azul'`, `'verde'` o un hex) unifica botones, chips, precios y WhatsApp. Contacto opcional: `instagram`, `direccion`, `metodosPago`.

## 7) Footer

El footer ocupa ancho completo y muestra:
- Nombre de la tienda dinámico.
- "Pedidos por WhatsApp · Pago Móvil".
- Precios en USD y Bs.
- Enlace "Escríbeme" para consultas (`wa.me/584245791021`).

---

> Hecho para ser simple, rápido y fácil de mantener.
# Catálogo Express (WhatsApp + Pago Móvil)

Micro-aplicación web **estática** (un solo archivo `index.html`) para pequeños comercios en Venezuela que venden por WhatsApp y cobran por Pago Móvil.

- ✅ Sin backend ni base de datos
- ✅ Sin dependencias de build (solo HTML + Tailwind CDN + JS puro)
- ✅ Mobile-first (pensada para celulares)
- ✅ Los productos se leen desde una hoja de Google Sheets publicada como CSV

## Archivos del proyecto

- `index.html` — La aplicación (esto es lo que se despliega).
- `ejemplo-catalogo.csv` — Ejemplo de catálogo con la estructura esperada.
- `README.md` — Esta guía.

## 1) Preparar el catálogo en Google Sheets

1. Crea una hoja en Google Sheets (o importa `ejemplo-catalogo.csv`).
2. Usa estas columnas en la primera fila (encabezados):

   | nombre | precio | imagen | activo | tasa |
   |---|---:|---|---|---:|
   | Harina PAN 1kg | 1.20 | https://.../foto.jpg | SI | 36.50 |
   | Azúcar 1kg | 1.00 |  | SI |  |

   **Notas:**
   - `nombre`: nombre del producto (obligatorio).
   - `precio`: precio en USD (número). Se aceptan `1.20` o `1,20`.
   - `imagen`: URL de la imagen (opcional). Si falla o está vacía, se muestra un respaldo.
   - `activo`: usa `NO` para ocultar un producto. Cualquier otro valor (o vacío) lo muestra.
   - `tasa`: tasa BCV (Bs por 1 USD). La app toma la **primera tasa numérica válida** que encuentre; si no hay, usa `tasaPorDefecto` del `CONFIG`.

3. Publica la hoja como CSV:
   - En Google Sheets: **Archivo → Compartir → Publicar en la web**.
   - En "Enlace", elige la **hoja** correcta y el formato **Valores separados por comas (.csv)**.
   - Pulsa **Publicar** y copia el enlace generado.
   - El enlace debe verse parecido a:
     `https://docs.google.com/spreadsheets/d/e/XXXXXXXX/pub?output=csv`

> Importante: la hoja debe estar publicada (no basta con "cualquiera con el enlace puede ver"). La app agrega un parámetro `t=...` para evitar caché al consultar el CSV.

## 2) Configurar `index.html` para un cliente

Abre `index.html` y edita el bloque `CONFIG` al inicio del `<script>`:

```js
const CONFIG = {
  nombre: 'Bodega La Esquina',
  whatsapp: '584121234567', // SIN + ni espacios (ej. Venezuela: 58 + número)
  tasaPorDefecto: 36.00,
  pagoMovil: {
    banco: 'Banesco (0134)',
    telefono: '0412-1234567',
    ci: 'V-12.345.678'
  },
  SHEET_CSV_URL: 'https://docs.google.com/spreadsheets/d/e/TU_ID_PUBLICADO/pub?output=csv'
};
```

### Para clonar para un nuevo cliente
1. Copia `index.html` (por ejemplo `index-cliente.html` o en una carpeta nueva).
2. Cambia los valores del `CONFIG` (nombre, WhatsApp, Pago Móvil y enlace CSV).
3. (Opcional) Cambia el favicon/título si lo deseas.
4. Despliega ese archivo.

Cada cliente solo necesita su propio `index.html` y su propia hoja de Google Sheets.

## 3) Probar en local

Como el navegador carga el CSV desde Google, conviene probar con un servidor local (no abriendo el archivo con doble clic):

```bash
# Opción A: Python
python3 -m http.server 8000

# Opción B: Node (si tienes npx)
npx serve .
```

Luego abre: `http://localhost:8000`

## 4) Desplegar gratis

### Opción A: GitHub Pages
1. Crea un repositorio en GitHub (por ejemplo `catalogo-mi-comercio`).
2. Sube `index.html` (y opcionalmente el CSV/README).
3. Ve a **Settings → Pages**.
4. En "Source", elige la rama `main` y la carpeta `/ (root)`.
5. Guarda. GitHub publicará tu sitio en una URL como:
   `https://tu-usuario.github.io/catalogo-mi-comercio/`

### Opción B: Cloudflare Pages
1. Sube el proyecto a un repositorio (GitHub/GitLab) **o** usa "Direct Upload".
2. En Cloudflare Dashboard: **Workers & Pages → Create → Pages**.
3. Si usas repositorio: selecciona el repo. Como es un sitio estático, no necesitas comando de build; deja el build command vacío y el directorio de salida como `/` (root).
4. Despliega. Obtendrás una URL `https://tu-proyecto.pages.dev`.

> Consejo: para un cliente, puedes usar un dominio propio apuntándolo a la página (Cloudflare Pages o GitHub Pages lo permiten).

## Personalización rápida

- **Colores/botones:** están hechos con clases Tailwind dentro de `index.html`.
- **Moneda/tasa:** la app muestra USD y Bs calculados con la tasa cargada (`Bs = USD × tasa`).
- **Mensaje de WhatsApp:** se genera en la función `buildWhatsAppMessage()` dentro de `index.html`.

## Limitaciones (por diseño)

- No hay control de stock ni pagos en línea.
- El catálogo depende de que la hoja de Google esté publicada como CSV.
- La tasa se toma de la hoja (primera fila con tasa válida) o del valor por defecto configurado.

---
Hecho para ser simple, rápido y fácil de mantener. 

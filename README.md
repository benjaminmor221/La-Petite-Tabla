# La Petite Table — sitio web

React + Vite + Tailwind CSS. Sin base de datos: todo el contenido se edita en `src/data/site.js`.

## 1. Ejecutar en tu computadora
Necesitas [Node.js 18+](https://nodejs.org).

    npm install
    npm run dev        # abre http://localhost:5173

## 2. Lo que debes completar
1. **Fotos originales** → carpeta `public/images/` (guía en `public/images/README.md`).
2. **WhatsApp** → `site.whatsapp` en `src/data/site.js` (lada país + 10 dígitos, sin símbolos).
3. **Precios** → en cada producto cambia `price: null` por el monto en pesos (ej. `price: 450`).
   Con `null` se muestra "Precio por WhatsApp".
4. **Descripciones, Instagram, Facebook, correo, dirección y horario** → opcionales; si están vacíos no se muestran.
5. En `index.html`, cuando tengas dominio, agrega `og:url` y en `public/robots.txt` el sitemap.

## 3. Editar el catálogo
En `src/data/site.js`, el arreglo `products`. Para agregar un producto, copia un bloque y cambia `id`, `name`, `subtitle`, `price` e `image`. Los demás textos (beneficios, galería, "Sobre nosotros") están en el mismo archivo.

## 4. Imágenes y SEO
- Usa `.webp` o `.jpg` comprimidos (≈1600 px de ancho máx., <300 KB). Herramientas gratis: squoosh.app.
- Todas las fotos cargan en diferido (lazy) excepto el banner, que tiene prioridad.
- Ya incluye título, descripción, Open Graph, `lang="es-MX"` y datos estructurados de negocio local.
- Crea `public/images/og.jpg` (1200×630) para que se vea bien al compartir.
- Da de alta el negocio en Google Business Profile para aparecer en búsquedas de "Villahermosa".

## 5. Publicar
    npm run build      # genera la carpeta dist/

**Vercel (recomendado):** sube el proyecto a GitHub → vercel.com → *Add New Project* → selecciona el repo. Framework: Vite (se detecta solo).
**Netlify:** *Add new site → Import from Git*. Build command `npm run build`, publish directory `dist`.
**GitHub Pages:** `VITE_BASE=/nombre-del-repo/ npm run build` y publica `dist/`.
Después conecta tu dominio desde el panel del servicio.

## Identidad visual
Colores en `tailwind.config.js`: cream #F8F2E6, wine #762D40, chocolate #542D21, gold #B99860, olive #858B60.
Fuentes: Great Vibes (títulos manuscritos), Playfair Display (texto), Montserrat (formularios/detalles).

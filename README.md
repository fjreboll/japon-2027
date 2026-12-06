# Japón 2027 · Maratones, onsen y trenes

Página estática (HTML + CSS + JavaScript sin dependencias) con el itinerario del viaje del 18 de febrero al 2 de marzo de 2027: mapa pixel art con las líneas de tren, días, alojamientos y costos estimados.

## Publicar en GitHub Pages
1. Sube todo el contenido de esta carpeta a la raíz del repositorio (o a una carpeta `docs/`).
2. En GitHub: **Settings → Pages → Build and deployment → Source: Deploy from a branch**.
3. Elige la rama (`main`) y la carpeta (`/ (root)` o `/docs`) y guarda.
4. En uno o dos minutos la página queda en `https://<usuario>.github.io/<repositorio>/`.

## Editar datos
Todos los datos están en `js/data.js` (etapas, alojamientos, itinerario, trenes y tipo de cambio). Los totales se recalculan solos.

## Estructura
```
index.html
css/style.css
js/data.js     ← datos editables
js/app.js      ← mapa, animación y tablas
img/map_main.png, img/map_inset.png  ← mapa base (Natural Earth, dominio público)
```
Los precios son estimaciones de diciembre de 2026, no cotizaciones.

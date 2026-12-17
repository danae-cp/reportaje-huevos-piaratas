# Huevos orgánicos piratas: un engaño al consumidor

Reportaje interactivo de **Karen Barajas** sobre los huevos que se venden como “orgánicos” en Jalisco sin una certificación comprobable. El texto es el de `reportaje.md`, íntegro y sin ediciones; alrededor se añadieron ilustraciones, animaciones y recursos de interfaz.

## Ver en local

Es un sitio estático sin dependencias ni build. Basta con servir esta carpeta:

```bash
python -m http.server 8000
```

y abrir <http://localhost:8000>. (Si abres `index.html` con doble clic, el texto y las imágenes se ven, pero los módulos JavaScript no se cargan por la política `file://` del navegador).

## Publicar en Vercel

No requiere configuración: importa el repositorio en Vercel o ejecuta `vercel` en esta carpeta. Vercel sirve `index.html` y los archivos de `styles/`, `js/` e `img/` tal cual, sin paso de compilación. `.vercelignore` deja fuera el material de trabajo (referencias, kit original, PDF y fotos crudas).

## Estructura

```
index.html              Todo el reportaje (texto, figuras, tabla, citas y video)
styles/tokens.css       Paleta y tokens de diseño
styles/huevitos.css     Componente de los huevitos y mini-juego
styles/reportaje.css    Maquetación del reportaje (mobile-first)
js/huevitos-svg.js      SVG de los tres personajes
js/huevitos.js          Montaje, entrada y reacciones de los huevitos
js/datos.js             Frases de los globitos y datos del mini-juego
js/minijuego.js         Lógica del mini-juego “¿cuál es el impostor?”
js/main.js              Menú, progreso de lectura, volver arriba y cifras
img/                    Fotos y gráficas del reportaje (WebP)
```

## Qué incluye

- **Texto íntegro** del reportaje en su orden original: título, viñetas, sumario, firma, cuerpo, citas, tabla de trazabilidad, enlaces a videos (como tarjetas “Ver fragmento” que abren YouTube en otra pestaña) y nota al pie.
- **Tabla de trazabilidad** adaptable: en móvil se muestra como tarjetas apiladas con etiquetas; en escritorio, como tabla completa.
- **Huevitos interactivos**: al tocarlos o activarlos con teclado muestran datos que ya están en el reportaje.
- **Mini-juego** “¿Cuál es el verdadero y cuál el impostor?” antes del capítulo final.
- **Cifras animadas** al entrar en pantalla (solo cifras presentes en el reportaje).
- **Menú de capítulos**, barra de progreso de lectura y botón de volver arriba.
- **Accesibilidad**: paleta de alto contraste sin rojos ni rosas, foco visible, etiquetas ARIA, enlace para saltar al contenido y respeto a `prefers-reduced-motion`.

## Créditos

- Texto, fotografía, gráficas y videos: reportaje *Huevos orgánicos piratas: un engaño al consumidor*, de Karen Barajas.
- Personajes, animaciones y mini-juego: kit de huevitos incluido en el proyecto.
- Sin fuentes, scripts ni imágenes externas: todo se sirve desde esta carpeta.

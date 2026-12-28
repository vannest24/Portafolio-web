# Portafolio de Vanessa Soto Hernández

Proyecto en React y Vite. Para abrirlo en tu equipo, ejecuta `npm install` la primera vez y luego `npm run dev`. Abre la dirección que indica Vite. Tanto `/` como `/Portafolio.html` muestran el portafolio.

## Personalización

- Cambia los valores de [src/enlaces.js](src/enlaces.js) para usar tu correo, GitHub, LinkedIn, CV y repositorios. Los datos actuales son ejemplos.
- Edita los textos de la portada y del perfil en [src/main.jsx](src/main.jsx). Los proyectos, las tecnologías, la formación y los cursos están en [src/datos.js](src/datos.js).
- Coloca las imágenes en las carpetas de la tabla. Puedes conservar los ejemplos, se ocultan cuando la carpeta correspondiente tiene imágenes propias.

| Carpeta | Contenido |
| --- | --- |
| `Imagenes/perfil/` | Foto de portada. Se muestra la primera imagen con recorte cuadrado. |
| `Imagenes/space-app/` | Capturas del simulador espacial. |
| `Imagenes/incidencias/` | Capturas del sistema de incidencias. |
| `Imagenes/doni-app/` | Capturas de Doni App. |

Usa PNG, JPG, JPEG, WebP, AVIF, SVG o GIF. Los carruseles muestran las imágenes completas y en orden de nombre. Puedes numerarlas como `01.png`, `02.png` y `03.png`. Si solo hay una, se ocultan las flechas.

## Compilar

Ejecuta `npm run build` para generar la carpeta `dist/` y `npm run preview` para revisarla. Vuelve a compilar después de cambiar imágenes o datos si vas a publicar la web.

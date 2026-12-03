# Presentación web · Península Lifestyle Properties (propuesta · versión 2)

## Cómo abrirla
Doble clic en `index.html` (Chrome o Edge). Funciona sin servidor.
Al presionar "Iniciar presentación" entra en pantalla completa.
Necesita internet sólo para la tipografía (Inter) y el mapa de Google. Sin conexión usa una fuente del sistema y el mapa no carga.

## Cambios contra la versión 1
- **Intro:** se ve un solo isotipo. Aparece centrado, se desliza y se revela el nombre.
- **Recorrido lineal:** toda la presentación se recorre sólo con **Siguiente** / **Anterior**. Cada imagen de amenidades cuenta como un paso.
- **Amenidades:** el menú de las 5 experiencias queda siempre visible a la izquierda. La experiencia actual se expande y marca la imagen que se está viendo. Al terminar una experiencia pasa sola a la siguiente, y al terminar todas pasa a Precios.
- **Sin histórico de obra:** se quitó la sección Histórico de Brelia. Se conserva la trayectoria general de Península en el portafolio.
- **Precios:** se muestran 14 unidades (la lista está en `units` de `js/data.js`). En lugar de planos se ven fotos del departamento muestra.
- **Menos botones:**
  - Arriba quedan el logo, "← Desarrollos" y las secciones.
  - Abajo quedan "dónde estoy", Anterior y Siguiente.
  - Se quitaron los puntos, las miniaturas y flechas del carrusel, el botón de pantalla completa, el ordenamiento del inventario y el botón de Google Maps.

- **Elegir desarrollo primero:**
  - En "Desarrollos", el flujo de Siguiente se detiene hasta que se elige uno.
  - Se elige con las flechas ← ↑ → ↓ (aparece un marco blanco) y se abre con Enter o Siguiente.
  - En el menú de Brelia también se eligen las secciones con ↑ ↓.
- **Puntero de presentador:** en lugar de la flecha del mouse se ve un punto luminoso tipo láser. Se oculta solo si el mouse se queda quieto o se usa el teclado.

## Controles para el expositor
| Tecla | Acción |
|---|---|
| → / Espacio / botón Siguiente | Avanza (imagen, hito, slide o sección) |
| ← / botón Anterior | Retrocede |
| Esc | Subir un nivel (sección → menú Brelia → portafolio) |
| 1–4 | Ir directo a Introducción, Amenidades, Precios, Galería |
| F | Pantalla completa |

En tablet o celular: swipe izquierda/derecha.
Cada vista tiene su URL. Por ejemplo, `index.html#/brelia/precios/1` abre directo el inventario.

## Estructura
- `index.html`: el esqueleto.
- `css/styles.css`: el diseño. Los colores están en `:root`.
- `js/data.js`: **todo el contenido editable** (desarrollos, amenidades, línea de tiempo, precios y galería).
- `js/app.js`: la navegación y las animaciones.
- `assets/`: imágenes optimizadas en WebP.

## Fuentes de datos
- Precios, unidades, planos, amenidades, cercanías y renders: peninsula.mx/desarrollos/brelia-residences (consulta de dic 2026). Los precios están **sujetos a cambio**. Para actualizarlos, edita `units` en `js/data.js`.
- Fotos reales (drone, amenidades, departamento muestra): carpeta `Downloads/brelia`. Las fechas de la línea de tiempo salen de los metadatos EXIF de cada foto.
- Las imágenes de amenidades marcadas como "Imagen conceptual" son las del sitio, no fotos del desarrollo.
- La fecha "2025" del hito "Cancelería y fachada" es aproximada. Las fotos de avance del sitio no traen fecha.

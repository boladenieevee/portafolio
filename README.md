# Portafolio digital integrador

Portafolio digital de **Juan Esteban Ruiz González**, estudiante de
**Archivística y Gestión de la Información Digital** de la **Universidad
Distrital Francisco José de Caldas**, para la asignatura **Introducción a la
Archivística**.

Es un sitio estático y minimalista: una cuadrícula de tarjetas con los seis
trabajos del semestre y sus documentos. No tiene dependencias ni necesita
instalarse: se abre con doble clic en `index.html`.

**Sitio publicado:** <https://boladenieevee.github.io/portafolio/>

---

## 1. Estado actual

- **Inicio** y **Sobre mí**: nombre, universidad, asignatura, perfil y retrato.
- **Trabajos**: seis tarjetas en cuadrícula. **Cinco tienen PDF** con **Ver PDF**
  (abre en pestaña nueva) y **Descargar**; el Taller 2 aparece con la nota
  «No disponible · trabajo en grupo».
- Los talleres 3, 5 y 6 incluyen además **«Abrir recurso»**, que lleva al Drive,
  Genially y YouTube correspondientes.
- **Conclusión**: cierre del recorrido y correo de contacto.
- Diseño adaptable a móvil, navegación por teclado y estilos de impresión
  (`Ctrl + P`).

```
portafolio/
├── index.html          Página principal
├── css/styles.css      Diseño completo
├── js/data.js          Los seis trabajos (único archivo para cambiarlos)
├── js/main.js          Lista, contadores, menú y animaciones
├── assets/
│   ├── retrato.jpg           Foto de «Sobre mí»
│   └── retrato-cuadrado.jpg  Miniatura para vistas previas del enlace
├── docs/               Los PDF de los trabajos
│   └── README.md       Instrucciones de la carpeta
└── README.md           Esta guía
```

---

## 2. Los trabajos

| # | Trabajo | PDF | Recurso externo |
|---|---|---|---|
| 1 | Los archivos para… | `docs/taller-01-archivos.pdf` | — |
| 2 | Bitácora integradora: historia y estudio teórico de la archivística | No disponible | — |
| 3 | Archivo personal | `docs/taller-03-archivo-personal.pdf` | Drive |
| 4 | Dossier digital de actividades | `docs/taller-04-dossier-digital.pdf` | — |
| 5 | Juegos digitales sobre modelos de gestión documental | `docs/taller-05-juegos-digitales.pdf` | Genially |
| 6 | Historia de la archivística en Colombia | `docs/taller-06-podcast-archivistica-colombia.pdf` | YouTube |

El **Taller 2** fue un trabajo en grupo elaborado y entregado por un compañero
del equipo, por eso su documento no quedó en el archivo personal. La fila se
mantiene para que el recorrido del semestre esté completo y se explica la razón.

### Añadir el PDF del Taller 2 si algún día aparece

1. Copia el PDF en `docs/` con un nombre sin espacios ni acentos, por ejemplo
   `taller-02-bitacora.pdf`.
2. Abre `js/data.js`, busca el objeto del Taller 2 y añade la línea del PDF:

```js
pdf: 'docs/taller-02-bitacora.pdf',
```

3. Borra la línea `note: 'No disponible · trabajo en grupo'`.
4. Recarga la página: la fila mostrará **Ver PDF** y los contadores pasarán a
   **06 trabajos · 06 documentos PDF**.

---

## 3. Cambiar o reemplazar un PDF

1. Copia tu archivo en `docs/`.
2. Mantén el nombre actual o actualiza la ruta en `js/data.js`.
3. Recarga `index.html` y comprueba que abre y descarga.

Los nombres deben ir **sin espacios ni acentos**. La ruta del campo `pdf` es
relativa a `index.html`, por eso empieza por `docs/`.

> Los PDF del Taller 3, 5 y 6 son fichas de una página con el enlace al recurso
> correspondiente (Drive, Genially y YouTube). En el portafolio, esas filas
> tienen un botón **«Abrir recurso»** con el enlace directo.

---

## 4. Cambiar textos o la foto

Los textos están directamente en `index.html`. El nombre, el correo
(`jeruizg@udistrital.edu.co`), la universidad y la asignatura ya están
configurados.

La foto de **Sobre mí** está en `assets/retrato.jpg`. Para reemplazarla, guarda
otra imagen con el mismo nombre y recarga la página. La versión
`assets/retrato-cuadrado.jpg` se usa como miniatura cuando se comparte el enlace
(WhatsApp, redes, etc.); si cambias la foto, actualiza también esa versión
cuadrada.

Si usas otro nombre, actualiza la ruta en el `<img>` de la sección `#sobre-mi` y
en las etiquetas `og:image` / `twitter:image` del `<head>`.

---

## 5. Publicar el sitio

El portafolio ya está publicado en **GitHub Pages**:

<https://boladenieevee.github.io/portafolio/>

Para actualizarlo, sube los cambios al repositorio
`https://github.com/boladenieevee/portafolio` (rama `main`). GitHub Pages
reconstruye el sitio automáticamente en uno o dos minutos.

También funciona como entrega local: comprime la carpeta en `.zip` y entrégala;
solo cambian las tipografías si no hay conexión.

---

## 6. Antes de entregar

- [x] Nombre, correo, universidad y asignatura actualizados.
- [x] Cinco PDF copiados y probados.
- [x] Taller 2 incluido con la nota de trabajo en grupo.
- [x] Foto añadida a «Sobre mí».
- [x] Botones de recurso para los talleres 3, 5 y 6.
- [x] Publicado en GitHub Pages.
- [ ] Revisar que cada PDF abre y se descarga.
- [ ] Probar la página en el móvil.

---

## 7. Notas técnicas

- HTML, CSS y JavaScript clásicos: sin build, sin frameworks, sin npm.
- Tipografías de Google Fonts (Fraunces, Inter e IBM Plex Mono). Sin internet
  se usan fuentes del sistema y el sitio sigue funcionando.
- Sin cookies, analítica ni base de datos.
- Los PDF se abren en una pestaña nueva con el lector nativo del navegador; la
  descarga usa el atributo `download`.
- Paleta editable en las variables del inicio de `css/styles.css`
  (`--paper`, `--ink`, `--green`, `--red`, `--gold`).

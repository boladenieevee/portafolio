# Archivo personal · Portafolio académico

Portafolio digital de **Juan Esteban Ruiz González**, estudiante de
**Archivística y Gestión de la Información Digital** de la **Universidad
Distrital Francisco José de Caldas**, para la asignatura **Introducción a la
Archivística**.

Está diseñado como un archivo: cada trabajo del semestre es un *expediente*
con su ficha breve y su documento en PDF. No tiene dependencias ni necesita
instalarse: se abre con doble clic en `index.html`.

**Sitio publicado:** <https://boladenieevee.github.io/portafolio/>

---

## 1. Estado actual

- **Inicio** y **Sobre mí**: con el nombre, la universidad, la asignatura y el
  correo ya configurados.
- **Trabajos**: seis tarjetas. **Cinco tienen PDF**; el Taller 2 aparece como
  «PDF pendiente». Los talleres 3, 5 y 6 incluyen además un botón
  **«Abrir recurso»** que lleva al Drive, Genially y YouTube correspondientes.
- **Conclusión**: cierre del recorrido y correo de contacto.
- Diseño adaptable a móvil, navegación por teclado, visor de PDF integrado y
  estilos de impresión (`Ctrl + P`).

```
portafolio/
├── index.html          Página principal
├── css/styles.css      Diseño completo
├── js/data.js          Los seis trabajos (único archivo para cambiarlos)
├── js/main.js          Tarjetas, visor de PDF, menú y animaciones
├── docs/               Los PDF de los trabajos
│   └── README.md       Instrucciones de la carpeta
└── README.md           Esta guía
```

---

## 2. Los trabajos

| # | Trabajo | PDF |
|---|---|---|
| 1 | Los archivos para… | `docs/taller-01-archivos.pdf` |
| 2 | Bitácora integradora: historia y estudio teórico de la archivística | Pendiente |
| 3 | Archivo personal | `docs/taller-03-archivo-personal.pdf` |
| 4 | Dossier digital de actividades | `docs/taller-04-dossier-digital.pdf` |
| 5 | Juegos digitales sobre modelos de gestión documental | `docs/taller-05-juegos-digitales.pdf` |
| 6 | Historia de la archivística en Colombia | `docs/taller-06-podcast-archivistica-colombia.pdf` |

### Añadir el Taller 2 cuando lo tengas

1. Copia el PDF en `docs/` con un nombre sin espacios ni acentos, por ejemplo
   `taller-02-bitacora.pdf`.
2. Abre `js/data.js` y añade la línea del PDF al objeto del Taller 2:

```js
pdf: 'docs/taller-02-bitacora.pdf',
```

3. Recarga la página. La tarjeta cambiará sola de «PDF pendiente» a «Ver PDF»
   y el contador de documentos pasará de 05 a 06.

---

## 3. Cambiar o reemplazar un PDF

1. Copia tu archivo en `docs/`.
2. Mantén el nombre actual o actualiza la ruta en `js/data.js`.
3. Recarga `index.html` y comprueba que abre y descarga.

Los nombres deben ir **sin espacios ni acentos**. La ruta del campo `pdf` es
relativa a `index.html`, por eso empieza por `docs/`.

> Los PDF del Taller 3, 5 y 6 contienen enlaces externos (Drive, Genially y
> YouTube). Además del visor, esas tarjetas tienen un botón **«Abrir recurso»**
> que abre el enlace directamente en una pestaña nueva.

---

## 4. Cambiar textos o la foto

En `index.html` están los comentarios `✏️ EDITA`. Ya están puestos el nombre,
las iniciales `JE` y el correo `jeruizg@udistrital.edu.co`.

Cuando tengas la foto, sustituye el bloque `<div class="id-card">` por:

```html
<figure class="about__photo">
  <img src="assets/retrato.jpg" alt="Retrato de Juan Esteban Ruiz González">
</figure>
```

y añade al final de `css/styles.css`:

```css
.about__photo {
  margin: 0;
  border: 1px solid var(--line-strong);
  box-shadow: 10px 10px 0 var(--paper-deep);
  aspect-ratio: 4 / 5;
  overflow: hidden;
}
.about__photo img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: saturate(0.85) contrast(1.02);
}
```

---

## 5. Publicar el sitio

El portafolio es un sitio estático: no necesita servidor. Se puede publicar
gratis de dos formas.

### Opción A · Netlify Drop (la más rápida)

1. Entra en <https://app.netlify.com/drop>.
2. Arrastra la carpeta `portafolio` completa.
3. Netlify te da un enlace público al instante.

### Opción B · GitHub Pages

1. Crea un repositorio **nuevo** para el portafolio. No uses el repositorio
   `boladenive`, que corresponde a otra aplicación.
2. Sube **el contenido** de `portafolio` a la raíz del repositorio: en el nivel
   superior deben quedar `index.html`, `css/`, `js/` y `docs/`.
3. Ve a **Settings → Pages**.
4. En *Source*, elige la rama `main` y la carpeta `/root`.
5. GitHub te dará un enlace tipo
   `https://tu-usuario.github.io/nombre-del-repositorio/`.

### Opción C · Entrega local

Comprime la carpeta en `.zip` y entrégala. Funciona sin internet; solo cambian
las tipografías si no hay conexión.

---

## 6. Antes de entregar

- [x] Nombre, iniciales y correo actualizados.
- [x] Universidad y asignatura añadidas.
- [x] Cinco PDF copiados y probados.
- [ ] Añadir el PDF del Taller 2 cuando esté disponible.
- [ ] Añadir la foto (opcional).
- [ ] Revisar que cada PDF abre y se descarga.
- [ ] Probar la página en el móvil.
- [ ] Publicar y guardar el enlace.

---

## 7. Notas técnicas

- HTML, CSS y JavaScript clásicos: sin build, sin frameworks, sin npm.
- Tipografías de Google Fonts (Fraunces, Inter e IBM Plex Mono). Sin internet
  se usan fuentes del sistema y el sitio sigue funcionando.
- Sin cookies, analítica ni base de datos.
- Enlaces profundos: `index.html#t-04` abre directamente ese documento.
- El visor usa el lector nativo del navegador. Si un navegador bloquea la vista
  previa, «Abrir en pestaña» y «Descargar» siguen funcionando.
- Paleta editable en las variables del inicio de `css/styles.css`
  (`--paper`, `--ink`, `--green`, `--red`, `--gold`).

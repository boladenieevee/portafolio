# Archivo personal · Portafolio académico

Portafolio digital de **Juan Esteban Ruiz González**, estudiante de
**Archivística y Gestión de la Información Digital** de la **Universidad
Distrital Francisco José de Caldas**, para la asignatura **Introducción a la
Archivística**.

Es un sitio estático y minimalista: una lista editorial con los cinco trabajos
del semestre y su documento en PDF. No tiene dependencias ni necesita
instalarse: se abre con doble clic en `index.html`.

**Sitio publicado:** <https://boladenieevee.github.io/portafolio/>

---

## 1. Estado actual

- **Inicio** y **Sobre mí**: nombre, universidad, asignatura y perfil.
- **Trabajos**: cinco trabajos en una lista, cada uno con su **Ver PDF** y su
  **Descargar**. Los PDF se abren en una pestaña nueva (sin visor incrustado,
  para que se puedan leer todas las páginas).
- Los talleres 3, 5 y 6 incluyen además **«Abrir recurso»**, que lleva al Drive,
  Genially y YouTube correspondientes.
- **Conclusión**: cierre del recorrido y correo de contacto.
- Diseño adaptable a móvil, navegación por teclado y estilos de impresión
  (`Ctrl + P`).

```
portafolio/
├── index.html          Página principal
├── css/styles.css      Diseño completo
├── js/data.js          Los cinco trabajos (único archivo para cambiarlos)
├── js/main.js          Lista de trabajos, contadores, menú y animaciones
├── docs/               Los PDF de los trabajos
│   └── README.md       Instrucciones de la carpeta
└── README.md           Esta guía
```

---

## 2. Los trabajos

| # | Trabajo | PDF | Recurso externo |
|---|---|---|---|
| 1 | Los archivos para… | `docs/taller-01-archivos.pdf` | — |
| 2 | Archivo personal | `docs/taller-03-archivo-personal.pdf` | Drive |
| 3 | Dossier digital de actividades | `docs/taller-04-dossier-digital.pdf` | — |
| 4 | Juegos digitales sobre modelos de gestión documental | `docs/taller-05-juegos-digitales.pdf` | Genially |
| 5 | Historia de la archivística en Colombia | `docs/taller-06-podcast-archivistica-colombia.pdf` | YouTube |

El **Taller 2** (bitácora integradora) todavía no está en el portafolio porque
no se cuenta con su PDF. Cuando esté disponible se puede añadir en minutos.

### Añadir el Taller 2 cuando lo tengas

1. Copia el PDF en `docs/` con un nombre sin espacios ni acentos, por ejemplo
   `taller-02-bitacora.pdf`.
2. Abre `js/data.js` y añade un objeto nuevo dentro de `window.TRABAJOS`, en la
   posición que le corresponda:

```js
{
  id: 'taller-2',
  code: 'T-02',
  order: 2,
  type: 'Taller 2 · Bitácora',
  title: 'Bitácora integradora: historia y estudio teórico de la archivística',
  summary: 'Resumen breve del trabajo.',
  pdf: 'docs/taller-02-bitacora.pdf'
},
```

3. Recarga la página. La lista y los contadores se actualizan solos (pasarán a
   **06 trabajos · 06 documentos PDF**).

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

## 4. Cambiar textos o añadir una foto

Los textos están directamente en `index.html`. El nombre, el correo
(`jeruizg@udistrital.edu.co`), la universidad y la asignatura ya están
configurados.

La sección **Sobre mí** es solo texto. Si más adelante quieres añadir una foto,
colócala en `assets/retrato.jpg` e inserta este bloque dentro de la sección
`#sobre-mi`:

```html
<figure class="about__photo">
  <img src="assets/retrato.jpg" alt="Retrato de Juan Esteban Ruiz González">
</figure>
```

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
- [x] Botones de recurso para los talleres 3, 5 y 6.
- [x] Publicado en GitHub Pages.
- [ ] Añadir el PDF del Taller 2 cuando esté disponible.
- [ ] Añadir la foto (opcional).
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

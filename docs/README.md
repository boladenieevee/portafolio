# Documentos del portafolio

Esta carpeta guarda los PDF de los trabajos.

## Qué hay aquí

| Archivo | Trabajo |
|---|---|
| `taller-01-archivos.pdf` | Taller 1 · Los archivos para… |
| — | Taller 2 · Bitácora integradora (trabajo en grupo, no disponible) |
| `taller-03-archivo-personal.pdf` | Taller 3 · Archivo personal |
| `taller-04-dossier-digital.pdf` | Taller 4 · Dossier digital de actividades |
| `taller-05-juegos-digitales.pdf` | Taller 5 · Juegos digitales sobre gestión documental |
| `taller-06-podcast-archivistica-colombia.pdf` | Taller 6 · Historia de la archivística en Colombia |

> Los PDF del Taller 3, 5 y 6 son fichas de una página con el enlace al
> recurso correspondiente (Drive, Genially y YouTube). En el portafolio, esas
> filas de la lista tienen un botón «Abrir recurso» con el enlace directo.

En el sitio, cada PDF se abre en una pestaña nueva y también se puede
descargar. No hay visor incrustado.

## Añadir el PDF del Taller 2

El Taller 2 ya tiene su ficha en `../js/data.js`, pero sin PDF: fue un trabajo
en grupo elaborado y entregado por un compañero, así que el documento no está
en el archivo personal. Si algún día consigues una copia:

1. Copia el PDF en esta carpeta con un nombre sin espacios ni acentos, por
   ejemplo `taller-02-bitacora.pdf`.
2. Abre `../js/data.js`, busca el objeto del Taller 2 y añade la línea:

```js
pdf: 'docs/taller-02-bitacora.pdf',
```

3. Borra la línea `note: 'No disponible · trabajo en grupo'`.
4. Recarga el portafolio: la fila y los contadores se actualizan solos.

## Reglas prácticas

| Regla | Motivo |
|---|---|
| Sin espacios ni acentos en el nombre | Evita errores al publicar en un servidor. |
| Un PDF por trabajo | Cada fila de la lista muestra un documento. |
| Menos de ~10 MB por archivo | La apertura y la descarga cargan más rápido. |
| Revisa datos personales | No publiques firmas, cédulas ni información de terceros. |

## Usar una URL en lugar de un archivo local

El campo `pdf` también acepta una dirección completa:

```js
pdf: 'https://tu-servicio.com/archivo/taller-02.pdf',
```

El enlace debe ser público y apuntar directamente al archivo (no a una página
intermedia con botón de descarga).

## ¿Y si quiero subir archivos desde la web?

Este portafolio es un sitio estático: no tiene servidor ni base de datos, así
que no puede recibir archivos subidos por un formulario. Para eso haría falta
un servicio externo de almacenamiento (por ejemplo Supabase Storage, Cloudinary
o Firebase Storage) y un formulario conectado a su API.

Mientras tanto, copiar los PDF a esta carpeta es la opción más simple y funciona
incluso sin conexión.

## Al publicar

- En **GitHub Pages** o **Netlify**, la carpeta `docs/` se publica junto con el
  resto del sitio.
- Si renombras un PDF, actualiza la ruta en `../js/data.js`; si no, el enlace
  mostrará un error 404.
- Prueba siempre el sitio publicado, no solo el archivo local: los nombres con
  mayúsculas pueden comportarse distinto en un servidor Linux.

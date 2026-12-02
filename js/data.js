/* ============================================================
   TRABAJOS DEL PORTAFOLIO
   ------------------------------------------------------------
   Cada objeto es un trabajo. Para añadir uno nuevo, copia un
   objeto, pégalo antes del último corchete y cambia sus campos.

   Campos:
   - id        → identificador corto, sin espacios
   - code      → signatura visible (ej. "T-04")
   - order     → número de folio
   - type      → tipo de taller (se ve pequeño)
   - title     → título del trabajo
   - summary   → resumen corto (2 o 3 líneas)
   - pdf       → ruta al PDF dentro de docs/
   - note      → nota visible cuando no hay PDF (opcional)
   - resource  → enlace externo opcional (Drive, Genially, YouTube…)
   ============================================================ */

window.TRABAJOS = [
  {
    id: 'taller-1',
    code: 'T-01',
    order: 1,
    type: 'Taller 1 · Reflexión',
    title: 'Los archivos para…',
    summary:
      'Análisis del dibujo e ilustración digital como práctica documental: archivos maestros, autoría y riesgos de pérdida frente a la obsolescencia tecnológica.',
    pdf: 'docs/taller-01-archivos.pdf'
  },
  {
    id: 'taller-2',
    code: 'T-02',
    order: 2,
    type: 'Taller 2 · Bitácora en grupo',
    title: 'Bitácora integradora: historia y estudio teórico de la archivística',
    summary:
      'Trabajo en grupo sobre la historia y los fundamentos teóricos de la archivística. El documento no se incluye porque fue elaborado y entregado por un compañero del equipo; no quedó en mi archivo personal.',
    note: 'No disponible · trabajo en grupo'
  },
  {
    id: 'taller-3',
    code: 'T-03',
    order: 3,
    type: 'Taller 3 · Archivo personal',
    title: 'Archivo personal',
    summary:
      'Presentación del archivo personal con el enlace de acceso a la carpeta que reúne los documentos del fondo y sus criterios de organización.',
    pdf: 'docs/taller-03-archivo-personal.pdf',
    resource: 'https://drive.google.com/drive/folders/1VVW8oHd9QjdEkqzLiKpE6Ia2f8kZ7P--?usp=drive_link'
  },
  {
    id: 'taller-4',
    code: 'T-04',
    order: 4,
    type: 'Taller 4 · Dossier',
    title: 'Dossier digital de actividades',
    summary:
      'Dossier sobre los procesos de gestión documental —producción, recepción, distribución, trámite y archivo— elaborado a partir de un video de referencia.',
    pdf: 'docs/taller-04-dossier-digital.pdf'
  },
  {
    id: 'taller-5',
    code: 'T-05',
    order: 5,
    type: 'Taller 5 · Recurso interactivo',
    title: 'Juegos digitales sobre modelos de gestión documental',
    summary:
      'Ficha de acceso al juego interactivo en Genially, con preguntas y retos para repasar los modelos y procesos de la gestión documental.',
    pdf: 'docs/taller-05-juegos-digitales.pdf',
    resource: 'https://view.genially.com/6ae103f12fc10bed9481d8e7'
  },
  {
    id: 'taller-6',
    code: 'T-06',
    order: 6,
    type: 'Taller 6 · Podcast',
    title: 'Historia de la archivística en Colombia',
    summary:
      'Podcast de ocho minutos sobre los orígenes, la profesionalización y los retos de la archivística colombiana.',
    pdf: 'docs/taller-06-podcast-archivistica-colombia.pdf',
    resource: 'https://youtu.be/bUp9Wit_IaA'
  }
];

/* ============================================================
   TRABAJOS DEL PORTAFOLIO
   ------------------------------------------------------------
   Este es el ÚNICO archivo que necesitas tocar para cambiar los
   trabajos. Cada objeto es un trabajo con su documento en PDF.

   Campos:
   - id       → identificador corto, sin espacios (ej. "taller-1")
   - code     → signatura visible (ej. "T-01")
   - order    → número de folio (1, 2, 3…)
   - type     → tipo de trabajo (se ve pequeño sobre el título)
   - title    → título del trabajo
   - summary  → resumen corto (2 o 3 líneas)
   - pdf      → ruta al PDF dentro de docs/. Si se omite, la
                tarjeta muestra «PDF pendiente».
   - motif    → dibujo de portada: folder | tree | card | scan
                | tags | shield | flow | book
   - pattern  → textura de portada (1 a 8)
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
    pdf: 'docs/taller-01-archivos.pdf',
    motif: 'folder',
    pattern: 1
  },
  {
    id: 'taller-2',
    code: 'T-02',
    order: 2,
    type: 'Taller 2 · Bitácora',
    title: 'Bitácora integradora: historia y estudio teórico de la archivística',
    summary:
      'Recorrido por los conceptos, autores y momentos centrales de la archivística, articulado con las lecturas y actividades del curso.',
    motif: 'tree',
    pattern: 2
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
    resource: 'https://drive.google.com/drive/folders/1VVW8oHd9QjdEkqzLiKpE6Ia2f8kZ7P--?usp=drive_link',
    motif: 'card',
    pattern: 3
  },
  {
    id: 'taller-4',
    code: 'T-04',
    order: 4,
    type: 'Taller 4 · Dossier',
    title: 'Dossier digital de actividades',
    summary:
      'Dossier sobre los procesos de gestión documental —producción, recepción, distribución, trámite y archivo— elaborado a partir de un video de referencia.',
    pdf: 'docs/taller-04-dossier-digital.pdf',
    motif: 'flow',
    pattern: 4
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
    resource: 'https://view.genially.com/6ae103f12fc10bed9481d8e7',
    motif: 'scan',
    pattern: 5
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
    resource: 'https://youtu.be/bUp9Wit_IaA',
    motif: 'book',
    pattern: 6
  }
];

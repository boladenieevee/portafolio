/* ============================================================
   ARCHIVO PERSONAL — Comportamiento
   Sin dependencias. Funciona abierto con doble clic (file://).
   ============================================================ */

(function () {
  "use strict";

  var data = Array.isArray(window.TRABAJOS) ? window.TRABAJOS : [];
  if (!data.length) return;

  var $ = function (sel, ctx) {
    return (ctx || document).querySelector(sel);
  };
  var $$ = function (sel, ctx) {
    return Array.prototype.slice.call((ctx || document).querySelectorAll(sel));
  };
  var pad2 = function (n) {
    return String(n).padStart(2, "0");
  };
  var esc = function (value) {
    return String(value).replace(/[&<>"']/g, function (char) {
      return {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
      }[char];
    });
  };
  var fileName = function (path) {
    return String(path).split("/").pop().split("#")[0].split("?")[0];
  };

  /* ---------- Dibujos de portada (SVG en línea) ---------- */
  var ICONS = {
    folder:
      '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M6 13.5a3 3 0 0 1 3-3h9.2l4 4.2H39a3 3 0 0 1 3 3V36a3 3 0 0 1-3 3H9a3 3 0 0 1-3-3z"/><path d="M6 20h36"/></svg>',
    tree:
      '<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="17" y="6" width="14" height="9" rx="1.5"/><rect x="5" y="33" width="14" height="9" rx="1.5"/><rect x="29" y="33" width="14" height="9" rx="1.5"/><path d="M24 15v9M12 33v-4.5a2 2 0 0 1 2-2h20a2 2 0 0 1 2 2V33"/></svg>',
    card:
      '<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="8" y="9" width="32" height="30" rx="1.5"/><path d="M8 15h32M14 22h20M14 28h20M14 34h12"/></svg>',
    scan:
      '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M8 16v-6a2 2 0 0 1 2-2h6M40 16v-6a2 2 0 0 0-2-2h-6M8 32v6a2 2 0 0 0 2 2h6M40 32v6a2 2 0 0 1-2 2h-6"/><path d="M9 24h30"/><path d="M18 17h12v8H18z"/></svg>',
    tags:
      '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M26 7h15v15L23 40 8 25z"/><circle cx="34" cy="14" r="2.6"/><path d="M17 25l6 6"/></svg>',
    shield:
      '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 6l14 5v11c0 9-6 15-14 19-8-4-14-10-14-19V11z"/><path d="M17 24l5 5 9-10"/></svg>',
    flow:
      '<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="10" cy="12" r="4"/><circle cx="38" cy="24" r="4"/><circle cx="10" cy="36" r="4"/><path d="M14 12h12a4 4 0 0 1 4 4v4M14 36h12a4 4 0 0 0 4-4v-4"/></svg>',
    book:
      '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 13c-4-3-9-4-16-4v28c7 0 12 1 16 4 4-3 9-4 16-4V9c-7 0-12 1-16 4z"/><path d="M24 13v28"/></svg>'
  };

  /* ---------- 1. Tarjetas de trabajos ---------- */
  var grid = $("#exp-grid");

  function cardHTML(project) {
    var hasPdf = Boolean(project.pdf);
    var resourceLink = project.resource
      ? '<a class="exp__resource" href="' +
        esc(project.resource) +
        '" target="_blank" rel="noopener">Abrir recurso <span aria-hidden="true">↗</span></a>'
      : '';
    var actions = hasPdf
      ? [
          '<button class="btn btn--small btn--primary" type="button" data-pdf-open="' +
            esc(project.id) +
            '">Ver PDF <span aria-hidden="true">→</span></button>',
          resourceLink,
          '<a class="exp__download" href="' +
            esc(project.pdf) +
            '" download="' +
            esc(fileName(project.pdf)) +
            '">Descargar</a>'
        ].join("")
      : '<span class="exp__download is-disabled">PDF pendiente</span>';

    return [
      '<article class="exp" data-id="' + esc(project.id) + '">',
      '  <div class="exp__cover" data-pattern="' + esc(project.pattern) + '">',
      '    <span class="exp__code">' + esc(project.code) + "</span>",
      '    <span class="exp__pdf' + (hasPdf ? "" : " is-pending") + '">' +
        (hasPdf ? "PDF" : "Pendiente") + "</span>",
      '    <span class="exp__icon">' + (ICONS[project.motif] || ICONS.folder) + "</span>",
      '    <span class="exp__folio">' + pad2(project.order) + " / " + pad2(data.length) + "</span>",
      "  </div>",
      '  <div class="exp__body">',
      '    <p class="exp__meta">' + esc(project.type) + " <span>·</span> " +
        (hasPdf ? "Documento PDF" : "Sin documento todavía") + "</p>",
      '    <h3 class="exp__title">' + esc(project.title) + "</h3>",
      '    <p class="exp__summary">' + esc(project.summary) + "</p>",
      '    <div class="exp__actions">' + actions + "</div>",
      "  </div>",
      "</article>"
    ].join("");
  }

  if (grid) {
    grid.innerHTML = data.map(cardHTML).join("");
  }

  /* ---------- 2. Contadores automáticos ---------- */
  function setStat(name, value) {
    var node = $('[data-stat="' + name + '"]');
    if (node) node.textContent = value;
  }

  var pdfCount = data.filter(function (project) {
    return project.pdf;
  }).length;

  setStat("trabajos", pad2(data.length));
  setStat("documentos", pad2(pdfCount));
  setStat("volumen", data.length + " trabajos");
  setStat("section-trabajos", pad2(data.length));
  setStat("section-documentos", pad2(pdfCount));

  /* ---------- 3. Revelado al hacer scroll ---------- */
  var cards = $$(".exp");

  function observeReveal(elements, options) {
    if (!("IntersectionObserver" in window)) {
      elements.forEach(function (element) {
        element.classList.add("is-visible");
      });
      return;
    }

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    }, options);

    elements.forEach(function (element) {
      observer.observe(element);
    });
  }

  observeReveal($$(".reveal"), {
    threshold: 0.12,
    rootMargin: "0px 0px -40px 0px"
  });

  observeReveal(cards, {
    threshold: 0.08,
    rootMargin: "0px 0px -20px 0px"
  });

  /* ---------- 4. Cabecera, progreso y menú móvil ---------- */
  var header = $("#site-header");
  var progressBar = $("#progress-bar");
  var menuToggle = $("#menu-toggle");
  var mobileNav = $("#mobile-nav");
  var scrollQueued = false;

  function updateScrollUI() {
    var y = window.scrollY || window.pageYOffset;
    if (header) header.classList.toggle("is-scrolled", y > 8);

    if (progressBar) {
      var doc = document.documentElement;
      var max = doc.scrollHeight - window.innerHeight;
      progressBar.style.width = max > 0 ? (y / max) * 100 + "%" : "0%";
    }
    scrollQueued = false;
  }

  window.addEventListener(
    "scroll",
    function () {
      if (scrollQueued) return;
      scrollQueued = true;
      window.requestAnimationFrame(updateScrollUI);
    },
    { passive: true }
  );

  updateScrollUI();
  window.addEventListener("resize", function () {
    updateScrollUI();
    if (
      window.innerWidth > 1100 &&
      header &&
      header.classList.contains("nav-open")
    ) {
      setMenu(false);
    }
  });

  function setMenu(open) {
    if (!header || !menuToggle || !mobileNav) return;
    header.classList.toggle("nav-open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
    if (open) {
      mobileNav.removeAttribute("inert");
    } else {
      mobileNav.setAttribute("inert", "");
    }
  }

  if (menuToggle) {
    menuToggle.addEventListener("click", function () {
      setMenu(!header.classList.contains("nav-open"));
    });
  }

  $$("#mobile-nav a").forEach(function (link) {
    link.addEventListener("click", function () {
      setMenu(false);
    });
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && header && header.classList.contains("nav-open")) {
      setMenu(false);
    }
  });

  document.addEventListener("click", function (event) {
    if (
      header &&
      header.classList.contains("nav-open") &&
      !header.contains(event.target)
    ) {
      setMenu(false);
    }
  });

  /* ---------- 5. Navegación activa ---------- */
  var navLinks = $$(".main-nav a");

  function markActive(id) {
    navLinks.forEach(function (link) {
      if (link.getAttribute("href") === "#" + id) {
        link.setAttribute("aria-current", "location");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  if ("IntersectionObserver" in window && navLinks.length) {
    var navSections = navLinks
      .map(function (link) {
        return document.querySelector(link.getAttribute("href"));
      })
      .filter(Boolean);

    var navObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) markActive(entry.target.id);
        });
      },
      { rootMargin: "-42% 0px -52% 0px", threshold: 0 }
    );

    navSections.forEach(function (section) {
      navObserver.observe(section);
    });
  }

  /* ---------- 6. Visor de PDF ---------- */
  var pdfDialog = $("#pdf-dialog");
  var pdfFrame = $("#pdf-frame");
  var pdfTrigger = null;

  function setProjectHash(code) {
    try {
      history.replaceState(null, "", "#" + code);
    } catch (error) {
      /* file:// con restricciones: no pasa nada */
    }
  }

  function clearProjectHash() {
    var hash = window.location.hash.replace("#", "").toLowerCase();
    var isProject = data.some(function (project) {
      return project.code.toLowerCase() === hash;
    });
    if (!isProject) return;
    try {
      history.replaceState(
        null,
        "",
        window.location.pathname + window.location.search
      );
    } catch (error) {
      /* silencio */
    }
  }

  function openPdfViewer(id, trigger, keepHash) {
    if (!pdfDialog || !pdfFrame) return;

    var project = data.find(function (item) {
      return (
        item.id === id ||
        item.code.toLowerCase() === String(id).toLowerCase()
      );
    });
    if (!project || !project.pdf) return;

    pdfTrigger = trigger || null;

    var codeNode = $("#pdf-dialog-code");
    var titleNode = $("#pdf-dialog-title");
    var openLink = $("#pdf-dialog-open");
    var downloadLink = $("#pdf-dialog-download");
    var name = fileName(project.pdf);

    if (codeNode) codeNode.textContent = project.code;
    if (titleNode) titleNode.textContent = project.title;
    if (openLink) openLink.href = project.pdf;
    if (downloadLink) {
      downloadLink.href = project.pdf;
      downloadLink.setAttribute("download", name);
    }

    pdfFrame.title = "Vista previa: " + project.title;
    pdfFrame.src = project.pdf;

    if (!pdfDialog.open) {
      if (typeof pdfDialog.showModal === "function") {
        pdfDialog.showModal();
      } else {
        pdfDialog.setAttribute("open", "");
      }
    }

    var closeButton = $(".pdf-dialog__close", pdfDialog);
    if (closeButton) closeButton.focus();

    if (!keepHash) setProjectHash(project.code.toLowerCase());
  }

  function closePdfViewer() {
    if (pdfDialog && pdfDialog.open) pdfDialog.close();
  }

  document.addEventListener("click", function (event) {
    var trigger = event.target.closest("[data-pdf-open]");
    if (!trigger) return;
    event.preventDefault();
    openPdfViewer(trigger.dataset.pdfOpen, trigger, false);
  });

  if (pdfDialog) {
    pdfDialog.addEventListener("click", function (event) {
      if (
        event.target === pdfDialog ||
        event.target.closest("[data-pdf-close]")
      ) {
        closePdfViewer();
      }
    });

    pdfDialog.addEventListener("close", function () {
      if (pdfFrame) pdfFrame.src = "about:blank";

      var trigger = pdfTrigger;
      pdfTrigger = null;
      if (trigger && document.body.contains(trigger)) {
        window.setTimeout(function () {
          trigger.focus();
        }, 0);
      }

      clearProjectHash();
    });
  }

  /* Enlace directo: #ap-03 abre ese documento */
  var initialHash = window.location.hash.replace("#", "").toLowerCase();
  if (initialHash) {
    var initialProject = data.find(function (project) {
      return project.code.toLowerCase() === initialHash;
    });
    if (initialProject) {
      openPdfViewer(initialProject.id, null, true);
    }
  }

  /* ---------- 7. Fechas del pie ---------- */
  var yearNode = $("#year");
  if (yearNode) yearNode.textContent = String(new Date().getFullYear());

  var updatedNode = $("#updated");
  if (updatedNode) {
    try {
      updatedNode.textContent = new Intl.DateTimeFormat("es", {
        month: "long",
        year: "numeric"
      }).format(new Date());
    } catch (error) {
      updatedNode.textContent = "2026";
    }
  }
})();

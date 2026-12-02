/* ============================================================
   PORTAFOLIO DIGITAL INTEGRADOR — Comportamiento
   Sin dependencias. Funciona abierto con doble clic (file://).
   ============================================================ */

(function () {
  "use strict";

  var data = Array.isArray(window.TRABAJOS) ? window.TRABAJOS : [];
  if (!data.length) return;

  var reduceMotion =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var $ = function (sel, ctx) {
    return (ctx || document).querySelector(sel);
  };
  var $$ = function (sel, ctx) {
    return Array.prototype.slice.call((ctx || document).querySelectorAll(sel));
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

  /* ---------- 1. Trabajos ---------- */
  var grid = $("#works-grid");

  function workHTML(project) {
    var hasPdf = Boolean(project.pdf);
    var resource = project.resource
      ? '<a class="work__resource" href="' +
        esc(project.resource) +
        '" target="_blank" rel="noopener">Abrir recurso <span aria-hidden="true">↗</span></a>'
      : "";
    var pdfAction = hasPdf
      ? '<a class="btn btn--small btn--primary" href="' +
        esc(project.pdf) +
        '" target="_blank" rel="noopener">Ver PDF <span aria-hidden="true">↗</span></a>'
      : '<span class="work__pending">' +
        esc(project.note || "PDF pendiente") +
        "</span>";
    var download = hasPdf
      ? '<a class="work__download" href="' +
        esc(project.pdf) +
        '" download="' +
        esc(fileName(project.pdf)) +
        '">Descargar</a>'
      : "";
    var links = [resource, download].filter(Boolean).join("");

    return [
      '<article class="work" data-id="' + esc(project.id) + '">',
      '  <div class="work__meta">',
      '    <span class="work__code">' + esc(project.code) + "</span>",
      '    <span class="work__type">' + esc(project.type) + "</span>",
      "  </div>",
      '  <div class="work__content">',
      '    <h3 class="work__title">' + esc(project.title) + "</h3>",
      '    <p class="work__summary">' + esc(project.summary) + "</p>",
      "  </div>",
      '  <div class="work__actions">' + pdfAction +
        (links ? '<div class="work__links">' + links + "</div>" : "") +
        "</div>",
      "</article>"
    ].join("");
  }

  if (grid) {
    grid.innerHTML = data.map(workHTML).join("");
  }

  /* ---------- 2. Contadores ---------- */
  function setStat(name, value) {
    var node = $('[data-stat="' + name + '"]');
    if (node) node.textContent = value;
  }

  var pad2 = function (n) {
    return String(n).padStart(2, "0");
  };

  var pdfCount = data.filter(function (project) {
    return project.pdf;
  }).length;

  setStat("trabajos", pad2(data.length));
  setStat("documentos", pad2(pdfCount));
  setStat("volumen", data.length + " trabajos");
  setStat("section-trabajos", pad2(data.length));
  setStat("section-documentos", pad2(pdfCount));

  /* Números que cuentan desde cero */
  if (!reduceMotion) {
    $$("[data-stat]").forEach(function (node) {
      var raw = node.textContent.trim();
      if (!/^\d+$/.test(raw)) return;
      var target = parseInt(raw, 10);
      if (!target) return;
      var started = null;

      function tick(timestamp) {
        if (started === null) started = timestamp;
        var progress = Math.min((timestamp - started) / 900, 1);
        var eased = 1 - Math.pow(1 - progress, 3);
        node.textContent = pad2(Math.round(target * eased));
        if (progress < 1) window.requestAnimationFrame(tick);
      }

      window.requestAnimationFrame(tick);
    });
  }

  /* ---------- 3. Revelado suave ---------- */
  var works = $$(".work");

  if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var element = entry.target;

          if (element.classList.contains("work") && !reduceMotion) {
            var index = works.indexOf(element);
            element.style.transitionDelay = (index % 3) * 70 + "ms";
            element.addEventListener("transitionend", function clearDelay() {
              element.style.transitionDelay = "";
              element.removeEventListener("transitionend", clearDelay);
            });
          }

          element.classList.add("is-visible");
          observer.unobserve(element);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    $$(".reveal, .work").forEach(function (element) {
      observer.observe(element);
    });
  } else {
    $$(".reveal, .work").forEach(function (element) {
      element.classList.add("is-visible");
    });
  }

  /* ---------- 4. Cabecera, progreso y menú ---------- */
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

  /* ---------- 6. Fechas del pie ---------- */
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

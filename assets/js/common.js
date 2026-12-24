// Keep the current section when following the static link to the other language.
const languageLink = document.getElementById("language-toggle");
languageLink?.addEventListener("click", () => {
  const target = new URL(languageLink.href);
  const current = document.querySelector(":target");
  const visible = (el) => {
    const rect = el.getBoundingClientRect();
    return rect.bottom > 80 && rect.top < window.innerHeight;
  };
  target.hash = current && visible(current) ? location.hash : "";
  if (!target.hash && window.scrollY > 150) {
    const sections = document.querySelectorAll(".paper-entry, .academic-row, .home h2[id]");
    const section = Array.from(sections).find(visible);
    const cv = document.querySelector(".cv-index [aria-current]");
    target.hash = section?.id || cv?.hash || "";
  }
  languageLink.href = target.href;
});

// Without dialog support the thumbnail links directly to the source paper.
const figureViewer = document.getElementById("figure-viewer");
if (figureViewer?.showModal) {
  const panels = figureViewer.querySelector(".figure-panels");
  const scrollArea = figureViewer.querySelector(".figure-scroll");
  const zoom = figureViewer.querySelector(".figure-zoom");
  function setZoom(enabled) {
    zoom.setAttribute("aria-pressed", String(enabled));
    scrollArea.scrollTo(0, 0);
  }
  zoom.addEventListener("click", () => setZoom(zoom.getAttribute("aria-pressed") !== "true"));
  document.querySelectorAll("a.paper-illustration").forEach((link) => {
    link.setAttribute("aria-haspopup", "dialog");
    link.addEventListener("click", (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      figureViewer.querySelector("#figure-caption").textContent = link.dataset.caption;
      figureViewer.querySelector(".figure-credit span").textContent = link.dataset.figure;
      figureViewer.querySelector(".figure-credit a").href = link.href;
      const thumbnails = link.querySelectorAll("img");
      const images = Array.from(thumbnails, (image) => {
        const full = new Image();
        full.alt = image.alt;
        if (thumbnails.length === 1) {
          full.onload = () => full.style.setProperty("--figure-ratio", full.naturalWidth / full.naturalHeight);
        }
        if (image.dataset.fullSrc) {
          full.onerror = () => {
            full.onerror = null;
            full.src = image.src;
          };
        }
        full.src = image.dataset.fullSrc || image.src;
        return full;
      });
      panels.replaceChildren(...images);
      setZoom(false);
      figureViewer.showModal();
      figureViewer.scrollTop = 0;
    });
  });
  figureViewer.addEventListener("click", (event) => {
    if (event.target === figureViewer) figureViewer.close();
  });
}

// Each publication can show one panel at a time. Native buttons also support Enter and Space.
document.querySelectorAll(".paper-info .links").forEach((links) => {
  const controls = links.querySelectorAll("button[aria-controls]");
  controls.forEach((button) => {
    button.addEventListener("click", () => {
      controls.forEach((control) => {
        const panel = document.getElementById(control.getAttribute("aria-controls"));
        const open = control === button && panel.hidden;
        control.setAttribute("aria-expanded", String(open));
        panel.hidden = !open;
        panel.classList.toggle("open", open);
      });
    });
  });
});

$(document).ready(function () {
  $("a").removeClass("waves-effect waves-light");

  // bootstrap-toc
  if ($("#toc-sidebar").length) {
    // remove related publications years from the TOC
    $(".publications h2").each(function () {
      $(this).attr("data-toc-skip", "");
    });
    var navSelector = "#toc-sidebar";
    var $myNav = $(navSelector);
    Toc.init($myNav);
    $("body").scrollspy({
      target: navSelector,
    });
  }

  // add css to jupyter notebooks
  const cssLink = document.createElement("link");
  cssLink.href = "../css/jupyter.css";
  cssLink.rel = "stylesheet";
  cssLink.type = "text/css";

  let theme = determineComputedTheme();

  $(".jupyter-notebook-iframe-container iframe").each(function () {
    $(this).contents().find("head").append(cssLink);

    if (theme == "dark") {
      $(this).bind("load", function () {
        $(this).contents().find("body").attr({
          "data-jp-theme-light": "false",
          "data-jp-theme-name": "JupyterLab Dark",
        });
      });
    }
  });
});

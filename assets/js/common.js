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
    const sections = document.querySelectorAll(".paper-info, .academic-row, .home h2[id]");
    const section = Array.from(sections).find(visible);
    const cv = document.querySelector(".cv-index [aria-current]");
    target.hash = section?.id || cv?.hash || "";
  }
  languageLink.href = target.href;
});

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

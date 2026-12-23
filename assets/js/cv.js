(() => {
  const menu = document.querySelector(".cv-index");
  const select = menu.querySelector("select");
  const links = Array.from(menu.querySelectorAll("li a"));
  const sections = links.map((link) => document.getElementById(link.hash.slice(1)));
  select.hidden = false;
  select.addEventListener("change", () => {
    if (select.value) {
      if (location.hash === "#" + select.value) document.getElementById(select.value).scrollIntoView();
      else location.hash = select.value;
    }
    select.value = "";
  });

  // Keep the selected anchor active when several short sections share the final viewport.
  let current;
  function syncSection() {
    const threshold = select.offsetWidth ? 160 : 115;
    const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
    let index = 0;
    for (const [i, section] of sections.entries()) {
      const top = section.getBoundingClientRect().top;
      if (top <= threshold) index = i;
      if (atBottom && top >= 65 && location.hash === links[i].hash) {
        index = i;
        break;
      }
      if (atBottom && i === sections.length - 1) index = i;
    }
    if (current === links[index]) return;
    current?.removeAttribute("aria-current");
    current = links[index];
    current.setAttribute("aria-current", "location");
  }
  window.addEventListener("scroll", syncSection, { passive: true });
  window.addEventListener("resize", syncSection);
  window.addEventListener("hashchange", syncSection);
  syncSection();
})();

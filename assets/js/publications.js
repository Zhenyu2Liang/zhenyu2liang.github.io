(() => {
  const tools = document.querySelector(".paper-tools");
  const search = tools.querySelector("input");
  const buttons = tools.querySelectorAll("[data-filter]");
  const empty = document.querySelector(".no-papers");
  const status = document.querySelector(".directory [role=status]");
  const normalize = (str) => str.toLowerCase().replace(/[-–\s]+/g, "");
  const papers = Array.from(document.querySelectorAll(".paper-list .paper-info"), (info) => {
    const fields = Array.from(info.querySelectorAll(".title, .author, .periodical"), (field) => field.textContent);
    fields.push(info.closest(".paper-entry").id, info.dataset.topic, info.querySelector(".title a")?.href);
    return { row: info.closest("li"), type: info.dataset.type, year: info.dataset.year, text: normalize(fields.join("|")) };
  });
  const years = document.querySelectorAll(".paper-list h2.bibliography");
  const language = document.getElementById("language-toggle");
  const params = new URLSearchParams(location.search);
  search.value = params.get("q") || "";
  let filter = Array.from(buttons).find((button) => button.dataset.filter === params.get("type"))?.dataset.filter || "all";

  function filteredUrl(href) {
    const url = new URL(href);
    if (filter === "all") url.searchParams.delete("type");
    else url.searchParams.set("type", filter);
    if (search.value) url.searchParams.set("q", search.value);
    else url.searchParams.delete("q");
    return url;
  }

  function update() {
    const terms = search.value.trim().toLowerCase().split(/\s+/).map(normalize);
    const counts = { all: 0 };
    let visible = 0;
    for (const { row, type, year, text } of papers) {
      // A DOI or citation key can refer to a different year than the published issue.
      const matches = terms.every((term) => (/^(19|20)\d{2}$/.test(term) ? year === term : text.includes(term)));
      if (matches) {
        counts.all++;
        counts[type] = (counts[type] || 0) + 1;
      }
      row.hidden = !matches || (filter !== "all" && type !== filter);
      if (!row.hidden) visible++;
    }
    for (const button of buttons) {
      button.setAttribute("aria-pressed", String(button.dataset.filter === filter));
      button.querySelector("span").textContent = counts[button.dataset.filter] || 0;
    }
    for (const year of years) {
      const list = year.nextElementSibling;
      year.hidden = list.hidden = !list.querySelector("li:not([hidden])");
    }
    empty.hidden = visible > 0;
    status.textContent =
      document.documentElement.lang === "zh-CN" ? "共 " + visible + " 篇论文" : visible + (visible === 1 ? " publication" : " publications");
    if (language) language.href = filteredUrl(language.href).href;
  }

  function applyFilters() {
    update();
    if (location.protocol === "file:") return;
    const url = filteredUrl(location.href);
    // A hidden paper anchor would undo the filter on the next page load.
    if (document.querySelector("li[hidden] .paper-entry:target")) url.hash = "";
    if (url.href !== location.href) history.replaceState(history.state, "", url);
  }

  function reset() {
    search.value = "";
    filter = "all";
    applyFilters();
  }

  for (const button of buttons) {
    button.addEventListener("click", () => {
      filter = button.dataset.filter;
      applyFilters();
    });
  }
  search.addEventListener("input", applyFilters);
  empty.querySelector("button").addEventListener("click", () => {
    reset();
    search.focus();
  });
  // A link from the homepage must also work after a filtered list is restored.
  function revealTarget() {
    const target = document.querySelector(".paper-entry:target");
    if (target?.closest("li[hidden]")) {
      reset();
      target.scrollIntoView();
    }
  }
  window.addEventListener("hashchange", revealTarget);
  window.addEventListener("pageshow", revealTarget);
  update();
  tools.hidden = false;
})();

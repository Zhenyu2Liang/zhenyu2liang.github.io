module.exports = {
  content: ["_site/**/*.html", "_site/**/*.js"],
  css: ["_site/assets/css/*.css"],
  output: "_site/assets/css/",
  safelist: {
    standard: ["open", "show", "active", "table-dark", "transition", "dark", "light", "system"],
    greedy: [/data-theme/],
  },
  skippedContentGlobs: ["_site/assets/**/*.html"],
};

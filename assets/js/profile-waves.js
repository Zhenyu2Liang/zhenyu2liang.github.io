// A bundle of smooth curves with moving points on the same surface.
(() => {
  const wave = document.querySelector(".profile-waves");
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (!wave || !window.IntersectionObserver) return;

  const [lines, dots] = wave.querySelectorAll("path");
  const tau = 2 * Math.PI;
  let frame, previous, visible;
  let time = 0;

  // The two frequencies move the folds and change their width independently.
  function height(u, v) {
    const phase = tau * u - time * 0.44;
    return 184 + 56 * Math.cos(phase + v * 0.8) + 56 * v * Math.sin(phase * 1.45 + time * 0.91);
  }

  function draw() {
    let paths = "";
    for (let i = 0; i <= 26; i++) {
      const v = i / 13 - 1;
      // Quadratic segments meet at the midpoint of consecutive controls.
      paths += "M0 " + height(0, v).toFixed(1);
      let y = height(30 / 840, v);
      for (let x = 30; x < 840; x += 60) {
        const next = height((x + 60) / 840, v);
        paths += `Q${x} ${y.toFixed(1)} ${x + 30} ${((y + next) / 2).toFixed(1)}`;
        y = next;
      }
    }
    lines.setAttribute("d", paths);
    let points = "";
    for (let i = 0; i < 6; i++) {
      const u = (i / 6 + time * 0.034) % 1;
      const v = ((i * 11) % 27) / 13 - 1;
      const r = (3.8 * Math.min(1, (1 - u) * 14)).toFixed(1);
      points += `M${(u * 840).toFixed(1)} ${height(u, v).toFixed(1)}m-${r} 0a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 -${2 * r} 0`;
    }
    dots.setAttribute("d", points);
  }

  function animate(now) {
    if (now - previous >= 1000 / 30) {
      time += Math.min(now - previous, 100) / 1000;
      previous = now;
      draw();
    }
    frame = requestAnimationFrame(animate);
  }

  function update() {
    cancelAnimationFrame(frame);
    if (visible && !document.hidden && !motion.matches) {
      previous = performance.now();
      draw();
      wave.style.backgroundImage = "none";
      frame = requestAnimationFrame(animate);
    }
  }

  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    update();
  }).observe(wave);
  motion.addEventListener("change", update);
  document.addEventListener("visibilitychange", update);
})();

(() => {
  "use strict";
  const deck = document.getElementById("deck");
  const week = deck?.dataset.week;
  if (!week) return;

  deck.querySelectorAll(".ppt-canvas").forEach((canvas, index) => {
    const agenda = canvas.querySelector(".agenda-slide");
    if (agenda) canvas.classList.add(index === 1 ? "opening-agenda" : "section-agenda-canvas");

    const footer = document.createElement("div");
    footer.className = "course-week-footer";
    footer.textContent = `SMU MiM · Marketing · Week ${week}`;
    footer.setAttribute("aria-hidden", "true");
    canvas.append(footer);

    const number = canvas.querySelector(".slide-number");
    if (number) number.textContent = String(index + 1);
  });
})();

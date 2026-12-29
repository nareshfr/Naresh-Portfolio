const hero = document.querySelector(".hero");
const film = document.querySelector("#hero-film");
const toggle = document.querySelector("#motion-toggle");
const motion = matchMedia("(prefers-reduced-motion: reduce)");

let requested = !motion.matches && !navigator.connection?.saveData;
let inView = false;
let queued = false;

function updateControl() {
  const playing = requested && !film.paused;
  toggle.querySelector(".motion-text").textContent = playing ? "Pause preview" : "Play preview";
  toggle.firstElementChild.textContent = playing ? "Ⅱ" : "▶";
}

function syncFilm() {
  if (requested && inView && !document.hidden) {
    if (!film.src) film.src = film.dataset.src;
    film.play().catch(() => {
      requested = false;
      updateControl();
    });
  } else {
    film.pause();
    updateControl();
  }
}

film.addEventListener("playing", () => {
  film.classList.add("playing");
  updateControl();
});
film.addEventListener("pause", updateControl);
film.addEventListener("error", () => {
  film.classList.remove("playing");
  toggle.hidden = true;
});
toggle.hidden = false;
toggle.addEventListener("click", () => {
  requested = film.paused;
  syncFilm();
});
document.addEventListener("visibilitychange", syncFilm);
motion.addEventListener("change", () => {
  requested = !motion.matches && !navigator.connection?.saveData;
  if (motion.matches) {
    hero.style.removeProperty("--scene-drift");
    hero.style.removeProperty("--mark-drift");
    film.classList.remove("playing");
  }
  syncFilm();
});
new IntersectionObserver(([entry]) => {
  inView = entry.isIntersecting;
  syncFilm();
}, { threshold: .2 }).observe(hero);

window.addEventListener("scroll", () => {
  if (motion.matches || !inView || queued) return;
  queued = true;
  requestAnimationFrame(() => {
    const distance = Math.min(scrollY, hero.offsetHeight);
    hero.style.setProperty("--scene-drift", distance * .14 + "px");
    hero.style.setProperty("--mark-drift", distance * .27 + "px");
    queued = false;
  });
}, { passive: true });

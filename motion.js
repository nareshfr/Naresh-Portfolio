import Lenis from "./vendor/lenis/lenis.mjs";
import { heroBackground } from "./content/site.js";

export const pageScroll = new Lenis({
  autoRaf: true,
  anchors: true,
  lerp: 0.095,
  stopInertiaOnNavigate: true
});

const motion = matchMedia("(prefers-reduced-motion: reduce)");

function initReveals() {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.remove("reveal-pending");
      observer.unobserve(entry.target);
    }
  }, { rootMargin: "0px 0px -8% 0px", threshold: .04 });

  for (const target of document.querySelectorAll("[data-reveal]")) {
    if (target.getBoundingClientRect().top < innerHeight) continue;
    target.classList.add("reveal-pending");
    observer.observe(target);
  }
}

function initHeroBackground({ image, video }) {
  if (!image && !video) return;
  const scene = document.querySelector(".hero-scene");
  const poster = document.querySelector(".hero-poster");
  const film = document.querySelector("#hero-film");
  const toggle = document.querySelector("#motion-toggle");

  scene.hidden = false;
  if (image) {
    poster.src = image;
    poster.hidden = false;
    poster.addEventListener("error", () => { poster.hidden = true; });
  }
  if (!video) return;

  let requested = !motion.matches && !navigator.connection?.saveData;
  let inView = false;

  function updateControl() {
    const playing = !film.paused;
    toggle.querySelector(".motion-text").textContent = playing ? "Pause preview" : "Play preview";
    toggle.firstElementChild.textContent = playing ? "Ⅱ" : "▶";
  }

  function syncFilm() {
    if (requested && inView && !document.hidden) {
      if (!film.src) film.src = video;
      film.play().catch(updateControl);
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
  updateControl();
  toggle.addEventListener("click", () => {
    requested = film.paused;
    syncFilm();
  });
  document.addEventListener("visibilitychange", syncFilm);
  motion.addEventListener("change", () => {
    requested = !motion.matches && !navigator.connection?.saveData;
    if (motion.matches) film.classList.remove("playing");
    syncFilm();
  });
  new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    syncFilm();
  }).observe(scene);
}

initHeroBackground(heroBackground);

// The featured panel is rendered by main.js before it gets measured.
requestAnimationFrame(initReveals);

const researchFilm = document.querySelector(".tg-film-player video");
const playFilm = document.querySelector(".tg-film-play");

researchFilm.controls = false;
playFilm.hidden = false;

playFilm.addEventListener(
  "click",
  () => {
    playFilm.hidden = true;
    researchFilm.controls = true;
    researchFilm.focus({ preventScroll: true });
    researchFilm.play().catch(() => {
      // The native controls allow the visitor to retry playback.
    });
  },
  { once: true }
);

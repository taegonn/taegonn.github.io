(() => {
  const gallery = document.querySelector(".tg-portrait-gallery");
  if (!gallery) return;

  const track = gallery.querySelector(".tg-portrait-track");
  const slides = Array.from(track.children);
  if (slides.length < 2) return;

  const controls = gallery.querySelector(".tg-photo-controls");
  const count = controls.querySelector(".tg-photo-count");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let current = 0;
  let scrollTimer;

  function updateCount(index) {
    if (index === current) return;
    current = index;
    count.textContent = `${current + 1} / ${slides.length}`;
  }

  function show(index) {
    const next = (index + slides.length) % slides.length;
    const adjacent = Math.abs(current - next) === 1;
    window.clearTimeout(scrollTimer);
    updateCount(next);
    track.scrollTo({
      left: slides[next].offsetLeft - slides[0].offsetLeft,
      behavior: adjacent && !reducedMotion.matches ? "smooth" : "auto",
    });
  }

  controls.querySelector(".tg-photo-prev").addEventListener("click", () => show(current - 1));
  controls.querySelector(".tg-photo-next").addEventListener("click", () => show(current + 1));
  gallery.addEventListener("keydown", (event) => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    const destinations = { ArrowLeft: current - 1, ArrowRight: current + 1, Home: 0, End: slides.length - 1 };
    if (!Object.hasOwn(destinations, event.key)) return;
    event.preventDefault();
    show(destinations[event.key]);
  });

  // A touch swipe or a trackpad scroll can change the slide without using the buttons.
  track.addEventListener(
    "scroll",
    () => {
      window.clearTimeout(scrollTimer);
      scrollTimer = window.setTimeout(() => {
        const index = Math.round(track.scrollLeft / track.clientWidth);
        updateCount(Math.max(0, Math.min(slides.length - 1, index)));
      }, 120);
    },
    { passive: true }
  );

  track.classList.add("has-photo-controls");
  controls.hidden = false;
})();

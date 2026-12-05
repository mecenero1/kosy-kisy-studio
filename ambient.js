const film = document.querySelector('.closing-film');
const toggle = document.querySelector('.film-toggle');
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
let enabled = !reduce.matches;
let visible = false;

function syncFilm() {
  toggle.textContent = enabled ? 'Приостановить фон' : 'Включить видеофон';
  if (!enabled || !visible || document.hidden) {
    film.pause();
    return;
  }
  film.play().catch(error => {
    if (error.name === 'AbortError') return;
    enabled = false;
    toggle.textContent = 'Включить видеофон';
  });
}

toggle.hidden = false;
toggle.addEventListener('click', () => {
  enabled = !enabled;
  syncFilm();
});
reduce.addEventListener('change', () => {
  enabled = !reduce.matches;
  syncFilm();
});
document.addEventListener('visibilitychange', syncFilm);
new IntersectionObserver(([entry]) => {
  visible = entry.isIntersecting;
  syncFilm();
}).observe(film);

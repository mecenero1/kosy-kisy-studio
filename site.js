const video = document.querySelector('#neon-video');
const control = document.querySelector('.motion-control');
if (video && control) {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let manuallyPaused = false;
  let visible = false;
  video.controls = false;
  control.hidden = false;
  function refreshControl() {
    control.textContent = video.paused ? 'Включить анимацию' : 'Пауза анимации';
  }
  function play() {
    video.play().catch(refreshControl);
  }
  control.addEventListener('click', () => {
    if (video.paused) {
      manuallyPaused = false;
      play();
    } else {
      manuallyPaused = true;
      video.pause();
    }
  });
  video.addEventListener('play', refreshControl);
  video.addEventListener('pause', refreshControl);
  video.addEventListener('error', () => { control.hidden = true; });
  reducedMotion.addEventListener('change', () => {
    if (reducedMotion.matches) video.pause();
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) video.pause();
    else if (visible && !manuallyPaused && !reducedMotion.matches) play();
  });
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible && !manuallyPaused && !reducedMotion.matches && !document.hidden) play();
    else video.pause();
  }, { threshold: 0.1 });
  observer.observe(video);
  refreshControl();
}

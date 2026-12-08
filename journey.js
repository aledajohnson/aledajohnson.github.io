const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const scenes = document.querySelectorAll('.scene');
let frame = 0;

function paintScenes() {
  frame = 0;

  for (const scene of scenes) {
    const stage = scene.firstElementChild;
    const travel = scene.offsetHeight - stage.offsetHeight;
    const top = scene.getBoundingClientRect().top;
    const progress = travel > 0 ? Math.min(1, Math.max(0, -top / travel)) : 0;
    scene.style.setProperty('--travel', progress.toFixed(4));
  }
}

function schedulePaint() {
  if (!frame && !reducedMotion.matches) {
    frame = requestAnimationFrame(paintScenes);
  }
}

function updateMotion() {
  document.documentElement.classList.toggle('with-motion', !reducedMotion.matches);
  schedulePaint();
}

window.addEventListener('scroll', schedulePaint, { passive: true });
window.addEventListener('resize', schedulePaint, { passive: true });
reducedMotion.addEventListener('change', updateMotion);
updateMotion();

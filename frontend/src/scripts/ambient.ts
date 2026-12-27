// Plays each clip without sound while it is in view, with a button to stop it. Without this script,
// or when the reader has asked for less motion, a clip keeps its still picture and the browser's
// ordinary controls.
import { calm, isShown, onChosen } from './shown';

const SIGNS = { Pause: 'M3 2h4v12H3zM9 2h4v12H9z', Play: 'M4 2l10 6-10 6z' };

document.querySelectorAll<HTMLVideoElement>('.clip video').forEach((video) => {
  const reveal = () => {
    if (isShown(video) && video.dataset.poster) {
      video.poster = video.dataset.poster;
      delete video.dataset.poster;
    }
  };
  if (calm) {
    onChosen(reveal);
    return;
  }

  let paused = false; // by the reader, as opposed to by scrolling away
  let inView = false;
  const button = document.createElement('button');
  button.type = 'button';

  const update = () => {
    reveal();
    const action = paused ? 'Play' : 'Pause';
    button.innerHTML = `<svg viewBox="0 0 16 16" aria-hidden="true"><path d="${SIGNS[action]}"/></svg>`;
    button.setAttribute('aria-label', `${action} the video: ${video.getAttribute('aria-label') ?? ''}`);
    if (inView && !paused && isShown(video)) {
      // A browser may refuse to play, for instance to save power. The reader then gets a play button.
      video.play().catch((error: DOMException) => {
        if (error.name === 'NotAllowedError') {
          paused = true;
          update();
        }
      });
    } else {
      video.pause();
    }
  };

  button.addEventListener('click', () => {
    paused = !paused;
    update();
  });
  video.removeAttribute('controls');
  video.after(button);
  update();
  onChosen(update);

  new IntersectionObserver(
    (entries) => {
      inView = entries.at(-1)!.isIntersecting;
      update();
    },
    { threshold: 0.35 },
  ).observe(video);
});

// Plays the clips marked data-ambient while they are in view. Without this script,
// or when the reader has asked for less motion, each clip keeps its still picture
// and the browser's ordinary controls.
const calm = matchMedia('(prefers-reduced-motion: reduce)');

if (!calm.matches) {
  document.querySelectorAll<HTMLVideoElement>('video[data-ambient]').forEach((video) => {
    let paused = false; // by the reader, as opposed to by scrolling away
    let inView = false;

    const button = document.createElement('button');
    button.type = 'button';
    const label = video.getAttribute('aria-label') ?? '';

    const update = () => {
      const run = inView && !paused;
      button.textContent = paused ? 'Play' : 'Pause';
      button.setAttribute('aria-label', `${button.textContent} the video: ${label}`);
      if (run) {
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

    new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        update();
      },
      { threshold: 0.4 },
    ).observe(video);
  });
}

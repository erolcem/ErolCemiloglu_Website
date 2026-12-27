// Fills the bars of a measured result once they are in view. A bar that stands for seconds takes that
// many seconds, so the reader can feel the difference. The figures themselves are always visible.
import { calm, isShown, onChosen } from './shown';

if (!calm) {
  document.querySelectorAll<HTMLElement>('.measure').forEach((measure) => {
    const bars = measure.querySelectorAll<SVGElement>('[data-seconds]');
    const run = () =>
      bars.forEach((bar) => {
        bar.getAnimations().forEach((animation) => animation.cancel());
        bar.animate({ transform: ['scaleX(0)', 'scaleX(1)'] }, { duration: Number(bar.dataset.seconds) * 1000 });
      });

    const note = measure.querySelector<HTMLElement>('.timed');
    if (note) {
      note.hidden = false;
      note.querySelector('button')!.addEventListener('click', run);
    }

    let inView = false;
    let ran = false;
    const update = () => {
      if (!isShown(measure)) ran = false;
      else if (inView && !ran) {
        ran = true;
        run();
      }
    };
    onChosen(update);
    new IntersectionObserver(
      (entries) => {
        inView = entries.at(-1)!.isIntersecting;
        update();
      },
      { threshold: 0.5 },
    ).observe(measure);
  });
}

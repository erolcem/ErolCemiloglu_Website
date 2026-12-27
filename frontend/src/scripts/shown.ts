// What the scripts share. The viewer keeps one panel for each project and shows one of them,
// so whatever lies in another panel must wait until its project is chosen.
export const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

export function isShown(element: Element) {
  const panel = element.closest('.panel');
  return !panel || panel.classList.contains('on');
}

const CHOSEN = 'project-chosen';
export const announceChoice = () => document.dispatchEvent(new Event(CHOSEN));
export const onChosen = (react: () => void) => document.addEventListener(CHOSEN, react);

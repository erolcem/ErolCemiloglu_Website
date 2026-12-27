// Chooses which project the viewer shows. Without this script the first one stays on the screen,
// and the list still leads to every project.
import { announceChoice } from './shown';

const names = [...document.querySelectorAll<HTMLElement>('.names li')];
const panels = [...document.querySelectorAll<HTMLElement>('.panel')];
const list = document.querySelector<HTMLElement>('.names')!;
const screen = document.querySelector<HTMLElement>('.screen')!;
// The same width as in global.css.
const wide = matchMedia('(min-width: 50rem)');
const REST = 80; // milliseconds for which the pointer must stay, so that crossing the list changes nothing

let chosen = 0;
function choose(index: number) {
  if (index === chosen) return;
  chosen = index;
  [names, panels].forEach((group) => group.forEach((item, i) => item.classList.toggle('on', i === index)));
  announceChoice();
}

names.forEach((name, index) => {
  let timer: ReturnType<typeof setTimeout>;
  name.addEventListener('pointerenter', (event) => {
    if (event.pointerType === 'mouse' && wide.matches) timer = setTimeout(() => choose(index), REST);
  });
  name.addEventListener('pointerleave', () => clearTimeout(timer));
  name.addEventListener('focusin', () => wide.matches && choose(index));
  // The chosen clip is the one that grows into the project's page.
  name.addEventListener('click', () => choose(index));
});

function follow() {
  if (wide.matches) return;
  const top = screen.getBoundingClientRect().bottom;
  const box = list.getBoundingClientRect();
  const room = innerHeight - top;
  // The line that chooses moves down the page with the reader, so that the last projects reach it too.
  const share = Math.min(1, Math.max(0, (top - box.top) / Math.max(1, box.height - room)));
  const line = top + 24 + share * (room - 48);
  choose(Math.max(0, names.findLastIndex((name) => name.getBoundingClientRect().top <= line)));
}
addEventListener('scroll', follow, { passive: true });
wide.addEventListener('change', follow);

// A reader who comes back from a project finds it still chosen.
const from = document.referrer && new URL(document.referrer);
if (wide.matches && from && from.origin === location.origin) {
  choose(Math.max(0, names.findIndex((name) => name.dataset.page === from.pathname)));
}
follow();
document.documentElement.classList.add('ready');

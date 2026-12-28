// Chooses which project the viewer shows. Without this script the first one stays on the screen,
// and the list still leads to every project.
import { announceChoice } from './shown';

const names = [...document.querySelectorAll<HTMLElement>('.names li')];
const panels = [...document.querySelectorAll<HTMLElement>('.panel')];
const screen = document.querySelector<HTMLElement>('.screen')!;
// The same width as in global.css.
const wide = matchMedia('(min-width: 50rem)');
const REST = 80; // milliseconds for which the pointer must stay, so that crossing the list changes nothing
const ARRIVED = 60; // pixels below the screen at which the next name counts as having reached it

let chosen = 0;
// Whether the press that is under way was made without a mouse, on a name that was not chosen yet.
let newlyTapped = false;
function choose(index: number) {
  if (index === chosen) return;
  chosen = index;
  [names, panels].forEach((group) => group.forEach((item, i) => item.classList.toggle('on', i === index)));
  announceChoice();
}

// A finger cannot rest on a name, so on a wide touch screen the first tap shows a project and the
// second opens it. The press is noted when it begins, because the focus that follows it already chooses.
names.forEach((name, index) => {
  let timer: ReturnType<typeof setTimeout>;
  name.addEventListener('pointerenter', (event) => {
    if (event.pointerType === 'mouse' && wide.matches) timer = setTimeout(() => choose(index), REST);
  });
  name.addEventListener('pointerleave', () => clearTimeout(timer));
  name.addEventListener('focusin', () => wide.matches && choose(index));
  name.addEventListener('pointerdown', (event) => {
    newlyTapped = event.pointerType !== 'mouse' && wide.matches && index !== chosen;
  });
  name.addEventListener('click', (event) => {
    // A click from the keyboard has a detail of 0 and opens the project at once.
    if (newlyTapped && event.detail > 0) event.preventDefault();
    newlyTapped = false;
    // The chosen clip is the one that grows into the project's page.
    choose(index);
  });
});

// On a phone the project whose name has reached the screen is the one that it shows.
function follow() {
  if (wide.matches) return;
  const line = screen.getBoundingClientRect().bottom + ARRIVED;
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

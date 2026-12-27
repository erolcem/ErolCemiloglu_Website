// Examines the finished site in dist/ and fails the build if anything is wrong with it.
// A failed build is never published, so the previous version stays online.
import { existsSync, globSync, readFileSync, statSync } from 'node:fs';
import { basename, join } from 'node:path';
import { parse } from 'node-html-parser';
import sharp from 'sharp';
import { readContent } from './read-content.mjs';

const DIST = 'dist';
const MAX_FILE_MB = 3;
const problems = [];

// The editing form in dist/admin is a program of its own, which no visitor is led to.
const files = globSync(`${DIST}/**/*`).filter((file) => statSync(file).isFile() && !file.startsWith(join(DIST, 'admin')));
const pages = files.filter((file) => file.endsWith('.html'));
const config = JSON.parse(readFileSync('vercel.json', 'utf8'));
const origin = /site: '(.+?)'/.exec(readFileSync('astro.config.mjs', 'utf8'))[1];

// Finds the file behind an address, as the host does with its cleanUrls setting.
function fileFor(path) {
  const clean = decodeURIComponent(path);
  const candidates = clean === '/' ? ['/index.html'] : [clean, `${clean}.html`];
  return candidates.map((candidate) => join(DIST, candidate)).find((file) => existsSync(file) && statSync(file).isFile());
}

const parsed = new Map(pages.map((page) => [page, parse(readFileSync(page, 'utf8'))]));

if (pages.length === 0) problems.push('dist/ holds no pages.');

const seen = new Map();
for (const [page, html] of parsed) {
  const report = (text) => problems.push(`${page}: ${text}`);
  const meta = (name) => html.querySelector(`meta[name="${name}"], meta[property="${name}"]`)?.getAttribute('content');

  // Every page describes itself, and no two pages in the same words.
  for (const [what, value] of [
    ['title', html.querySelector('title')?.text],
    ['description', meta('description')],
  ]) {
    if (!value) report(`it has no ${what}.`);
    else if (seen.has(value)) report(`it has the same ${what} as ${seen.get(value)}.`);
    else seen.set(value, page);
  }
  if (html.querySelectorAll('h1').length !== 1) report('it needs exactly one h1.');
  const preview = meta('og:image') && fileFor(new URL(meta('og:image')).pathname);
  const { width, height } = preview ? await sharp(preview).metadata() : {};
  if (width !== 1200 || height !== 630) report('it has no preview picture of 1200 x 630 pixels.');

  // Pictures and videos are described in words.
  for (const image of html.querySelectorAll('img')) {
    if (image.getAttribute('alt') === undefined) report(`the picture ${image.getAttribute('src')} has no alt text.`);
  }
  for (const video of html.querySelectorAll('video')) {
    if (!video.getAttribute('aria-label')) report(`the video ${video.querySelector('source')?.getAttribute('src')} has no description.`);
  }

  // The content security policy refuses scripts and styles written into the page.
  for (const script of html.querySelectorAll('script:not([src])')) {
    if (script.getAttribute('type') !== 'application/ld+json') report('it holds an inline script.');
  }
  if (html.querySelector('style, [style]')) report('it holds an inline style.');

  // Every address within the site leads somewhere.
  const addresses = [
    ...html.querySelectorAll('[href]').map((el) => el.getAttribute('href')),
    ...html.querySelectorAll('[src]').map((el) => el.getAttribute('src')),
    ...html.querySelectorAll('[poster]').map((el) => el.getAttribute('poster')),
    ...html.querySelectorAll('[srcset]').flatMap((el) =>
      el.getAttribute('srcset').split(',').map((part) => part.trim().split(/\s+/)[0]),
    ),
    meta('og:image'),
  ].filter((address) => address !== undefined);
  for (const address of addresses) {
    if (address === '' || address === '#') {
      report('it holds an empty link.');
      continue;
    }
    if (address.startsWith('data:')) continue;
    const url = new URL(address, `${origin}/${page.slice(DIST.length + 1)}`);
    if (url.origin !== origin) continue;
    const target = address.startsWith('#') ? page : fileFor(url.pathname);
    if (!target) report(`the link ${address} leads nowhere.`);
    else if (url.hash && !parsed.get(target)?.getElementById(decodeURIComponent(url.hash.slice(1)))) {
      report(`the link ${address} names a part of the page that does not exist.`);
    }
  }
}

// A redirect must lead to a page, and must not hide one.
for (const { source, destination } of config.redirects) {
  if (destination.startsWith('/') && !fileFor(destination)) problems.push(`vercel.json: ${destination} does not exist.`);
  if (fileFor(source)) problems.push(`vercel.json: the redirect from ${source} hides a page.`);
}

// No page leads to a repository that scripts/repos.mjs found closed to visitors.
const repos = JSON.parse(readFileSync('src/repos.json', 'utf8'));
for (const name of Object.keys(repos).filter((key) => repos[key].missing)) {
  for (const [page, html] of parsed) {
    if (html.querySelector(`a[href^="https://github.com/${name}"]`)) problems.push(`${page}: visitors cannot open ${name}.`);
  }
}

// Nothing unfinished and nothing secret leaves the building.
const content = readContent();
const needs = content.flatMap((entry) => entry.needs);
const forbidden = [
  [/\b(TODO|FIXME|TBA|TBC|lorem ipsum|coming soon)\b/i, 'unfinished text'],
  [/service_role|sb_secret_/i, 'a trace of a database key'],
  [/eyJ[\w-]{10,}\.eyJ[\w-]{10,}/, 'something that looks like an access token'],
  [/-----BEGIN [A-Z ]*PRIVATE KEY-----/, 'a private key'],
];
for (const file of files.filter((name) => /\.(html|js|css|txt|xml|json|svg)$/.test(name))) {
  const text = readFileSync(file, 'utf8');
  for (const [pattern, name] of forbidden) {
    const match = pattern.exec(text);
    if (match) problems.push(`${file}: it holds ${name} ("${match[0].slice(0, 24)}").`);
  }
}
for (const [page, html] of parsed) {
  const text = html.text.replace(/\s+/g, ' ');
  // A note of a few ordinary words may stand on a page by chance, so only a longer one gives itself away.
  for (const need of needs.filter((note) => note.trim().split(/\s+/).length > 4)) {
    if (text.includes(need.replace(/\s+/g, ' '))) problems.push(`${page}: it shows the private note "${need}"`);
  }
}
const published = new Set(content.filter(({ data }) => !data.draft).map(({ data }) => data.title));
for (const { file, data } of content) {
  if (!data.draft) continue;
  const built = `${DIST}/${file.includes('/posts/') ? 'blog' : 'work'}/${basename(file, '.md')}.html`;
  if (/\/(work|posts)\//.test(file) && existsSync(built)) problems.push(`${built}: this page is a draft.`);
  if (published.has(data.title)) continue;
  // A list, a link or a heading would name it by its title alone, whereas a sentence may use the same words.
  for (const [page, html] of parsed) {
    if (html.querySelectorAll('h1, h2, h3, a, button, strong').some((el) => el.text.trim() === data.title)) problems.push(`${page}: it names the draft "${data.title}".`);
  }
}

// A phone hides the time and place of a recording in the file. This repository is public, so none may enter it.
for (const file of globSync('src/assets/**/*').filter((name) => statSync(name).isFile())) {
  if (/\.(mp4|mov)$/i.test(file)) {
    const text = readFileSync(file, 'latin1');
    if (/\xa9xyz|ISO6709|com\.apple\.quicktime/.test(text)) problems.push(`${file}: it may reveal where it was recorded.`);
  } else if (/\.(jpe?g|png|webp|avif|tiff?|heic)$/i.test(file)) {
    const { exif, xmp } = await sharp(file).metadata();
    if (exif || xmp) problems.push(`${file}: it may reveal where and when it was taken.`);
  }
}

for (const file of files) {
  const size = statSync(file).size / 1e6;
  if (size > MAX_FILE_MB) problems.push(`${file}: ${size.toFixed(1)} MB is more than the limit of ${MAX_FILE_MB} MB.`);
}

if (problems.length > 0) {
  console.error(`\nThe site was not accepted, for ${problems.length} reason(s):\n`);
  for (const problem of problems) console.error(`  - ${problem}`);
  process.exit(1);
}
const waiting = needs.length > 0 ? ` ${needs.length} notes still wait for Erol: npm run needs.` : '';
console.log(`\nChecked ${pages.length} pages: every internal link works and nothing unfinished is shown.${waiting}`);

// Asks GitHub for the language and last change of each repository named in src/content/work.
// If GitHub does not answer, the values already in src/repos.json stay, and the build goes on.
import { readFileSync, writeFileSync } from 'node:fs';
import { readContent } from './read-content.mjs';

const FILE = 'src/repos.json';
const stored = JSON.parse(readFileSync(FILE, 'utf8'));
const names = readContent().flatMap(({ data }) => data.repo ?? []);

const entries = await Promise.all(
  names.map(async (name) => {
    try {
      const answer = await fetch(`https://api.github.com/repos/${name}`, {
        headers: { Accept: 'application/vnd.github+json' },
        signal: AbortSignal.timeout(5000),
      });
      if (answer.status === 404) {
        console.warn(`${name}: visitors cannot open this repository, so its link is left out.`);
        return [name, { missing: true }];
      }
      if (!answer.ok) throw new Error(`answer ${answer.status}`);
      const { language, pushed_at } = await answer.json();
      if (!/^\d{4}-\d{2}/.test(pushed_at)) throw new Error('an answer without a date');
      return [name, { language, changed: pushed_at.slice(0, 7) }];
    } catch (error) {
      console.warn(`${name}: kept the stored values (${error.message}).`);
      return [name, stored[name] ?? {}];
    }
  }),
);
writeFileSync(FILE, `${JSON.stringify(Object.fromEntries(entries), null, 2)}\n`);

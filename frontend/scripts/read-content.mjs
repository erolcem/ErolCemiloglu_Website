import { globSync, readFileSync } from 'node:fs';
import { parse } from 'yaml';

// Every content file, with its front matter and its list of `needs`.
export const readContent = () =>
  globSync('src/content/**/*.md')
    .sort()
    .map((file) => {
      const data = parse(readFileSync(file, 'utf8').split(/^---$/m)[1]) ?? {};
      return { file, data, needs: data.needs ?? [] };
    });

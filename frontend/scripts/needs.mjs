// Lists what each part of the site still needs from Erol: npm run needs
import { readContent } from './read-content.mjs';

for (const { file, needs } of readContent()) {
  if (needs.length === 0) continue;
  console.log(`\n${file}`);
  for (const need of needs) console.log(`  - ${need}`);
}

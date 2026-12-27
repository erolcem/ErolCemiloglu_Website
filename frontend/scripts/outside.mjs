// Visits every address on other sites that the live site links to, and names those that are gone.
// The Monday check runs it. It needs no packages: node scripts/outside.mjs
const SITE = 'https://erolcemiloglu.com';

async function visit(address) {
  for (let attempt = 1; ; attempt++) {
    try {
      return await fetch(address, { headers: { 'User-Agent': 'Mozilla/5.0 (link check)' }, signal: AbortSignal.timeout(20_000) });
    } catch (error) {
      if (attempt === 3) return { status: 0, reason: error.cause?.code ?? error.name };
      await new Promise((go) => setTimeout(go, 10_000));
    }
  }
}
async function read(address) {
  const answer = await visit(address);
  if (!answer.ok) throw new Error(`${address} gave ${answer.status || answer.reason}.`);
  return answer.text();
}
const addressesIn = (xml) => [...xml.matchAll(/<loc>(.+?)<\/loc>/g)].map(([, address]) => address);

const pages = (await Promise.all(addressesIn(await read(`${SITE}/sitemap-index.xml`)).map(read))).flatMap(addressesIn);
const found = new Map(); // Each address, with the pages that link to it.
for (const page of pages) {
  for (const [, link] of (await read(page)).matchAll(/<a\b[^>]*?\shref="(https?:[^"]+)"/g)) {
    const address = link.replaceAll('&#38;', '&').replaceAll('&amp;', '&');
    if (!address.startsWith(SITE)) found.set(address, [...(found.get(address) ?? []), new URL(page).pathname]);
  }
}

// Some sites refuse every program, with answers such as 403, 429 or 999. Only an address that is
// certainly gone is named: one that is not found, or whose site does not exist.
let gone = 0;
for (const [address, from] of found) {
  const { status, reason } = await visit(address);
  if (status !== 404 && status !== 410 && reason !== 'ENOTFOUND') continue;
  gone++;
  console.log(`- ${address} gave "${status || reason}". It is linked from ${from.join(', ')}.`);
}
console.error(`Visited ${found.size} addresses on other sites from ${pages.length} pages; ${gone} are gone.`);
process.exitCode = gone > 0 ? 1 : 0;

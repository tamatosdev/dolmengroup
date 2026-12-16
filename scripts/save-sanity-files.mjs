/**
 * Runs after `next build`. Downloads every Sanity image and video the exported
 * pages use into out/media and points the pages at those copies, so visitors
 * load them from our own server instead of using up the Sanity bandwidth limit.
 */
import { mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const OUT = path.resolve("out");
const PUBLIC_PATH = `${process.env.GITHUB_PAGES === "true" ? "/dolmengroup" : ""}/media`;
const PARALLEL = 8;
const ATTEMPTS = 3;

// In the page data "&" is written as \u0026, in HTML attributes as &amp;.
const SANITY_URL = /https:\/\/cdn\.sanity\.io\/(?:images|files)\/(?:[^\s"'\\<>()]|\\u0026)+/g;
const decode = (url) => url.replaceAll("\\u0026", "&").replaceAll("&amp;", "&");

/** 1a2b-1600x900.jpg?w=1400&fm=webp becomes 1a2b-1600x900-w1400.webp */
function fileName(url) {
  const { pathname, searchParams } = new URL(url);
  const { name, ext } = path.posix.parse(pathname);
  const width = searchParams.get("w");
  const format = searchParams.get("fm");
  return `${name}${width ? `-w${width}` : ""}${format ? `.${format}` : ext}`;
}

async function download(url) {
  for (let attempt = 1; ; attempt++) {
    try {
      const response = await fetch(url);
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      await writeFile(path.join(OUT, "media", fileName(url)), Buffer.from(await response.arrayBuffer()));
      return;
    } catch (error) {
      if (attempt === ATTEMPTS) throw new Error(`Could not download ${url}`, { cause: error });
    }
  }
}

const entries = await readdir(OUT, { recursive: true, withFileTypes: true });
const pages = entries
  .filter((entry) => entry.isFile() && /\.(html|txt)$/.test(entry.name))
  .map((entry) => path.join(entry.parentPath, entry.name));

const urls = new Set();
for (const page of pages) {
  const content = await readFile(page, "utf8");
  const updated = content.replace(SANITY_URL, (match) => {
    const url = decode(match);
    urls.add(url);
    return `${PUBLIC_PATH}/${fileName(url)}`;
  });
  if (updated !== content) await writeFile(page, updated);
}

await mkdir(path.join(OUT, "media"), { recursive: true });
const queue = [...urls];
await Promise.all(
  Array.from({ length: PARALLEL }, async () => {
    for (let url = queue.pop(); url; url = queue.pop()) await download(url);
  }),
);
console.log(`Saved ${urls.size} Sanity files to out/media`);

// Builds static/search-index.json from the docs and developers content.
// Runs before `pnpm dev` and `pnpm build`; dependency-free except gray-matter.
import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';

const root = process.cwd();

const sources = [
  {dir: 'docs', baseUrl: '/docs'},
  {dir: 'developers', baseUrl: '/developers'},
];

function walk(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, {withFileTypes: true})) {
    if (entry.name.startsWith('.')) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(full));
    else if (/\.mdx?$/.test(entry.name)) out.push(full);
  }
  return out;
}

function slugify(text) {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\p{L}\p{N}\s-]/gu, '')
    .replace(/\s+/g, '-');
}

function clean(text) {
  return text
    .replace(/^import\s.+$/gm, '')
    .replace(/^export\s.+$/gm, '')
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/\{[^{}]*\}/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/[*_`>|#]/g, ' ')
    .replace(/&[a-z]+;/gi, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function urlFor(baseUrl, relFile) {
  const withoutExt = relFile.replace(/\.mdx?$/, '').replace(/\\/g, '/');
  const segments = withoutExt.split('/');
  const last = segments[segments.length - 1];
  if (last === 'index') {
    segments.pop();
    return `${baseUrl}/${segments.length ? `${segments.join('/')}/` : ''}`;
  }
  return `${baseUrl}/${withoutExt}`;
}

const entries = [];

for (const source of sources) {
  const dir = path.join(root, source.dir);
  if (!fs.existsSync(dir)) continue;

  for (const file of walk(dir)) {
    const raw = fs.readFileSync(file, 'utf8');
    const {data, content} = matter(raw);
    const title = data.title || path.basename(file, path.extname(file));
    const rel = path.relative(dir, file);
    const url = urlFor(source.baseUrl, rel);

    // Split the page into sections at h2/h3 so results land on the right heading.
    const parts = content.split(/^#{2,3}\s+(.+)$/m);
    const sections = [];
    sections.push({heading: '', body: parts[0]});
    for (let i = 1; i < parts.length; i += 2) {
      sections.push({heading: parts[i].trim(), body: parts[i + 1] || ''});
    }

    for (const section of sections) {
      const text = clean(section.body);
      if (text.length < 40 && section.heading === '') continue;
      const anchor = section.heading ? `#${slugify(section.heading)}` : '';
      entries.push({
        title,
        section: section.heading || 'Overview',
        url: `${url}${anchor}`,
        text: text.slice(0, 1400),
      });
    }
  }
}

const outFile = path.join(root, 'static', 'search-index.json');
fs.mkdirSync(path.dirname(outFile), {recursive: true});
fs.writeFileSync(outFile, JSON.stringify(entries));
console.log(`[search] indexed ${entries.length} sections → static/search-index.json`);

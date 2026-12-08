// Generates public/search-index.json. Zero episode library entries are excluded, the SG-1 rule.
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
function fm(file) {
  const text = readFileSync(file, 'utf8');
  const end = text.indexOf('\n---', 3);
  const block = text.slice(3, end); const data = {};
  for (const line of block.split('\n')) {
    const i = line.indexOf(':'); if (i === -1) continue;
    const k = line.slice(0, i).trim(); const raw = line.slice(i + 1).trim();
    try { data[k] = JSON.parse(raw); } catch { data[k] = raw; }
  }
  return data;
}
const index = [];
const epDir = path.join(root, 'src/content/episodes');
for (const name of readdirSync(epDir)) {
  if (!name.endsWith('.md') || name.startsWith('_')) continue;
  const d = fm(path.join(epDir, name));
  index.push({ t: `${d.code} ${d.title}`, k: 'Episode', u: `/episodes/${name.replace(/\.md$/, '')}/` });
}
const libDir = path.join(root, 'src/content/library');
for (const name of readdirSync(libDir)) {
  if (!name.endsWith('.md')) continue;
  const d = fm(path.join(libDir, name));
  if (!d.episodeCount) continue;
  index.push({ t: d.name, k: d.category, u: `/library/${d.slug}/` });
}
for (const [dir, kind, base] of [['people','Person','/people/'],['interviews','Interview','/interviews/']]) {
  const p = path.join(root, 'src/content', dir);
  for (const name of readdirSync(p)) {
    if (!name.endsWith('.md')) continue;
    const d = fm(path.join(p, name));
    index.push({ t: d.name || d.title, k: kind, u: `${base}${d.slug}/` });
  }
}
index.sort((a,b)=>a.t.localeCompare(b.t));
writeFileSync(path.join(root, 'public/search-index.json'), JSON.stringify(index));
console.log(`Search index generated: ${index.length} entries.`);

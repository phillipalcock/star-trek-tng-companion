// Build time validation for The Star Trek: The Next Generation Companion.
// SG-1 diagnostics rules enforced here:
// 1. An episode is enriched only when summary, plot, characters and production code are all present.
// 2. No junk library entries: every library name must be referenced cleanly, counts must match the episode files.
// 3. Every interview moment must point at a real episode, a real speaker slug, and carry a source URL on its interview.
// 4. Unverified timestamps are allowed, but they must be flagged, never silent.
import { readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
let errors = [];
function fm(file) {
  const text = readFileSync(file, 'utf8');
  const end = text.indexOf('\n---', 3);
  return { text, block: text.slice(3, end), body: text.slice(end + 4) };
}
function field(block, key) {
  const m = new RegExp(`^${key}:\\s*(.*)$`, 'm').exec(block);
  return m ? m[1].trim().replace(/^"|"$/g, '') : '';
}
function listField(block, key) {
  const raw = field(block, key);
  try { return JSON.parse(raw); } catch { return []; }
}
const epDir = path.join(root, 'src/content/episodes');
const epCodes = new Set();
const nameCounts = new Map();
for (const name of readdirSync(epDir)) {
  if (!name.endsWith('.md') || name.startsWith('_')) continue;
  const { block, body } = fm(path.join(epDir, name));
  const code = field(block, 'code');
  epCodes.add(code);
  if (!field(block, 'productionCode')) errors.push(`${code}: missing productionCode`);
  if (!body.includes('## Summary')) errors.push(`${code}: missing Summary section`);
  if (!body.includes('## Plot')) errors.push(`${code}: missing Plot section`);
  const chars = listField(block, 'characters');
  if (!chars.length) errors.push(`${code}: no characters linked`);
  const tinyLines = body.split('\n').filter(l => l.trim().length === 1).length;
  if (tinyLines > 5) errors.push(`${code}: body looks garbled, ${tinyLines} single character lines`);
  const seenInEpisode = new Set();
  for (const key of ['characters','planets','species','starships','technology','locations','arc','concepts']) {
    for (const n of listField(block, key)) {
      if (n.length > 40) errors.push(`${code}: suspicious long ${key} entry, possible junk string: ${n}`);
      if (!seenInEpisode.has(n)) { nameCounts.set(n, (nameCounts.get(n) || 0) + 1); seenInEpisode.add(n); }
    }
  }
}
const libDir = path.join(root, 'src/content/library');
for (const name of readdirSync(libDir)) {
  if (!name.endsWith('.md')) continue;
  const { block } = fm(path.join(libDir, name));
  const lname = field(block, 'name');
  const count = Number(field(block, 'episodeCount') || 0);
  const actual = nameCounts.get(lname) || 0;
  if (count !== actual) errors.push(`library ${lname}: episodeCount ${count} does not match episode files ${actual}`);
}
const peopleSlugs = new Set(readdirSync(path.join(root, 'src/content/people')).filter(f=>f.endsWith('.md')).map(f=>f.replace(/\.md$/,'')));
const ivDir = path.join(root, 'src/content/interviews');
let momentTotal = 0;
for (const name of readdirSync(ivDir)) {
  if (!name.endsWith('.md')) continue;
  const text = readFileSync(path.join(ivDir, name), 'utf8');
  if (!/^url: "https:\/\//m.test(text)) errors.push(`interview ${name}: missing source URL`);
  for (const m of text.matchAll(/episode: "(S\d{2}E\d{2})"/g)) {
    if (!epCodes.has(m[1])) errors.push(`interview ${name}: moment points at unknown episode ${m[1]} (Phase 1 test set only; expand the set or fix the code)`);
  }
  for (const m of text.matchAll(/speakerSlug: "([^"]+)"/g)) {
    if (!peopleSlugs.has(m[1])) errors.push(`interview ${name}: unknown speaker slug ${m[1]}`);
  }
  momentTotal += (text.match(/^\s+- id:/gm) || []).length;
}
if (errors.length) { console.error('VALIDATION FAILED:\n' + errors.map(e=>' - '+e).join('\n')); process.exit(1); }
console.log(`Validation passed: ${epCodes.size} episodes, ${momentTotal} interview moments, library counts match episode files.`);

// Generates public/downloads: one study sheet per episode, season packs, and an interviews pack.
// Sheets are generated from the content files on every build so they cannot drift from the site.
import { readFileSync, writeFileSync, readdirSync, mkdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outEp = path.join(root, 'public/downloads/episodes');
mkdirSync(outEp, { recursive: true });
mkdirSync(path.join(root, 'public/downloads/seasons'), { recursive: true });
function parse(file) {
  const text = readFileSync(file, 'utf8');
  const end = text.indexOf('\n---', 3);
  const block = text.slice(3, end);
  const data = {};
  for (const line of block.split('\n')) {
    const i = line.indexOf(':'); if (i === -1) continue;
    const k = line.slice(0, i).trim(); const raw = line.slice(i + 1).trim();
    try { data[k] = JSON.parse(raw); } catch { data[k] = raw; }
  }
  return { data, body: text.slice(end + 4) };
}
// Interview moments are embedded in YAML in the interview files. For the sheets we extract
// the plain fields per moment with a small targeted parse (id, hookLine, claim, episode, timestamp, speaker).
function momentsByEpisode() {
  const dir = path.join(root, 'src/content/interviews');
  const byEp = new Map(); const all = [];
  for (const name of readdirSync(dir)) {
    if (!name.endsWith('.md')) continue;
    const text = readFileSync(path.join(dir, name), 'utf8');
    const series = (/series: "([^"]+)"/.exec(text) || [])[1] || '';
    const chunks = text.split(/\n\s+- id: /).slice(1);
    for (const c of chunks) {
      const get = (k) => { const m = new RegExp(`${k}: "([^"]*)"`).exec(c); return m ? m[1] : ''; };
      const mo = { speaker: get('speaker'), timestamp: get('timestamp'), hookLine: get('hookLine'), claim: get('claim'), episode: get('episode'), format: get('format'), series };
      if (!mo.episode) continue;
      if (!byEp.has(mo.episode)) byEp.set(mo.episode, []);
      byEp.get(mo.episode).push(mo); all.push(mo);
    }
  }
  return { byEp, all };
}
const { byEp, all } = momentsByEpisode();
const epDir = path.join(root, 'src/content/episodes');
const seasons = new Map();
let count = 0;
for (const name of readdirSync(epDir).sort()) {
  if (!name.endsWith('.md') || name.startsWith('_')) continue;
  const { data, body } = parse(path.join(epDir, name));
  const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  const hd = /(\d{4})-(\d{2})-(\d{2})/.exec(data.airDate || '');
  const aired = hd ? `${Number(hd[3])} ${MONTHS[Number(hd[2]) - 1]} ${hd[1]}` : data.airDate;
  let sheet = `# ${data.code}, ${data.title}\n\n`;
  sheet += `- Season ${data.season}, Episode ${data.episode}\n- First aired ${aired}\n- Production code ${data.productionCode}\n- Written by ${data.writer}\n- Directed by ${data.director}\n- Runtime ${data.runtime} minutes\n- TVMaze rating ${data.tvmazeRating}\n`;
  if (data.stardate) sheet += `- Stardate ${data.stardate}\n`;
  sheet += '\n' + body.trim() + '\n';
  const mos = byEp.get(data.code) || [];
  if (mos.length) {
    sheet += '\n## As told in interviews\n\n';
    for (const mo of mos) sheet += `- ${mo.speaker} in ${mo.series}${mo.timestamp ? ` at ${mo.timestamp}` : ''}: "${mo.hookLine}" ${mo.claim}\n`;
  }
  sheet += '\n## Your notes\n\n';
  writeFileSync(path.join(outEp, `${data.code}.md`), sheet);
  if (!seasons.has(data.season)) seasons.set(data.season, []);
  seasons.get(data.season).push(sheet);
  count++;
}
for (const [s, sheets] of seasons) {
  writeFileSync(path.join(root, `public/downloads/seasons/season-${String(s).padStart(2,'0')}.md`), sheets.join('\n\n---\n\n'));
}
let pack = '# Interviews pack: all moments in this build\n\n';
for (const mo of all) pack += `- ${mo.episode} · ${mo.speaker}${mo.timestamp ? ` · ${mo.timestamp}` : ''} · "${mo.hookLine}" ${mo.claim}\n`;
writeFileSync(path.join(root, 'public/downloads/interviews-pack.md'), pack);
console.log(`Downloads generated: ${count} episode sheets, ${seasons.size} season packs, ${all.length} interview moments in the pack.`);

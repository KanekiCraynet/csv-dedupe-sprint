import { readFileSync, writeFileSync, readdirSync } from 'node:fs';

for (const f of readdirSync('/input')) {
  if (!f.endsWith('.in')) continue;
  const raw = readFileSync('/input/' + f, 'utf8');
  const lines = raw.split('\n');
  if (lines.length && lines[lines.length - 1] === '') lines.pop();
  const seen = new Set<string>();
  const out: string[] = [];
  for (let i = 0; i < lines.length; i++) {
    const l = lines[i].endsWith('\r') ? lines[i].slice(0, -1) : lines[i];
    if (i === 0) { out.push(l); continue; }
    if (!seen.has(l)) { seen.add(l); out.push(l); }
  }
  // Header printed once unchanged; duplicates dropped, first occurrence kept.
  writeFileSync('/output/' + f.replace(/\.in$/, '.out'), out.join('\n') + '\n');
}

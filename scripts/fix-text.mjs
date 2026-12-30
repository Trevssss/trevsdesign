import fs from 'node:fs';
import path from 'node:path';

const files = [];
for (const root of ['src', 'public', 'scripts', 'tests']) {
  (function walk(dir) {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      const p = path.join(dir, e.name);
      if (e.isDirectory()) walk(p);
      else if (/\.(ts|tsx|css|js|mjs|json|svg|html|txt)$/i.test(e.name)) files.push(p);
    }
  })(root);
}
for (const extra of ['package.json', '.env.example', 'DESIGN.md', 'vercel.json', 'README.md']) {
  if (fs.existsSync(extra)) files.push(extra);
}

const replacements = [
  [/\uFFFD,\uFFFD/g, '₦'],
  [/\uFFFD\?"\uFFFD/g, '“'],
  [/\uFFFD\?"\?/g, '”'],
  [/\uFFFD\?'/g, '’'],
  [/\uFFFD\?/g, '—'],
  [/\uFFFD/g, '—'],
];

let count = 0;
for (const f of files) {
  const before = fs.readFileSync(f, 'utf8');
  let after = before;
  for (const [re, to] of replacements) after = after.replace(re, to);
  if (after !== before) {
    fs.writeFileSync(f, after, 'utf8');
    count++;
  }
}
console.log('mojibake fixed', count);

import {
  copyFileSync,
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
  statSync,
  writeFileSync,
} from 'node:fs';
import { dirname, join, relative } from 'node:path';

const root = process.cwd();
const dist = join(root, 'dist');
const manifestPath = join(root, '.publish-manifest.json');

if (!existsSync(join(dist, 'index.html'))) {
  console.error('dist/index.html is missing. Refusing to publish.');
  process.exit(1);
}

const forbiddenExact = new Set([
  'package.json',
  'package-lock.json',
  'astro.config.mjs',
  'tsconfig.json',
  '.gitignore',
  '.git',
  'src',
  'public',
  'node_modules',
  'scripts',
]);

function assertSafe(rel) {
  const norm = rel.split('\\').join('/');
  if (!norm || norm.startsWith('/') || norm.includes('..')) {
    throw new Error(`Unsafe publish path: ${rel}`);
  }
  const top = norm.split('/')[0];
  if (forbiddenExact.has(top) || forbiddenExact.has(norm)) {
    throw new Error(`Refusing to publish over source path: ${norm}`);
  }
  return norm;
}

function walk(dir) {
  const files = [];
  for (const name of readdirSync(dir)) {
    const abs = join(dir, name);
    if (statSync(abs).isDirectory()) files.push(...walk(abs));
    else files.push(abs);
  }
  return files;
}

const distFiles = walk(dist).map((abs) => assertSafe(relative(dist, abs)));

if (existsSync(manifestPath)) {
  const previous = JSON.parse(readFileSync(manifestPath, 'utf8'));
  if (!Array.isArray(previous)) throw new Error('Bad publish manifest');
  for (const rel of previous.sort((a, b) => b.length - a.length)) {
    const safe = assertSafe(rel);
    const target = join(root, safe);
    if (existsSync(target)) rmSync(target, { force: true });
  }
}

for (const rel of distFiles) {
  const from = join(dist, rel);
  const to = join(root, rel);
  mkdirSync(dirname(to), { recursive: true });
  copyFileSync(from, to);
}

writeFileSync(manifestPath, JSON.stringify(distFiles, null, 2) + '\n');

const html = readFileSync(join(dist, 'index.html'), 'utf8');
if (!html.includes('/NATUROPATIA/')) {
  console.error('Built index.html is missing the /NATUROPATIA/ base path.');
  process.exit(1);
}
if (/Frania Lepe/i.test(html)) {
  console.error('Built index.html still says Frania Lepe.');
  process.exit(1);
}

console.log(`Published ${distFiles.length} files from dist/ to the repo root.`);

import { readFile, readdir } from 'node:fs/promises';
import { join, relative, basename } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = join(fileURLToPath(import.meta.url), '..');

const ROOT = join(__dirname, '..');

const INCLUDE = [
  'README.md',
  '.gitignore',
  'vercel.json',
  'supabase/setup.sql',
  'supabase/README.md',
  'apps/warga/package.json',
  'apps/warga/next.config.mjs',
  'apps/warga/jsconfig.json',
  'apps/warga/app/layout.js',
  'apps/warga/app/page.js',
  'apps/warga/app/api/public/reports/route.js',
  'apps/warga/app/api/reports/route.js',
  'apps/warga/components/icons.jsx',
  'apps/warga/components/ui.jsx',
  'apps/warga/components/Layout.jsx',
  'apps/warga/lib/supabase.js',
  'apps/warga/lib/supabase-server.js',
  'apps/warga/styles/global.css',
  'apps/warga/styles/styles.css',
  'apps/warga/styles/portal-v2.css',
  'apps/warga/styles/gov-ui.css',
];

async function main() {
  const upsert = [];
  for (const rel of INCLUDE) {
    const abs = join(ROOT, rel);
    try {
      const content = await readFile(abs, 'utf-8');
      upsert.push({ path: rel, content, encoding: 'utf-8' });
    } catch (err) {
      console.warn('Skip missing:', rel, err.message);
    }
  }
  const outPath = join(ROOT, 'commit-manifest.json');
  await writeFile(outPath, JSON.stringify(upsert, null, 2));
  console.log('Wrote', upsert.length, 'files to', outPath);
}

import { writeFile } from 'node:fs/promises';
main().catch((err) => { console.error(err); process.exit(1); });

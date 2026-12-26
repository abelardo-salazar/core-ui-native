import console from 'node:console';
import fs from 'node:fs';
import path from 'node:path';
import process from 'node:process';

const distDir = path.resolve(process.cwd(), 'packages/core-ui-native/dist');

if (!fs.existsSync(distDir)) {
  console.error('packages/core-ui-native/dist not found. Run `pnpm build` first.');
  process.exit(1);
}

const requiredArtifacts = [
  'index.js',
  'index.mjs',
  'index.d.ts',
  'index.d.mts',
  'charts/index.js',
  'charts/index.mjs',
  'tour/index.js',
  'tour/index.mjs',
];

const budgets = [
  { file: 'index.js', maxKb: 450 },
  { file: 'index.mjs', maxKb: 400 },
  { file: 'charts/index.js', maxKb: 60 },
  { file: 'charts/index.mjs', maxKb: 50 },
  { file: 'tour/index.js', maxKb: 35 },
  { file: 'tour/index.mjs', maxKb: 15 },
];

const MAX_DIST_NO_MAPS_KB = 1400;

function dirSizeNoMapsBytes(dir) {
  let total = 0;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      total += dirSizeNoMapsBytes(fullPath);
    } else if (!entry.name.endsWith('.map')) {
      total += fs.statSync(fullPath).size;
    }
  }
  return total;
}

let failed = false;

for (const file of requiredArtifacts) {
  const filePath = path.join(distDir, file);
  if (!fs.existsSync(filePath)) {
    console.error(`❌ Missing required artifact: dist/${file}`);
    failed = true;
  }
}

for (const { file, maxKb } of budgets) {
  const filePath = path.join(distDir, file);
  if (!fs.existsSync(filePath)) continue;
  const kb = Number((fs.statSync(filePath).size / 1024).toFixed(2));
  const ok = kb <= maxKb;
  console.log(`${ok ? '✅' : '❌'} dist/${file}: ${kb} KB (budget: ${maxKb} KB)`);
  if (!ok) failed = true;
}

const totalNoMapsKb = Number((dirSizeNoMapsBytes(distDir) / 1024).toFixed(2));
const totalOk = totalNoMapsKb <= MAX_DIST_NO_MAPS_KB;
console.log(
  `${totalOk ? '✅' : '❌'} total dist/ (excluding *.map): ${totalNoMapsKb} KB (budget: ${MAX_DIST_NO_MAPS_KB} KB)`,
);
if (!totalOk) failed = true;

if (failed) {
  console.error('Bundle size budget exceeded or required artifacts missing.');
  process.exit(1);
}

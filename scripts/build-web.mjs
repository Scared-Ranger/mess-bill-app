import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const srcDir = path.join(root, 'src');
const outDir = path.join(root, 'www');
const vendorDir = path.join(outDir, 'vendor');

fs.mkdirSync(vendorDir, { recursive: true });
fs.copyFileSync(path.join(srcDir, 'index.html'), path.join(outDir, 'index.html'));
fs.copyFileSync(
  path.join(root, 'node_modules', 'html2canvas', 'dist', 'html2canvas.min.js'),
  path.join(vendorDir, 'html2canvas.min.js')
);

console.log('Built www/index.html and bundled www/vendor/html2canvas.min.js');

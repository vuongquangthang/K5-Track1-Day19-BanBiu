import { build } from 'esbuild';
import fs from 'node:fs';
import path from 'node:path';

const rootDir = process.cwd();
const outHtmlPath = path.join(rootDir, 'option-2.html');

const result = await build({
  entryPoints: [path.join(rootDir, 'src', 'main.tsx')],
  bundle: true,
  minify: true,
  write: false,
  outdir: 'out',
  format: 'iife',
  jsx: 'automatic',
  target: ['es2020'],
  define: {
    'process.env.NODE_ENV': '"production"',
  },
});

let jsCode = '';
let cssCode = '';

for (const file of result.outputFiles) {
  if (file.path.endsWith('.js')) {
    jsCode = file.text;
  } else if (file.path.endsWith('.css')) {
    cssCode = file.text;
  }
}

// Escape closing script/style tags if any appear inside string literals
const safeJs = jsCode.replace(/<\/script>/gi, '<\\/script>');
const safeCss = cssCode.replace(/<\/style>/gi, '<\\/style>');

const html = `<!doctype html>
<html lang="vi">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>BanBiu – Option 2: Người dùng chủ động, AI kiểm tra theo yêu cầu</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700&display=swap" rel="stylesheet">
    <style>${safeCss}</style>
  </head>
  <body>
    <div id="root"></div>
    <script>${safeJs}</script>
  </body>
</html>
`;

fs.writeFileSync(outHtmlPath, html, 'utf8');
console.log(`Generated ${outHtmlPath} (${(Buffer.byteLength(html, 'utf8') / 1024).toFixed(1)} KB)`);

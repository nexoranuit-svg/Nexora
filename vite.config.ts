import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { createHash } from 'node:crypto';
import { readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

/**
 * Writes dist/sw.js from src/sw/sw.js with the list of files to precache (NEXORA AI offline mode).
 * Precached: HTML, every JS/CSS chunk, the two Latin font files, manifest and icons.
 * Not precached: photos (cached when viewed), other font subsets (cached if a page needs them).
 */
function serviceWorker(): Plugin {
  let outDir = 'dist';
  return {
    name: 'nexora-service-worker',
    apply: 'build',
    configResolved(c) { outDir = c.build.outDir; },
    closeBundle() {
      const files: string[] = [];
      const walk = (d: string) => {
        for (const f of readdirSync(d)) {
          const p = join(d, f);
          if (statSync(p).isDirectory()) walk(p);
          else files.push('/' + relative(outDir, p).split(sep).join('/'));
        }
      };
      walk(outDir);
      const keep = files.filter((f) =>
        /^\/assets\/.+\.(js|css)$/.test(f) ||
        /^\/assets\/(inter|fraunces)-latin-wght-normal-.+\.woff2$/.test(f) ||
        /^\/(index\.html|manifest\.webmanifest|favicon-h46\.svg|icons\/(icon-192|apple-touch-icon)\.png)$/.test(f));
      const precache = ['/', ...keep.sort()];
      const version = createHash('sha256').update(precache.join('\n')).digest('hex').slice(0, 12);
      const src = readFileSync('src/sw/sw.js', 'utf8').replace("const VERSION = '__VERSION__';", `const VERSION = '${version}';`).replace('const PRECACHE = __PRECACHE__;', `const PRECACHE = ${JSON.stringify(precache)};`);
      if (src.includes('= __PRECACHE__') || src.includes("'__VERSION__'")) throw new Error('sw.js placeholders not replaced');
      writeFileSync(join(outDir, 'sw.js'), src);
      const bytes = keep.reduce((a, f) => a + statSync(join(outDir, f)).size, 0);
      this.info?.(`sw.js: ${precache.length} files precached (${(bytes / 1024).toFixed(0)} kB), version ${version}`);
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), serviceWorker()],
  build: { target: 'es2020', chunkSizeWarningLimit: 300 },
});

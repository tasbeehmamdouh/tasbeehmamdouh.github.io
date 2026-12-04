// GitHub Pages has no rewrites. Two things make every page load correctly:
// 1. A copy of index.html at each project address (e.g. /work/lucchi/), so those pages answer normally.
// 2. index.html as 404.html, so any other address still opens the site.
import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';

const ids = [...readFileSync('src/data/projects.js', 'utf8').matchAll(/^\s{4}id: '([a-z0-9-]+)'/gm)].map((m) => m[1]);

for (const id of ids) {
  mkdirSync(`dist/work/${id}`, { recursive: true });
  copyFileSync('dist/index.html', `dist/work/${id}/index.html`);
}
copyFileSync('dist/index.html', 'dist/404.html');
console.log(`Page copies written for: ${ids.join(', ')}`);

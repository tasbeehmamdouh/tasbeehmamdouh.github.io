// GitHub Pages has no rewrites: serving index.html as 404.html lets
// direct links such as /work/lucchi open the right page.
import { copyFileSync } from 'node:fs';

copyFileSync('dist/index.html', 'dist/404.html');

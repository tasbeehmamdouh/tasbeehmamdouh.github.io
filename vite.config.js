import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { defineConfig } from 'vite';

// Pages are plain HTML. This small plugin replaces <!-- @include name --> with partials/name.html,
// so the navigation, footer and lettering live in one place each.
function includes() {
  const pattern = /<!--\s*@include\s+([\w-]+)\s*-->/g;
  const expand = (html) =>
    html.replace(pattern, (_, name) => expand(readFileSync(resolve('partials', `${name}.html`), 'utf8')));
  return {
    name: 'html-includes',
    transformIndexHtml: { order: 'pre', handler: expand },
    handleHotUpdate({ file, server }) {
      if (file.includes('/partials/')) server.ws.send({ type: 'full-reload' });
    },
  };
}

const caseStudies = readdirSync('work').filter((id) => existsSync(`work/${id}/index.html`));

export default defineConfig({
  appType: 'mpa',
  plugins: [includes()],
  server: { host: '127.0.0.1', port: 5174, strictPort: true },
  preview: { host: '127.0.0.1', port: 4174, strictPort: true },
  build: {
    rollupOptions: {
      input: ['index.html', '404.html', ...caseStudies.map((id) => `work/${id}/index.html`)],
    },
  },
});

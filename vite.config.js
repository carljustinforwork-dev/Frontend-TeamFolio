import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';

const screens = JSON.parse(readFileSync(new URL('./screens.json', import.meta.url), 'utf8'));
const entries = screens.map(({ group, slug }) => resolve(import.meta.dirname, 'src/pages', group, slug + '.html'));

export default defineConfig({
  plugins: [tailwindcss()],
  resolve: {
    alias: [{
      find: /^lucide$/,
      replacement: fileURLToPath(new URL('./node_modules/lucide/dist/esm/lucide.mjs', import.meta.url)),
    }],
  },
  build: { rolldownOptions: { input: [resolve(import.meta.dirname, 'index.html'), ...entries] } },
<<<<<<< HEAD
});
=======
});
>>>>>>> origin/main

import { existsSync } from 'fs';

import { defineConfig } from 'vite';
import vibe from '@ape-egg/vite-plugin-vibe';

export default defineConfig({
  server: { allowedHosts: ['.localhost'] },
  optimizeDeps: { exclude: ['@ape-egg/vibe'] },
  plugins: [
    vibe(),
    {
      name: 'codie-site-pages',
      configureServer(server) {
        server.middlewares.use((req, res, next) => {
          const page = req.url.split('?')[0].slice(1) || 'index';
          if (existsSync(`pages/${page}.html`)) req.url = `/pages/${page}.html`;
          next();
        });
      },
    },
  ],
});

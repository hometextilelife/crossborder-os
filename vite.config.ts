import fs from 'node:fs';
import path from 'node:path';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

/** 本地开发模式也支持 /go/<tool> 302 跳转，与 Vercel / Cloudflare Pages 线上行为保持一致 */
function devGoRedirectPlugin(): Plugin {
  return {
    name: 'dev-go-redirect',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        if (req.url && req.url.startsWith('/go/')) {
          try {
            const mapPath = path.resolve(__dirname, 'src/data/go-redirects.json');
            const map = JSON.parse(fs.readFileSync(mapPath, 'utf8')) as Record<string, string>;
            const cleanUrl = req.url.split('?')[0].toLowerCase();
            if (map[cleanUrl]) {
              res.statusCode = 302;
              res.setHeader('Location', map[cleanUrl]);
              res.end();
              return;
            }
          } catch {
            // ignore and fall through
          }
        }
        next();
      });
    },
  };
}

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react(), tailwindcss(), devGoRedirectPlugin()],
  build: isSsrBuild
    ? undefined
    : {
        rollupOptions: {
          output: {
            manualChunks(id) {
              if (id.includes('node_modules/react') || id.includes('node_modules/react-dom')) {
                return 'react-vendor';
              }
              if (id.includes('node_modules/lucide-react')) {
                return 'icons';
              }
              if (id.includes('/src/i18n/')) {
                return 'i18n';
              }
            },
          },
        },
      },
}));

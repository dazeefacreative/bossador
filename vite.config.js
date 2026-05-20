import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

const trailingSlashRedirect = {
  name: 'trailing-slash-redirect',
  configureServer(server) {
    server.middlewares.use((req, res, next) => {
      if (req.url === '/dashboard') {
        res.writeHead(301, { Location: '/dashboard/' });
        res.end();
        return;
      }
      next();
    });
  }
};

export default defineConfig({
  base: '/dashboard/',
  build: {
    outDir: 'dashboard'
  },
  plugins: [react(), tailwindcss(), trailingSlashRedirect],
})


import { resolve } from 'node:path'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    {
      // Dev only: send /download and /gallery to their trailing-slash pages instead of falling back to the landing page.
      name: 'trailing-slash',
      configureServer(server) {
        server.middlewares.use((req, res, next) => {
          const [path, query] = (req.url ?? '').split('?')
          if (path === '/download' || path === '/gallery') {
            res.writeHead(301, { Location: `${path}/${query ? `?${query}` : ''}` })
            res.end()
            return
          }
          next()
        })
      },
    },
  ],
  build: {
    rolldownOptions: {
      // Three pages: the landing page, /download/ and /gallery/.
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        download: resolve(import.meta.dirname, 'download/index.html'),
        gallery: resolve(import.meta.dirname, 'gallery/index.html'),
      },
    },
  },
})

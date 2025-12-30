import { defineConfig } from 'vite'
import nunjucks from 'nunjucks'
import fs from 'fs'
import path from 'path'

export default defineConfig({
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main: path.resolve(__dirname, 'src/templates/index.njk')
      }
    }
  },
  plugins: [
    {
      name: 'nunjucks-render',
      transformIndexHtml() {
        const env = nunjucks.configure('src/templates', { autoescape: true })
        const html = env.render('index.njk')
        return html
      }
    }
  ]
})

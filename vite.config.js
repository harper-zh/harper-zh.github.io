import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'

import ViteImagemin from 'vite-plugin-imagemin'
import { orientation } from './src/data/projects.js'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    {
      name: 'static-orientation-case',
      enforce: 'post',
      generateBundle(_, bundle) {
        // Keep both records readable on a direct visit without JavaScript.
        const { title, description, context, records, caption, path } = orientation
        const review = records.map(({ label, rows }) =>
          `<h2>${label}</h2><dl>${rows.map(([key, value]) =>
            `<dt><strong>${key}</strong></dt><dd>${value}</dd>`
          ).join('')}</dl>`
        ).join('')
        const source = bundle['index.html'].source
          .replace(/name="description" content="([^"]+)"/, `name="description" data-default="$1" content="${description}"`)
          .replaceAll('Yuan Zhang — Human–Computer Interaction', title + ' — Yuan Zhang')
          .replace(/property="og:description" content="[^"]+"/, `property="og:description" content="${description}"`)
          .replace('<div id="app"></div>', `<div id="app"></div>
            <noscript><main class="site-shell"><h1>${title}</h1><p>${context}</p>
            ${review}<p>${caption}</p></main></noscript>`)
        this.emitFile({ type: 'asset', fileName: path.slice(1) + '/index.html', source })
      },
    },
    vue(),
    vueDevTools(),
    ViteImagemin({
      gifsicle: {
        optimizationLevel: 3,
        interlaced: false
      },
      optipng: {
        optimizationLevel: 7
      },
      pngquant: {
        quality: [0.65, 0.90],
        speed: 4
      },
      mozjpeg: {
        quality: 75
      },
      webp: {
        quality: 75
      }
    })
  ],
  base: '/',
  css: {
    postcss: './postcss.config.js', // 确保引入正确的配置
  },
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    },
  },
})

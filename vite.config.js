import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { resolve } from 'path'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    {
      name: 'static-route-entries',
      enforce: 'post',
      generateBundle(_, bundle) {
        const entry = bundle['index.html']
        for (const route of ['project', 'projects', 'experience', 'blog', 'contact']) {
          this.emitFile({ type: 'asset', fileName: route + '/index.html', source: entry.source })
        }
      },
    },
  ],
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src'),
    },
  },
})

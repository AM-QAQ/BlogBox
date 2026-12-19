import { build } from 'vite'
import { readFile, writeFile, mkdir } from 'node:fs/promises'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

const temp = 'node_modules/.cache/blogbox-ssr'
await build({ build: { ssr: 'src/render.js', outDir: temp, emptyOutDir: true,
  copyPublicDir: false, rollupOptions: { output: { entryFileNames: 'render.mjs', chunkFileNames: '[name]-[hash].mjs' } } } })
const { pages, render } = await import(pathToFileURL(resolve(temp, 'render.mjs')))
const template = await readFile('dist/index.html', 'utf8')
const escape = text => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;')
for (const url of pages) {
  const { body, title, description } = await render(url)
  const dir = 'dist' + url
  await mkdir(dir, { recursive: true })
  const page = template
    .replace('<title>BlogBox</title>', () => '<title>' + escape(title) + '</title>\n    <meta name="description" content="' + escape(description) + '">')
    .replace('<div id="app"></div>', () => '<div id="app">' + body + '</div>')
  await writeFile(dir + 'index.html', page)
}
console.log('Rendered ' + pages.length + ' static pages')

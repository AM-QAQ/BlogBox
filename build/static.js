import { build } from 'vite'
import { readFile, writeFile, mkdir } from 'node:fs/promises'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

const temp = 'node_modules/.cache/blogbox-ssr'
const mode = process.argv.includes('--simafri') ? 'simafri' : 'production'
await build({ mode })
await build({ mode, build: { ssr: 'src/render.js', outDir: temp, emptyOutDir: true,
  copyPublicDir: false, rollupOptions: { output: { entryFileNames: 'render.mjs', chunkFileNames: '[name]-[hash].mjs' } } } })
const { pages, render, posts } = await import(pathToFileURL(resolve(temp, 'render.mjs')))
// Include the small shared stylesheet in the initial HTML to avoid a render-blocking round trip.
const shell = await readFile('dist/index.html', 'utf8')
const stylesheet = shell.match(/<link rel="stylesheet"[^>]*href="(\/assets\/[^"]+\.css)"[^>]*>/)
if (!stylesheet) throw new Error('Missing entry stylesheet in the Vite build')
const css = await readFile('dist' + stylesheet[1], 'utf8')
const template = shell.replace(stylesheet[0], () => '<style>' + css + '</style>')
const escape = text => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;')
for (const url of pages) {
  const { body, title, description } = await render(url)
  if (url === '/' && mode === 'simafri' && !body.includes('rel="sponsored">Powered by Simafri VPS</a>')) {
    throw new Error('Missing Simafri credit on the prerendered homepage')
  }
  const dir = 'dist' + url
  await mkdir(dir, { recursive: true })
  const page = template
    .replace('<title>BlogBox</title>', () => '<title>' + escape(title) + '</title>\n    <meta name="description" content="' + escape(description) + '">')
    .replace('<div id="app"></div>', () => '<div id="app">' + body + '</div>')
  await writeFile(dir + 'index.html', page)
}
console.log('Rendered ' + pages.length + ' static pages')

// Atom subscribers need absolute, stable entry IDs, even on preview hosts.
const base = 'https://blog.amt.loc.cc'
const published = date => new Date(date + 'T00:00:00+08:00').toISOString()
const items = posts.map(post => [
  '  <entry>',
  '    <id>' + base + post.path + '</id>',
  '    <title>' + escape(post.title) + '</title>',
  '    <link href="' + base + post.path + '"/>',
  '    <updated>' + published(post.date) + '</updated>',
  '    <category term="' + escape(post.category) + '"/>',
  '    <summary>' + escape(post.summary) + '</summary>',
  '  </entry>',
].join('\n'))
await writeFile('dist/atom.xml', [
  '<?xml version="1.0" encoding="utf-8"?>',
  '<feed xmlns="http://www.w3.org/2005/Atom" xml:lang="zh-CN">',
  '  <id>' + base + '/</id>',
  '  <title>BlogBox</title>',
  '  <link href="' + base + '/"/>',
  '  <link href="' + base + '/atom.xml" rel="self"/>',
  '  <updated>' + (posts.length ? published(posts[0].date) : new Date().toISOString()) + '</updated>',
  '  <author><name>AM</name></author>',
  ...items,
  '</feed>',
].join('\n'))

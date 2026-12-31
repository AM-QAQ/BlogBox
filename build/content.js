import { readFileSync } from 'node:fs'
import MarkdownIt from 'markdown-it'
import hljs from 'highlight.js'

const md = new MarkdownIt({ html: false, linkify: true, typographer: true })
const escape = md.utils.escapeHtml
md.renderer.rules.fence = (tokens, i) => {
  const { info, content } = tokens[i]
  const lang = info.trim().split(/\s/)[0].toLowerCase() || 'text'
  const code = hljs.getLanguage(lang)
    ? hljs.highlight(content, { language: lang, ignoreIllegals: true }).value
    : escape(content)
  return '<div class="snippet"><div class="code-bar"><span>' + escape(lang) +
    '</span><button type="button" data-copy aria-live="polite">复制代码</button></div>' +
    '<pre tabindex="0"><code class="hljs">' + code + '</code></pre></div>'
}

function renderPost(source) {
  const toc = []
  // The article template already owns the page title.
  const tokens = md.parse(source.replace(/^# [^\n]+\n/, ''), {})
  let split = -1
  tokens.forEach((t, i) => {
    // Only a standalone marker can place the Vue illustration. Keep code fences intact.
    if (t.type === 'inline' && t.content === '<!-- demo -->' &&
        tokens[i - 1]?.type === 'paragraph_open' && tokens[i - 1].level === 0) {
      if (split !== -1) throw Error('Only one interactive illustration is supported per article')
      split = i - 1
    }
    if (t.type !== 'heading_open' || !['h2', 'h3'].includes(t.tag)) return
    const id = 'section-' + (toc.length + 1)
    const title = tokens[i + 1].children.map(c => c.content).join('')
    t.attrSet('id', id)
    toc.push({ id, title, level: t.tag })
  })
  const render = part => md.renderer.render(part, md.options, {})
  if (split === -1) return { toc, html: render(tokens) }
  // Omit the marker's paragraph_open / inline / paragraph_close tokens.
  return { toc, html: render(tokens.slice(0, split)), afterDemo: render(tokens.slice(split + 3)) }
}

// Only the index is bundled on the home page. Each body becomes its own lazy chunk.
export function contentPlugin() {
  const prefix = 'virtual:blogbox/'
  let root
  let articles
  return {
    name: 'blogbox-markdown',
    configResolved(config) {
      root = config.root
    },
    resolveId(id) {
      if (id.startsWith(prefix)) return '\0' + id
    },
    load(id) {
      if (!id.startsWith('\0' + prefix)) return
      const key = id.slice(prefix.length + 1)
      if (key !== 'index') return 'export default ' + JSON.stringify(articles.get(key))
      const read = path => {
        // Vite treats watched paths as imports from the virtual module in dev.
        const file = root + '/' + path
        this.addWatchFile(file)
        return readFileSync(file, 'utf8')
      }
      articles = new Map()
      const posts = JSON.parse(read('src/data/posts.json')).sort((a,b) => b.date.localeCompare(a.date))
      const entries = posts.map(({ contentUrl, label, ...post }) => {
        const slug = contentUrl.match(/^\/posts\/\d{4}-\d\d-\d\d-([a-z0-9-]+)\.md$/)?.[1]
        if (!slug || articles.has(slug)) throw Error('Invalid or duplicate post: ' + contentUrl)
        const source = read('public' + contentUrl)
        articles.set(slug, renderPost(source))
        const units = source.match(/[\p{Script=Han}]|[\w]+/gu)?.length || 0
        const meta = { ...post, slug, category: label[0], tags: label.slice(1),
          words: units, minutes: Math.max(1, Math.ceil(units / 320)), path: '/blog/' + slug + '/' }
        return '{...' + JSON.stringify(meta) + ', load: () => import("' + prefix + slug + '")}'
      })
      return 'export default [' + entries.join(',') + ']'
    },
    handleHotUpdate({ file, server }) {
      if (/\/(posts\.json|posts\/[^/]+\.md)$/.test(file.replaceAll('\\', '/'))) {
        return server.restart().then(() => [])
      }
    },
  }
}

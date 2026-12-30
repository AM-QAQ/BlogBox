import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { emailHref, githubHref } from '../src/data/contact.js'

const read = path => readFileSync(path, 'utf8')
const posts = JSON.parse(read('src/data/posts.json'))
const home = read('dist/index.html')

test('both blog domains use the same site, independent TLS keys and shared article discussions', () => {
  const hosts = ['blog.amt.loc.cc', 'kali.hidns.cc']
  const tls = read('deploy/https.conf')
  const http = read('deploy/nginx.conf')
  const giscus = JSON.parse(read('giscus.json'))
  assert.deepEqual(giscus.origins, hosts.map(host => 'https://' + host))
  for (const host of hosts) {
    assert.ok(http.includes(host))
    const server = tls.split('server {').find(block => block.includes('server_name ' + host + ';'))
    assert.ok(server?.includes('/live/' + host + '/fullchain.pem;'))
    assert.ok(server?.includes('/live/' + host + '/privkey.pem;'))
    assert.ok(server?.includes('/snippets/blogbox-static.conf;'))
  }
})

test('missing URLs have a standalone 404 page without the SPA redirect', () => {
  const html = read('dist/404.html')
  assert.match(html, /<title>404 .*BlogBox<\/title>/)
  assert.match(html, /href="\/"/)
  assert.match(html, /href="\/search\/"/)
  assert.doesNotMatch(html, /id="app"|<script[^>]*\bsrc=|http-equiv="refresh"/i)
})

test('the header and standalone 404 share the AMBox marks and tab icons', () => {
  const missing = read('dist/404.html')
  for (const path of ['/images/AMBox.svg', '/images/AMBox-on-dark.svg', '/favicon.ico', '/favicon.png']) {
    assert.ok(home.includes(path) && missing.includes(path), path)
    assert.deepEqual(readFileSync('dist' + path), readFileSync('public' + path))
  }
  for (const page of [home, missing]) {
    assert.match(page, /<link rel="icon"[^>]+href="\/images\/AMBox\.svg"/)
    assert.match(page, /<link rel="icon"[^>]+href="\/favicon\.ico"/)
  }
  const brand = home.match(/<header\b[^>]*>.*?<a [^>]*href="\/"[^>]*>(.*?)<\/a>/s)[1]
  assert.equal(brand.replace(/<img\b[^>]*>/g, '').trim(), 'BlogBox')
  assert.equal(brand.match(/<img\b[^>]*\balt(?:=""|>)/g)?.length, 2)
  assert.match(read('dist/project/index.html'), /class="chat-cover">\s*<img [^>]*src="\/images\/AMBox-on-dark\.svg"[^>]*>\s*ChatBox/)
})

test('main static entries and aliases render content', () => {
  for (const path of ['', 'about/', 'search/', 'archives/', 'tags/', 'blog/', 'contact/', 'project/', 'projects/', 'experience/']) {
    const html = read('dist/' + path + 'index.html')
    assert.equal(html.match(/<h1[ >]/g)?.length, 1)
    assert.match(html, /<title>.*BlogBox<\/title>/)
    assert.match(html, /<style>[\s\S]+?<\/style>/)
    assert.doesNotMatch(html, /<link rel="stylesheet"/)
    assert.doesNotMatch(html, /empty-slot|data-cursor-ignore/)
    assert.doesNotMatch(html, /id="comments"|giscus-widget/)
  }
  assert.equal(new Set(posts.map(p => p.id)).size, posts.length)
  assert.equal(home.match(/class="entry"/g)?.length, posts.length)
})

test('primary navigation lists four pages and separates search from article navigation', () => {
  const links = [['/', '首页'], ['/project/', '项目'], ['/experience/', '经验'], ['/about/', '关于']]
  for (const path of [...links.map(([url]) => url), '/tags/', '/archives/', '/search/']) {
    const html = read('dist' + path + 'index.html')
    const header = html.match(/<header\b[^>]*>([\s\S]*?)<\/header>/)[1]
    const nav = header.match(/<nav aria-label="主导航">([\s\S]*?)<\/nav>/)[1]
    const anchors = [...nav.matchAll(/<a [^>]*href="([^"]+)"[^>]*>([^<]+)<\/a>/g)]
    assert.deepEqual(anchors.map(([, url, title]) => [url, title]), links)
    assert.doesNotMatch(html, /href="\/contact\/"/)
    assert.doesNotMatch(nav, /更多|归档|标签|搜索/)
    assert.match(header, /<\/nav>.*href="\/search\/".*aria-label="搜索文章".*aria-label="切换主题"/)
    const active = anchors.filter(([link]) => link.match(/class="([^"]*)"/)[1].split(' ').includes('active'))
    const section = ['/archives/', '/tags/'].includes(path) ? '/' : path
    assert.deepEqual(active.map(([, url]) => url), path === '/search/' ? [] : [section])
  }
})

test('profile statistics are read-only and the sidebar keeps its navigation links', () => {
  const card = home.match(/<div class="stats">([\s\S]+?)<\/div>/)[1]
  assert.equal(card.match(/<span>/g)?.length, 4)
  assert.doesNotMatch(card, /<a\b|<button\b|tabindex|role="link"/)
  const index = home.match(/<div class="profile-index">([\s\S]+?)<\/div>/)[1]
  assert.match(index, /class="recent".*href="\/blog\/.*class="categories".*href="\/\?category=/s)
})

test('About includes the two contact links and replaces the legacy contact page', () => {
  for (const path of ['', 'project/', 'experience/', 'about/', 'contact/']) {
    const html = read('dist/' + path + 'index.html')
    assert.doesNotMatch(html, /class="landscape"/)
    assert.equal(html.includes('class="profile"'), !['contact/', 'about/'].includes(path))
  }
  const about = read('dist/about/index.html')
  assert.equal(read('dist/contact/index.html'), about)
  assert.match(about, /你好，我是 AM。.*<address id="contact".*技术栈/s)
  const contact = about.match(/<address id="contact".*?<\/address>/s)[0]
  assert.deepEqual([...contact.matchAll(/href="([^"]+)"/g)].map(([, url]) => url), [githubHref, emailHref])
})

test('footer links to the archive, source repository and feed', () => {
  const footer = home.match(/<footer\b[^>]*>([\s\S]*?)<\/footer>/)[1]
  const nav = footer.match(/<nav\b[^>]*>([\s\S]*?)<\/nav>/)[1]
  assert.deepEqual([...nav.matchAll(/href="([^"]+)"/g)].map(([, url]) => url), [
    '/archives/', githubHref + '/BlogBox', '/atom.xml',
  ])
  assert.match(nav, /文章归档.*站点源码.*RSS 订阅/s)
})

test('articles are discoverable by date, tag, cover and feed', () => {
  const archives = read('dist/archives/index.html')
  const tagPage = read('dist/tags/index.html')
  const feed = read('dist/atom.xml')
  assert.match(home, /rel="alternate" type="application\/atom\+xml"/)
  assert.equal(home.match(/class="cover"/g)?.length ?? 0, posts.filter(p => p.cover).length)
  assert.equal(feed.match(/<entry>/g)?.length, posts.length)
  assert.match(read('dist/search/index.html'), /type="search"/)
  for (const post of posts) {
    const slug = post.contentUrl.match(/\d{4}-\d\d-\d\d-(.*)\.md$/)[1]
    assert.ok(archives.includes('href="/blog/' + slug + '/"'))
    assert.ok(feed.includes('<id>https://blog.amt.loc.cc/blog/' + slug + '/</id>'))
    for (const tag of post.label.slice(1)) {
      assert.ok(tagPage.includes('?tag=' + encodeURIComponent(tag).replaceAll('%20', '+')))
    }
  }
})

for (const post of posts) {
  test('static article ' + post.id, () => {
    const slug = post.contentUrl.match(/\d{4}-\d\d-\d\d-(.*)\.md$/)[1]
    const path = '/blog/' + slug + '/'
    assert.ok(home.includes('href="' + path + '"'))
    const page = read('dist' + path + 'index.html')
    assert.equal(page.match(/<h1[ >]/g)?.length, 1)
    assert.ok(post.summary?.length > 0)
    assert.match(page, /<meta name="description" content="[^"]+"/)
    assert.match(page, /<article class="prose">[\s\S]+<\/article>/)
    const source = read('public' + post.contentUrl)
    const demo = source.includes('<!-- demo -->')
    assert.equal(page.match(/<figure class="post-demo"/g)?.length ?? 0, demo ? 1 : 0)
    assert.doesNotMatch(page, /&lt;!-- demo --&gt;/)
    if (demo) {
      const art = 'class="diagram ' + post.cover + '-art"'
      const figure = page.match(/<figure class="post-demo"[\s\S]*?<\/figure>/)[0]
      assert.ok(home.includes(art) && figure.includes(art))
      assert.match(figure, /aria-pressed="true".*aria-pressed="false".*aria-live="polite"/s)
      const ids = [...page.matchAll(/<h[23] id="(section-\d+)"/g)].map(([, id]) => id)
      assert.equal(ids.length, source.match(/^###? /gm).length)
      assert.deepEqual(ids, ids.map((_, i) => 'section-' + (i + 1)))
    }
    assert.ok(page.includes('href="' + path + '#comments"'))
    assert.equal(page.match(/id="comments"/g)?.length, 1)
    assert.ok(page.indexOf('id="comments"') > page.indexOf('class="adjacent"'))
    assert.ok(page.includes('data-thread="' + path + '"'))
    assert.doesNotMatch(page, /<iframe|<giscus-widget/)
    for (const [, id] of page.matchAll(/href="[^"]*#(section-\d+)"/g)) {
      assert.ok(page.includes('id="' + id + '"'))
    }
  })
}

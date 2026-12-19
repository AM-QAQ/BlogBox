import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const read = path => readFileSync(path, 'utf8')
const posts = JSON.parse(read('src/data/posts.json'))
const home = read('dist/index.html')

test('main static entries and aliases render content', () => {
  for (const path of ['', 'about/', 'blog/', 'contact/', 'project/', 'projects/', 'experience/']) {
    const html = read('dist/' + path + 'index.html')
    assert.match(html, /<h1>/)
    assert.match(html, /<title>.*BlogBox<\/title>/)
    assert.doesNotMatch(html, /empty-slot|data-cursor-ignore/)
  }
  assert.equal(new Set(posts.map(p => p.id)).size, posts.length)
  assert.equal(home.match(/class="entry"/g)?.length, posts.length)
})

test('navigation pages share a banner and contact shows just the two channels', () => {
  for (const path of ['', 'project/', 'experience/', 'about/', 'contact/']) {
    const html = read('dist/' + path + 'index.html')
    assert.match(html, /class="landscape"/)
    assert.equal(html.includes('class="profile"'), path !== 'contact/')
  }
  const contact = read('dist/contact/index.html')
  assert.equal(contact.match(/class="panel contact"/g)?.length, 2)
  assert.equal(contact.match(/href="mailto:/g)?.length, 1)
  assert.equal(contact.match(/href="https:\/\/github\.com\//g)?.length, 1)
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
    for (const [, id] of page.matchAll(/href="[^"]*#(section-\d+)"/g)) {
      assert.ok(page.includes('id="' + id + '"'))
    }
  })
}

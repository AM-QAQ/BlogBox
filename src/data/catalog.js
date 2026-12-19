import posts from 'virtual:blogbox/index'

function counts(items) {
  const totals = new Map()
  for (const item of items) totals.set(item, (totals.get(item) ?? 0) + 1)
  return new Map([...totals].sort((a, b) => b[1] - a[1]))
}

export const categories = counts(posts.map(p => p.category))
export const tags = counts(posts.flatMap(p => p.tags))
export const words = posts.reduce((total, p) => total + p.words, 0)
export function wordCount(n) {
  if (n >= 10000) return [+(n / 10000).toFixed(1), '万字']
  if (n >= 1000) return [+(n / 1000).toFixed(1), '千字']
  return [n, '字']
}

# BlogBox

[简体中文](README.md) · **English**

[BlogBox](https://blog.amt.loc.cc/) is AM’s Chinese-language blog about frontend and backend development, with a focus on design trade-offs and debugging.

[![BlogBox homepage with illustrated posts on the left and an author profile and recent posts on the right](docs/images/blogbox-home.png)](https://blog.amt.loc.cc/)

## Explore the site

| Page | What you can do |
| --- | --- |
| [Home](https://blog.amt.loc.cc/) | Browse posts from newest to oldest. Each entry shows the category, date, word count, and summary. Hover over the title or cover to see the interaction described in the post. |
| [Article](https://blog.amt.loc.cc/blog/blog-custom-cursor-drift-bug/) | Open a post at its own URL, follow the progress bar and highlighted table of contents, and copy code with one click. On mobile, the table of contents collapses to save space. |
| [Archive](https://blog.amt.loc.cc/archives/) · [Tags](https://blog.amt.loc.cc/tags/) · [Search](https://blog.amt.loc.cc/search/) | Browse by year, filter by category or tag, or search titles, summaries, categories, and tags. Share filtered results by copying the URL. |
| [Projects](https://blog.amt.loc.cc/project/) | See the website for 声链智能科技 and the ChatBox chat application, along with the tools used to build each one. |
| [Experience](https://blog.amt.loc.cc/experience/) | Follow a timeline of work on API integration, streaming chat responses, and the BlogBox redesign, with links to related debugging notes. |
| [About](https://blog.amt.loc.cc/about/) | Read about AM’s development tools and get in touch through GitHub or email. |

On your first visit, BlogBox follows your system’s light or dark theme. Use the button in the top right to switch themes. Your browser remembers the choice. You can also subscribe to the [Atom feed](https://blog.amt.loc.cc/atom.xml) for new posts.

## Tech stack

| Technology | Role |
| --- | --- |
| Vue 3 · Vue Router | The Composition API powers the page components. The router gives each post a URL, handles section links, and restores the scroll position when you return to the list. |
| Pinia · Web Storage | Pinia tracks the current theme. The browser saves your preference in `localStorage`. |
| Vite · Vue server rendering · Node.js | The [build script](build/static.js) prerenders each page as HTML and generates the Atom feed. The homepage loads the post index and fetches article bodies on demand. |
| markdown-it · highlight.js | The [content plugin](build/content.js) parses Markdown, builds a table of contents from second- and third-level headings, and highlights code at build time. |
| Giscus · GitHub Discussions | Each post has its own [comment thread](src/components/ArticleComments.vue). It loads as you approach the end of the post and follows the site's light or dark theme. Sign in with GitHub to comment or reply. |
| CSS Grid · SVG · Lucide | Grid adapts the layout to screen size. SVG powers the [interactive covers](src/components/PostCover.vue), and Lucide supplies interface icons. Theme changes use the View Transitions API and respect reduced-motion preferences. |

## Run locally

Node.js 22.12 or later is recommended.

```sh
npm ci
npm run dev
```

Run `npm run build` to generate `dist/`. Then run `npm test` to check the generated pages and feed, or `npm run preview` to preview the build.

<details>
<summary>Add a post</summary>

1. Create `YYYY-MM-DD-english-slug.md` in [public/posts/](public/posts/). Keep a top-level title and use second- and third-level headings for sections.
2. Add an entry to [posts.json](src/data/posts.json) with a unique `id`, plus `title`, `summary`, `date`, `contentUrl`, and `label`. Start `contentUrl` with `/posts/`. The first item in `label` is the category. The remaining items are tags.
3. The optional `cover` field accepts a local image path or one of the built-in illustrations (`cursor`, `scroll`, `sse`, or `hover`). Omit it for a text-only entry.
4. The post URL is `/blog/english-slug/`. Keep the slug unchanged after publication so existing links continue to work.

</details>

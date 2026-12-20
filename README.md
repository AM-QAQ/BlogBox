# BlogBox

AM 的[个人技术博客](https://blog.amt.loc.cc/)。Vue 3 + Vue Router + Pinia，Vite 构建时预渲染页面。网站由 HeyWeb 托管，Cloudflare 只负责 DNS。

[![BlogBox 首页预览，展示文章列表、插图和作者侧栏](docs/images/blogbox-home.png)](https://blog.amt.loc.cc/)

## 本地开发

推荐 Node.js 22.12 及以上版本。

```sh
npm ci
npm run dev
```

执行 `npm run build` 生成 `dist`，再用 `npm run preview` 检查静态站点。执行 `npm test` 检查已构建的文章、标题和静态入口。

## 发布文章

1. 在 `public/posts/` 新增 `YYYY-MM-DD-english-slug.md`。保留一级标题，二、三级标题会进入文章目录。发布后保留文件名中的英文部分，避免旧链接失效。
2. 在 `src/data/posts.json` 登记唯一的 id、标题 title、摘要 summary、日期 date、相对站点根目录的 contentUrl 和 label 数组。第一个标签用作分类，其余用作技术标签。
3. 可选字段 `cover` 支持站内图片路径（例如 `/images/demo.webp`，推荐 16∶9），也可以使用 `cursor`、`scroll`、`sse`、`hover` 四种交互插图。省略时使用纯文字排版。
4. 构建时会生成 `/blog/english-slug/`，按日期排列首页并估算阅读时间。Markdown 禁用原始 HTML，语法高亮在构建时完成。
5. 首页支持 `?q=Spring`、`?category=后端` 和 `?tag=SSE`。旧地址 `/blog/`、`/projects/` 分别跳到首页和项目页。

归档、标签和搜索分别位于 `/archives/`、`/tags/`、`/search/`。文章数、分类、标签、字数和 [Atom 订阅源](https://blog.amt.loc.cc/atom.xml) 随构建更新。更换域名时请同步更新 `build/static.js` 中的订阅源地址。

## 网站维护

- 关于页包含个人简介、联系方式和技术栈。旧地址 `/contact/` 跳转到 `/about/#contact`，GitHub 和邮箱由 `src/data/contact.js` 统一管理。
- GitHub 的 main 分支保存源码。推送源码不会自动更新 HeyWeb。
- 修改前在独立发布目录 `.heyweb-publish` 执行 `heyweb pull`。检查差异并把需要保留的线上内容同步到源码，避免覆盖编辑。
- 测试通过后用新构建的静态文件更新发布目录，移走失效的旧资源，保留该目录的 Git 元数据、HeyWeb 配置和代理说明。检查 `heyweb status` 后执行 `heyweb push`。不要把源码或发布目录的 Git 数据复制进构建产物。
- 发布后检查域名、首页、文章直达和刷新。回滚可在 HeyWeb 恢复前一版本，或从上一个正常的源码提交重新构建发布。

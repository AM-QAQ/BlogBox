# BlogBox

**简体中文** · [English](README.en.md)

BlogBox 是 AM 的[个人技术博客](https://blog.amt.loc.cc/)。每篇文章从一个开发问题写起，记录从复现到修复的过程。比如，[在弹窗里滚动鼠标滚轮，为什么动的却是背景页面？](https://blog.amt.loc.cc/blog/blog-modal-scroll-bug/) [为什么 SSE 客户端只收到了第一条消息？](https://blog.amt.loc.cc/blog/sse-async-push-issue/)

[![BlogBox 首页，左侧是带插图的文章列表，右侧是作者简介和最近文章](docs/images/blogbox-home.png)](https://blog.amt.loc.cc/)

## 页面导览

| 页面 | 内容与交互 |
| --- | --- |
| [首页](https://blog.amt.loc.cc/) | 文章按时间倒序排列，附分类、日期、字数和摘要。将鼠标移到标题或封面上，插图会演示文章里的交互。 |
| [文章阅读](https://blog.amt.loc.cc/blog/blog-custom-cursor-drift-bug/) | 每篇文章都有独立链接。目录跟随阅读位置高亮，顶部显示阅读进度，代码块支持一键复制。手机上可展开或收起目录。 |
| [归档](https://blog.amt.loc.cc/archives/) · [标签](https://blog.amt.loc.cc/tags/) · [搜索](https://blog.amt.loc.cc/search/) | 按年份浏览，按分类或技术标签筛选，也可以搜索标题、摘要、分类和标签。筛选结果可通过网址分享。 |
| [项目](https://blog.amt.loc.cc/project/) | 展示声链智能科技官网和 ChatBox 智能对话网站，以及各自使用的技术。 |
| [经验](https://blog.amt.loc.cc/experience/) | 用时间线串起前后端联调、流式对话和博客改版经历，附相关排查记录。 |
| [关于](https://blog.amt.loc.cc/about/) | 个人简介、常用技术栈，以及 GitHub 和邮箱入口。 |

首次访问时，页面跟随系统的深浅色设置。点击右上角的主题按钮切换后，浏览器会记住选择。也可以通过 [Atom 订阅源](https://blog.amt.loc.cc/atom.xml) 跟踪文章更新。

## BlogBox 的技术栈

| 技术 | 在博客中的用途 |
| --- | --- |
| Vue 3 · Vue Router | 用组合式 API 构建页面组件，为每篇文章生成路由，处理目录锚点和返回列表时的滚动位置。 |
| Pinia · Web Storage | 管理主题状态，将深浅色偏好保存在 `localStorage` 中。 |
| Vite · Vue 服务端渲染 · Node.js | [构建脚本](build/static.js) 将各页面预渲染为 HTML，并生成 Atom 订阅源。首页只加载文章索引，正文按需加载。 |
| markdown-it · highlight.js | [内容插件](build/content.js) 在构建时解析 Markdown、提取二级和三级标题生成目录，并为代码块添加语法高亮。 |
| CSS Grid · SVG · Lucide | 实现响应式布局、[交互式文章封面](src/components/PostCover.vue)和界面图标。主题切换使用 View Transitions API，并尊重系统的减少动态效果设置。 |

## 本地运行

推荐使用 Node.js 22.12 或更高版本。

```sh
npm ci
npm run dev
```

运行 `npm run build` 生成 `dist/`，再用 `npm test` 检查生成的页面和订阅源，或用 `npm run preview` 预览构建结果。

<details>
<summary>添加一篇文章</summary>

1. 在 [public/posts/](public/posts/) 下创建 `YYYY-MM-DD-english-slug.md`，保留一级标题，用二级和三级标题划分章节。
2. 在 [posts.json](src/data/posts.json) 中填写唯一的 `id`、`title`、`summary`、`date`、`contentUrl` 和 `label`。`contentUrl` 使用 `/posts/` 开头的路径。`label` 的第一项是分类，其余项是标签。
3. 可选的 `cover` 支持站内图片路径或内置插图 `cursor`、`scroll`、`sse`、`hover`。省略后只显示文字。
4. 文章地址为 `/blog/english-slug/`。发布后请保留文件名中的英文短名，以便旧链接继续生效。

</details>

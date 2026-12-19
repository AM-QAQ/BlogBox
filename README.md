# BlogBox

AM 的个人网站，使用 Vue 3、Vite、Vue Router 和 Pinia。包含个人主页、项目、经验、博客和联系方式，支持深浅主题。

## 本地开发

使用 Node.js 22.12+ 和 npm。在项目目录执行以下命令。

```sh
npm ci
npm run dev
```

文章正文放在 `public/posts`，标题、日期、标签及正文地址登记在 `src/data/posts.json`。联系方式集中在 `src/data/contact.js`。

## 构建与发布

```sh
npm run build
npm run preview
```

构建结果位于 `dist`，适合部署在域名根路径。构建时会为各路由生成独立的 HTML 入口，新增路由时请同步更新 Vite 的静态入口列表。Poppins 字体按需从本站加载，许可证随字体一同发布。

本地 HeyWeb 发布目录为 `.heyweb-publish`，与源码仓库分开管理。更新前先在发布目录执行 `heyweb pull` 并检查线上更改，在源码中合并需要保留的内容。重新构建后仅同步构建产物，清理已失效的资源，保留发布目录的 Git 和 HeyWeb 配置。检查 `heyweb status` 后执行 `heyweb push`。

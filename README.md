# Baosir's Blog

个人技术博客，基于 Astro 7。发布流程：写 Markdown → `git push` → 自动构建部署。

## 写文章（每周更新的流程）

1. 在 `src/content/blog/` 新建 `*.md` 文件（文件名即 URL，如 `my-post.md` → `/blog/my-post/`）
2. frontmatter 格式（示例见 `src/content/blog/writing-guide.md`）：

   ```yaml
   ---
   title: 文章标题
   description: 一句话摘要
   pubDate: 2026-08-05
   tags: ["标签"]
   draft: false # true = 草稿，不发布
   ---
   ```

3. 本地预览：`npm run dev`（http://localhost:4321）
4. 发布：`git add . && git commit -m "..." && git push`，等几分钟自动上线

## 本地开发

```sh
npm run dev      # 开发服务器
npm run build    # 构建（含 Pagefind 中文搜索索引 + sitemap + RSS）
npm run preview  # 预览构建产物
npx astro check  # 类型检查
```

## 站点配置

所有站点元信息集中在 `src/consts.ts`：站点名、描述、域名、作者、giscus、GitHub 链接。
改域名还要同步改 `astro.config.mjs` 里的 `site`。

## 部署

Cloudflare Pages（免费）：

1. 把本仓库推到 GitHub
2. Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git
3. 构建配置：框架预设选 None；构建命令 `npm run build`；输出目录 `dist`
4. 构建环境变量加 `NODE_VERSION=22`
5. 之后每次 push 自动构建

## 启用评论（giscus）

1. GitHub 仓库设为公开
2. 仓库 Settings → General → 勾选 Discussions 并创建分类（如 General）
3. 浏览器打开 [giscus.app](https://giscus.app)，按步骤获取 `repo / repoId / category / categoryId`
4. 填入 `src/consts.ts` 的 `GISCUS` 对象，push 后评论即生效

## 技术栈

- [Astro 7](https://astro.build)（静态站点，零 JS 默认）
- Pagefind 全文搜索（中文分词，构建时生成索引）
- giscus 评论（GitHub Discussions 驱动）
- 自定义简约白主题，支持暗色模式（跟随系统 + 手动切换，无闪烁）

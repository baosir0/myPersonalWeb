## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)

## 项目约定（本博客）

- **写新文章**：在 `src/content/blog/` 新建 `*.md` 文件。frontmatter 必填 `title`、`description`、`pubDate`；可选 `tags`（数组）、`draft`（true=草稿不发布）、`updatedDate`。字段说明见 `src/content/blog/writing-guide.md`。
- **发布**：`git add` + `git commit` + `git push`，Cloudflare Pages 自动构建（构建命令 `npm run build`，输出 `dist`）。
- **站点名/域名/作者**：集中在 `src/consts.ts`（改名只改这里 + `astro.config.mjs` 的 `site`）。
- **giscus 评论**：在 `src/consts.ts` 的 `GISCUS` 填入仓库配置后自动启用；仓库须公开并开启 Discussions。
- **验证**：`npm run build`（Pagefind 中文索引随构建生成）后用 `npm run preview` 检查。

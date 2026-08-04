// @ts-check

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import pagefind from 'astro-pagefind';
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	// 占位域名，部署到 Cloudflare Pages / GitHub Pages 后更新
	site: 'https://baosir.github.io',
	integrations: [mdx(), sitemap(), pagefind()],
});

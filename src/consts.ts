// 站点全局配置 —— 改名、换域名、改 giscus 都只改这个文件。
// 品牌名暂为占位，之后改 SITE_TITLE 即可（页面、SEO、RSS 全部引用这里）。

export const SITE_TITLE = "Baosir's Blog";
export const SITE_DESCRIPTION = '技术笔记与学习记录：我的技术博客';
export const SITE_URL = 'https://baosir.github.io'; // 占位域名，部署后改
export const AUTHOR = 'Baosir';
export const GITHUB_URL = 'https://github.com/baosir0';
export const RSS_URL = '/rss.xml';

// giscus 评论（留空则不渲染）。部署后按 README 中的指引填写：
// 公开 GitHub 仓库 + 开启 Discussions + giscus.app 生成配置
export const GISCUS = {
	repo: '', // 格式：'owner/repo'
	repoId: '',
	category: '',
	categoryId: '',
};

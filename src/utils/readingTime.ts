// 中文阅读速度按 300 字/分钟估算；中英混排时英文按单词数计算
export function readingTimeInMinutes(text: string): number {
	const cjk = (text.match(/[一-鿿぀-ヿ]/g) || []).length;
	const words = (text.match(/[a-zA-Z0-9]+/g) || []).length;
	return Math.max(1, Math.round((cjk + words) / 300));
}

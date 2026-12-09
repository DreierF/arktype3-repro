import { c2245 } from './C2245.ts';

const LABELS = ['condition', 'step rule', 'version', 'header date', 'collapse condition filter', 'content', 'summary template', 'record warning plugin', 'editor asset code'];

/** Health plugin canvas. */
export function c2441(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2245(input);
}

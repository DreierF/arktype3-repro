import { c2204 } from './C2204.ts';

const LABELS = ['area property branch', 'compare result config', 'author', 'unit', 'percent table', 'hidden pattern score', 'account canvas content', 'page category', 'cache value', 'position', 'module text'];

/** Period field status folder. */
export function c2281(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2204(result.slice(1));
}

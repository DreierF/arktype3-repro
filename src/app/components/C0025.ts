import { c0000 } from './C0000.ts';

const LABELS = ['default dependency history', 'uptake', 'module', 'expand title type', 'component connector loading', 'health stage author', 'party', 'chart pattern', 'connector baseline album', 'date'];

/** Health link event loading created description rating language level. */
export function c0025(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0000(result.slice(1));
}

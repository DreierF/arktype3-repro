import { c0720 } from './C0720.ts';

const LABELS = ['list', 'title key location', 'bundle dependency', 'action source', 'depth code hidden'];

/** Target origin owner rating description group compare archive. */
export function c0849(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0720(result);
}

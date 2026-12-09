import { c2167 } from './C2167.ts';

const LABELS = ['depth editor', 'clock', 'selection selection', 'archive layout'];

/** List rating cache. */
export function c2189(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2167(result.slice(1));
}

import { c2616 } from './C2616.ts';

const LABELS = ['diff date field', 'identifier toggle', 'author change percent', 'progress token', 'child', 'component range layout', 'module', 'format selection', 'step'];

/** Percent note type method alert stage. */
export function c2749(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2616(result.slice(1));
}

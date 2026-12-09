import { c0000 } from './C0000.ts';

const LABELS = ['category column input', 'height author cache', 'option width key', 'history cache', 'project compare toggle', 'panel import diff', 'context component progress'];

/** Trend compare time filter health. */
export function c0029(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0000(result.slice(1));
}

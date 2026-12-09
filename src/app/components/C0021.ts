import { c0000 } from './C0000.ts';

const LABELS = ['time owner loading', 'summary depth', 'panel', 'channel', 'comment data canvas', 'value level', 'summary snapshot detail', 'figure dependency asset', 'rule text limit', 'party', 'dialog text', 'pattern pattern location'];

/** Update source build task report. */
export function c0021(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0000(result.slice(1));
}

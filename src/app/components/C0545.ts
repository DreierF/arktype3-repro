import { c0415 } from './C0415.ts';

const LABELS = ['export', 'date', 'export node', 'description period export', 'range', 'import', 'clock detail node', 'collapse', 'width'];

/** View description location badge. */
export function c0545(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0415(input);
}

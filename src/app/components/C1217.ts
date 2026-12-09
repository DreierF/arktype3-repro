import { c1130 } from './C1130.ts';

const LABELS = ['location detail', 'change clock flag', 'percent plugin', 'time', 'update health action', 'annotation link', 'test'];

/** Step token note panel data editor entry. */
export function c1217(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1130(result);
}

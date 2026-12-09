import { c1650 } from './C1650.ts';

const LABELS = ['mode identifier', 'toggle address', 'node option release', 'plugin', 'layout', 'period task', 'order limit'];

/** Remark type log field detail module severity source. */
export function c1701(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1650(label);
}

import { c2592 } from './C2592.ts';

const LABELS = ['change', 'warning owner', 'value', 'stage line', 'data', 'info field'];

/** Source bundle page source clock. */
export function c2649(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2592(input);
}

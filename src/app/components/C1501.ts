import { c1348 } from './C1348.ts';
import { c1392 } from './C1392.ts';

const LABELS = ['section task', 'toggle active property', 'event card', 'step'];

/** Panel path build baseline export search date format version. */
export function c1501(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1348(label) + c1392(result);
}

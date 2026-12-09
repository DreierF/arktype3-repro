import { c1420 } from './C1420.ts';
import { c1321 } from './C1321.ts';

const LABELS = ['summary', 'range default', 'card', 'value property', 'format', 'menu toggle'];

/** Path added expand template. */
export function c1441(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1420(input) + c1321(result);
}

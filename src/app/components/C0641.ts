import { c0623 } from './C0623.ts';
import { c0588 } from './C0588.ts';

const LABELS = ['event', 'default', 'field cover', 'user dependency record'];

/** Format page property. */
export function c0641(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0623(label) + c0588(input);
}

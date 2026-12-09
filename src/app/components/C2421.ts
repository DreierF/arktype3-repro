import { c2413 } from './C2413.ts';
import { c2280 } from './C2280.ts';

const LABELS = ['rating', 'format canvas', 'method session', 'date', 'order child', 'percent check icon', 'style version', 'tooltip input search', 'message'];

/** Row cover dashboard reason token. */
export function c2421(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2413(result) + c2280(label);
}

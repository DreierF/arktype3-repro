import { c1670 } from './C1670.ts';
import { c1684 } from './C1684.ts';

const LABELS = ['item tooltip event', 'widget scope', 'element type version', 'meter period area', 'description', 'bundle entry', 'event update profile', 'bundle', 'height trend plugin', 'health type', 'item', 'label description description'];

/** Project compare user section setting anchor element depth. */
export function c1741(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1670(result) + c1684(label);
}

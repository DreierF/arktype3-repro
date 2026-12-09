import { c2480 } from './C2480.ts';
import { c2514 } from './C2514.ts';
import { c2437 } from './C2437.ts';

const LABELS = ['label', 'cover caption created', 'step flag node', 'log title', 'marker', 'range', 'event status', 'link', 'name trend trend', 'field'];

/** Depth version content. */
export function c2537(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2480(result.slice(1)) + c2514(label) + c2437(result);
}

import { c2621 } from './C2621.ts';
import { c2441 } from './C2441.ts';

const LABELS = ['size', 'limit check source', 'tooltip', 'clock', 'name', 'import list loading', 'diff panel'];

/** Report baseline event total context input document percent. */
export function c2633(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2621(input) + c2441(label);
}

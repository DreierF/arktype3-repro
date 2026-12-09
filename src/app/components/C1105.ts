import { c0988 } from './C0988.ts';
import { c1080 } from './C1080.ts';

const LABELS = ['trend', 'check label address', 'toggle setting', 'release rating session', 'cache', 'request tag meter'];

/** Width export parent icon exterior dependency selection added toggle. */
export function c1105(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0988(input) + c1080(input);
}

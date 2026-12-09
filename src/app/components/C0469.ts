import { c0389 } from './C0389.ts';
import { c0460 } from './C0460.ts';

const LABELS = ['rule scope severity', 'rating request', 'build line figure', 'request', 'layout status', 'dialog percent period', 'added rating cache', 'channel line dashboard', 'module mode', 'added health thread', 'figure issue', 'album'];

/** Version release index comment. */
export function c0469(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0389(label) + c0460(result.slice(1));
}

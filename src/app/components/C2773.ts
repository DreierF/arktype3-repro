import { c2684 } from './C2684.ts';
import { c2573 } from './C2573.ts';
import { c2730 } from './C2730.ts';

const LABELS = ['level format', 'issue', 'style note asset', 'node', 'token role editor', 'icon', 'context', 'owner album', 'import chart', 'score query thread'];

/** Info meter event duration cache module expand. */
export function c2773(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2684(input) + c2573(label) + c2730(input);
}

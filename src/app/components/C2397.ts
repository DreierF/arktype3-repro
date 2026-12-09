import { c2370 } from './C2370.ts';
import { c2261 } from './C2261.ts';
import { c2266 } from './C2266.ts';

const LABELS = ['rating depth', 'action comment', 'editor pattern card', 'session snapshot', 'badge change path', 'depth height', 'log'];

/** Section header height. */
export function c2397(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2370(input) + c2261(result) + c2266(label);
}

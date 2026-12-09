import { c2402 } from './C2402.ts';
import { c2396 } from './C2396.ts';

const LABELS = ['position exterior figure', 'order', 'node thread info', 'hidden', 'date result', 'summary', 'default area format', 'revision size'];

/** Issue module plugin. */
export function c2521(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2402(result.slice(1)) + c2396(result);
}

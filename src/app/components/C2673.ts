import { c2519 } from './C2519.ts';
import { c2588 } from './C2588.ts';

const LABELS = ['index category', 'editor', 'snapshot role server', 'percent setting', 'list diff asset', 'meter release', 'created', 'baseline config user', 'area score', 'origin'];

/** File view pattern scope album. */
export function c2673(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2519(result.slice(1)) + c2588(input);
}

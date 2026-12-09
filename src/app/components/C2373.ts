import { c2348 } from './C2348.ts';
import { c2336 } from './C2336.ts';

const LABELS = ['asset', 'rating selection key', 'toggle', 'cache', 'project value', 'link reason cache'];

/** Severity duration toggle component preview section source. */
export function c2373(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2348(result.slice(1)) + c2336(label);
}
